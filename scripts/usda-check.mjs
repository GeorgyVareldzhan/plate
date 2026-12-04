/**
 * Checks the catalog (scripts/seed.js) against the local USDA SR Legacy reference (data/usda/sr-legacy.json,
 * made by "make usda") through scripts/usda-map.js. Prints:
 *   - products whose kcal or macros differ from their USDA food by more than the thresholds below;
 *   - products that are neither mapped nor listed as having no USDA equivalent (new products to map).
 * Read-only: changes nothing.
 *
 * Usage: node scripts/usda-check.mjs [--all]   (--all — every mapped product, not only the differing ones)
 */
import { existsSync, readFileSync } from 'node:fs';
import { USDA_MAP, NO_USDA } from './usda-map.js';

/**
 * A difference counts when it is above both the relative and the absolute threshold
 */
const KCAL_SHARE = 0.05;
const KCAL_ABS = 5;
const MACRO_SHARE = 0.1;
const MACRO_ABS = 1;
const MACROS = ['protein', 'fat', 'carbs'];
const LABELS = { protein: 'Б', fat: 'Ж', carbs: 'У' };

const reference = new URL('../data/usda/sr-legacy.json', import.meta.url);
if (!existsSync(reference)) {
  throw new Error('No local USDA reference: run "make usda" first');
}
const usda = new Map(JSON.parse(readFileSync(reference, 'utf8')).map((f) => [f.id, f]));
const source = readFileSync(new URL('./seed.js', import.meta.url), 'utf8');
const { SEED_PRODUCTS } = await import(`data:text/javascript,${encodeURIComponent(source)}`);
const showAll = process.argv.includes('--all');

const differs = (ours, theirs, share, abs) => Math.abs(ours - theirs) > Math.max(abs, Math.abs(theirs) * share);
const round = (value) => Math.round(value * 10) / 10;

const rows = [];
const unmapped = [];
const names = new Set(SEED_PRODUCTS.map((p) => p.name));
for (const product of SEED_PRODUCTS) {
  const id = USDA_MAP[product.name];
  if (id === undefined) {
    if (!(product.name in NO_USDA)) {
      unmapped.push(product.name);
    }
    continue;
  }
  const food = usda.get(id);
  if (!food) {
    rows.push({ product, note: `нет записи USDA ${id}` });
    continue;
  }
  const notes = [];
  if (differs(product.kcal, food.kcal, KCAL_SHARE, KCAL_ABS)) {
    notes.push(`ккал ${product.kcal} → ${round(food.kcal)}`);
  }
  // Our carbs are digestible: USDA carbohydrate by difference minus fiber
  const usdaValue = (key) => (key === 'carbs' ? Math.max(0, food.carbs - (food.fiber ?? 0)) : food[key]);
  for (const key of MACROS) {
    if (differs(product[key], usdaValue(key), MACRO_SHARE, MACRO_ABS)) {
      notes.push(`${LABELS[key]} ${product[key]} → ${round(usdaValue(key))}`);
    }
  }
  // Fiber: none listed counts as 0; USDA sometimes has no value
  if (food.fiber !== null && differs(product.fiber ?? 0, food.fiber, MACRO_SHARE, MACRO_ABS)) {
    notes.push(`клетчатка ${product.fiber ?? 0} → ${round(food.fiber)}`);
  }
  if (notes.length || showAll) {
    rows.push({ product, food, note: notes.join(', ') || 'совпадает', gap: Math.abs(product.kcal - food.kcal) });
  }
}

rows.sort((a, b) => (b.gap ?? Infinity) - (a.gap ?? Infinity));
for (const { product, food, note } of rows) {
  console.log(`${product.name}: ${note}${food ? `\n    USDA ${food.id}: ${food.name}` : ''}`);
}
const stale = [...Object.keys(USDA_MAP), ...Object.keys(NO_USDA)].filter((name) => !names.has(name));
console.log(`\n${Object.keys(USDA_MAP).length} mapped, ${rows.filter((r) => r.note !== 'совпадает').length} differ`);
if (unmapped.length) {
  console.log(`\nNot mapped (add to USDA_MAP or NO_USDA in scripts/usda-map.js): ${unmapped.join('; ')}`);
}
if (stale.length) {
  console.log(`\nIn usda-map.js but not in seed.js (renamed or removed): ${stale.join('; ')}`);
}
