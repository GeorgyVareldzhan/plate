/**
 * Cooking variants of products: raw, boiled, baked, grilled versions of the same product are linked
 * by name (rules in i18n/variants.ru.js), so a meal item can switch between them in one tap.
 * The product list stays flat: every variant is still a separate product.
 */
import { computed } from 'vue';
import { products } from './store.js';
import { classify, CATEGORY } from './icons.js';
import { STATE_WORDS, BASE_ALIASES } from './i18n/variants.ru.js';
import { VARIANT } from './constants.js';

/**
 * Product states in the order of the toggle
 */
const ORDER = [VARIANT.RAW, VARIANT.BOILED, VARIANT.BAKED, VARIANT.GRILL];

/**
 * Categories whose raw state is "dry" and boiled one is "cooked" (grains, pasta)
 */
const DRY_CATEGORIES = new Set([CATEGORY.GRAINS, CATEGORY.PASTA]);

const normalize = (name) => name.toLowerCase().replaceAll('ё', 'е').replace(/\s+/g, ' ').trim();

/**
 * State and base name of a product name: "Куриная грудка отварная" → { state: boiled, base: "куриная грудка" }
 */
export function variantKey(name) {
  let base = normalize(name ?? '');
  let state = VARIANT.RAW;
  for (const [key, pattern] of STATE_WORDS) {
    if (pattern.test(base)) {
      state = key;
      base = base.replace(pattern, '').replace(/\s+/g, ' ').replace(/,$/, '').trim();
      break;
    }
  }
  return { state, base: BASE_ALIASES[base] ?? base };
}

/**
 * Base name → Map(state → product), only bases with two or more states
 */
const groups = computed(() => {
  const all = new Map();
  for (const product of products.value) {
    const { state, base } = variantKey(product.name);
    if (!all.has(base)) {
      all.set(base, new Map());
    }
    const states = all.get(base);
    if (!states.has(state)) {
      states.set(state, product);
    }
  }
  return new Map([...all].filter(([, states]) => states.size > 1));
});

/**
 * Variants of a product including itself: [{ state, product }] in toggle order; empty if it has none
 */
export function variantsOf(product) {
  if (!product) {
    return [];
  }
  const states = groups.value.get(variantKey(product.name).base);
  // A second product with the same state (a user's own copy) gets no toggle
  if (!states || ![...states.values()].some((p) => p.id === product.id)) {
    return [];
  }
  return ordered(states);
}

const ordered = (states) => ORDER.filter((state) => states.has(state)).map((state) => ({ state, product: states.get(state) }));

/**
 * Translation key of a state label: grains and pasta are "dry / cooked", the rest "raw / boiled"
 */
export function variantLabel(state, product) {
  const dry = DRY_CATEGORIES.has(classify(product?.name ?? '').category);
  if (state === VARIANT.RAW) {
    return dry ? 'variant.dry' : 'variant.raw';
  }
  if (state === VARIANT.BOILED) {
    return dry ? 'variant.cooked' : 'variant.boiled';
  }
  return state === VARIANT.BAKED ? 'variant.baked' : 'variant.grill';
}
