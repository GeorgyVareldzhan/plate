/**
 * Dishes. A dish is a template of products with portions. When added to a meal, it becomes a cooked dish
 * of the meal with a copy of its products, which can then be changed without touching the dish itself.
 * servings — how many servings the products make (a batch of 9 burgers); a meal gets one of them.
 */
import { db } from './db.js';
import { fmt0, fmt1 } from './dom.js';
import { t } from './i18n.js';
import { mlDensity } from './icons.js';
import { pieceGramsOf, copyItems, rawGrams, round } from './items.js';
import { wholeNote } from './refuse.js';
import { fullName } from './variants.js';
import { EMPTY_TARGETS } from './calc.js';
import { COLLECTION, UNIT } from './constants.js';

/**
 * Creating dishes is hidden for now (the code stays)
 */
export const CAN_ADD_DISHES = false;

export const dishName = (dish) => dish.name.trim() || t('dish.untitled');

export const MAX_SERVINGS = 100;

/**
 * How many servings (pieces) the dish's products make: the products are the whole batch
 */
export const servingsOf = (dish) => (dish.servings > 1 ? Math.min(MAX_SERVINGS, Math.round(dish.servings)) : 1);

/**
 * Products of one serving of a saved dish (only those still in the catalog)
 */
export function servingItems(dish, byId) {
  const servings = servingsOf(dish);
  return dish.items
    .filter((i) => byId.has(i.productId))
    .map((i) => ({ ...i, grams: round(i.grams / servings, 1) }));
}

/**
 * A saved dish as a cooked dish of a meal: the whole batch of products, one serving of it eaten
 */
export function mealDishOf(dish, byId) {
  const items = dish.items.filter((i) => byId.has(i.productId)).map((i) => ({ ...i }));
  const servings = servingsOf(dish);
  if (servings === 1) {
    return { name: dish.name, items };
  }
  return { name: dish.name, items, servings, unit: UNIT.PCS, eaten: round(rawGrams({ items }) / servings, 1) };
}

/**
 * Ingredients on one line: "Chicken egg 3 pcs · Butter 5 g"
 */
export function compositionLine(dish, byId) {
  if (!dish.items.length) {
    return t('dish.empty');
  }
  return dish.items.map((i) => {
    const p = byId.get(i.productId);
    if (!p) {
      return null;
    }
    let amount = `${fmt0.format(i.grams)} ${t('unit.g')}`;
    if (i.unit === UNIT.PCS && pieceGramsOf(p)) {
      amount = `${fmt1.format(i.grams / pieceGramsOf(p))} ${t('unit.pcs')}`;
    } else if (i.unit !== UNIT.G && mlDensity(p)) {
      amount = `${fmt0.format(i.grams / mlDensity(p))} ${t('unit.ml')}`;
    }
    return `${fullName(p, t)} ${amount}${wholeNote(i, p) ? ` ${t(wholeNote(i, p))}` : ''}`;
  }).filter(Boolean).join(' · ');
}

/**
 * Save products to the dishes list as a recipe under a name; a dish of the same name there gets these
 * products instead, if the user agrees. false — the user kept the old one.
 */
export function saveDish(name, items) {
  const now = Date.now();
  const same = db.all(COLLECTION.DISHES).find((d) => d.name.trim() === name);
  if (same && !confirm(t('mealDish.replaceConfirm', { name }))) {
    return false;
  }
  if (same) {
    db.put(COLLECTION.DISHES, { ...same, items: copyItems(items), updatedAt: now });
  } else {
    db.put(COLLECTION.DISHES, { name, items: copyItems(items), createdAt: now, updatedAt: now });
  }
  return true;
}

/**
 * Put a cooked dish into a day that is not open: place — { dayId, date, meal } from the place sheet
 * (dayId null — a new day on that date, meal null — a new last meal). Returns the day's id.
 */
export function placeDish(place, dish) {
  const now = Date.now();
  const days = db.all(COLLECTION.DAYS).sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
  const day = (place.dayId && days.find((d) => d.id === place.dayId)) ?? {
    date: place.date,
    targets: { ...EMPTY_TARGETS, ...days[0]?.targets },
    meals: [],
    createdAt: now,
  };
  if (place.meal != null && day.meals[place.meal]) {
    day.meals[place.meal].items.push(dish);
  } else {
    day.meals.push({ items: [dish] });
  }
  return db.put(COLLECTION.DAYS, { ...day, updatedAt: now });
}
