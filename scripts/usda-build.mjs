/**
 * Builds the local USDA reference for checking the catalog: data/usda/sr-legacy.json —
 * [{ id, ndb, name, kcal, protein, fat, carbs, fiber }] per 100 g, from the SR Legacy CSV download (fiber may be null).
 *
 * The dataset is public domain and is not kept in git (data/ is ignored): run "make usda" to download and build it.
 *
 * Usage: node scripts/usda-build.mjs data/usda/raw/FoodData_Central_sr_legacy_food_csv_2018-04
 */
import { readFileSync, writeFileSync } from 'node:fs';

/**
 * USDA nutrient ids: energy (kcal), protein, total fat, carbohydrate by difference (with fiber), total dietary fiber
 */
const NUTRIENTS = Object.freeze({ 1008: 'kcal', 1003: 'protein', 1004: 'fat', 1005: 'carbs', 1079: 'fiber' });

const dir = process.argv[2];
if (!dir) {
  throw new Error('Usage: node scripts/usda-build.mjs <folder with the SR Legacy CSV files>');
}

/**
 * Rows of a CSV file with quoted fields: [[field, …], …] without the header
 */
function rows(file) {
  const lines = readFileSync(`${dir}/${file}`, 'utf8').split('\n').slice(1);
  const result = [];
  for (const line of lines) {
    if (!line.trim()) {
      continue;
    }
    const fields = [];
    const pattern = /"((?:[^"]|"")*)"|([^,]*)/g;
    let match = pattern.exec(line);
    while (match) {
      fields.push((match[1] ?? match[2] ?? '').replaceAll('""', '"'));
      if (pattern.lastIndex >= line.length) {
        break;
      }
      pattern.lastIndex += 1;
      match = pattern.exec(line);
    }
    result.push(fields);
  }
  return result;
}

const foods = new Map();
for (const [id, , name] of rows('food.csv')) {
  foods.set(id, { id: Number(id), name, kcal: null, protein: null, fat: null, carbs: null, fiber: null });
}
for (const [id, ndb] of rows('sr_legacy_food.csv')) {
  if (foods.has(id)) {
    foods.get(id).ndb = Number(ndb);
  }
}
for (const [, id, nutrient, amount] of rows('food_nutrient.csv')) {
  const key = NUTRIENTS[nutrient];
  if (key && foods.has(id)) {
    foods.get(id)[key] = Number(amount);
  }
}

const list = [...foods.values()].filter((f) => f.kcal !== null);
writeFileSync(new URL('../data/usda/sr-legacy.json', import.meta.url), JSON.stringify(list));
console.log(`${list.length} foods → data/usda/sr-legacy.json`);
