/**
 * Meal and dish items: { productId, grams, unit: 'g' | 'pcs' | 'ml' } — creation, quantities, list keys.
 * grams is always the weight; pcs and ml are the unit the quantity is shown and typed in.
 *
 * A meal can also hold a cooked dish made of its products: { name, items, eaten?, sharedBy?, servings?, unit? } —
 * items are the products as they went in, eaten — how much of it was eaten (default: all of it, the sum of the items),
 * sharedBy — the friend who sent it (such a dish keeps its name and products), servings — how many servings the
 * products make (a saved dish with a yield), unit — 'pcs' or 'g', how the eaten amount is shown and typed.
 * Its nutrition is the items' times eaten / their weight.
 */
import { toRaw } from 'vue';
import { toInput } from './dom.js';
import { UNIT } from './constants.js';
import { mlDensity } from './icons.js';
import { refuseOf, isWhole } from './refuse.js';

export const MAX_GRAMS = 5000;
export const MAX_MEALS = 10;
export const DEFAULT_GRAMS = 100;
// Step for the "−" / "+" buttons
export const STEP_GRAMS = 10;
export const STEP_PIECES = 1;

export const round = (value, digits) => Math.round(value * 10 ** digits) / 10 ** digits;

/**
 * Piece weight of a product that is counted in pieces; liquids are not (their piece weight is the usual
 * portion in ml: a 330 ml can)
 */
export const pieceGramsOf = (product) => (product?.pieceGrams > 0 && !mlDensity(product) ? product.pieceGrams : null);

/**
 * New item for a product: liquids — their usual portion or 100 ml, piece-based — 1 piece, others — 100 g
 */
export function newItem(product) {
  const density = mlDensity(product);
  if (density) {
    const ml = product.pieceGrams > 0 ? product.pieceGrams : DEFAULT_GRAMS;
    return { productId: product.id, grams: round(ml * density, 1), unit: UNIT.ML };
  }
  return pieceGramsOf(product)
    ? { productId: product.id, grams: product.pieceGrams, unit: UNIT.PCS }
    : { productId: product.id, grams: DEFAULT_GRAMS, unit: UNIT.G };
}

/**
 * Grams in one unit of the item: a piece weight (of the whole piece when weighed whole: a banana with the peel),
 * a milliliter by density, or 1 g. A unit the product no longer supports counts as grams.
 */
export function unitGrams(item, product) {
  const { unit } = item;
  if (unit === UNIT.PCS && pieceGramsOf(product)) {
    const refuse = isWhole(item) ? refuseOf(product) : null;
    return refuse ? pieceGramsOf(product) / refuse.share : pieceGramsOf(product);
  }
  if (unit === UNIT.ML) {
    return mlDensity(product) ?? 1;
  }
  return 1;
}

/**
 * Value for the quantity input in the item's unit
 */
export function amountForInput(item, product) {
  return toInput(round(item.grams / unitGrams(item, product), item.unit === UNIT.PCS ? 2 : 1));
}

/**
 * "−" / "+" step: the value snaps to a multiple of the step (123 g → 130 or 120); in the item's unit
 */
export function steppedAmount(item, product, direction) {
  const size = item.unit === UNIT.PCS ? STEP_PIECES : STEP_GRAMS;
  const amountNow = item.grams / unitGrams(item, product);
  const units = amountNow / size;
  const next = direction > 0
    ? (Math.floor(units + 1e-9) + 1) * size
    : (Math.ceil(units - 1e-9) - 1) * size;
  return Math.max(0, round(next, 2));
}

/**
 * The item is a cooked dish, not a product
 */
export const isDish = (item) => Array.isArray(item.items);

/**
 * Weight of a dish's products as they went in
 */
export const rawGrams = (dish) => dish.items.reduce((total, i) => total + i.grams, 0);

/**
 * Eaten weight of a dish: as entered, or all of it
 */
export const eatenGrams = (dish) => dish.eaten ?? rawGrams(dish);

/**
 * Weight of one serving of a cooked dish with a yield (a batch of 9 burgers); null — the dish has no yield
 */
export const servingGrams = (dish) => (dish.servings > 1 ? rawGrams(dish) / dish.servings : null);

/**
 * Share of the dish eaten: 1 — all of it
 */
export function dishShare(dish) {
  if (dish.eaten == null) {
    return 1;
  }
  const total = rawGrams(dish);
  return total > 0 ? dish.eaten / total : 0;
}

/**
 * Product items of a list with the products of its dishes (for usage counts and product checks)
 */
export const productItems = (items) => items.flatMap((i) => (isDish(i) ? i.items : [i]));

/**
 * Deep copy of meal items (dishes hold their own item lists)
 */
export const copyItems = (items) => items.map((i) => (isDish(i) ? { ...i, items: copyItems(i.items) } : { ...i }));

// Items and meals have no ids of their own: v-for keys are handed out per object
const keys = new WeakMap();
let lastKey = 0;
/**
 * Stable key of a data object for v-for
 */
export function keyOf(object) {
  const raw = toRaw(object);
  if (!keys.has(raw)) {
    keys.set(raw, ++lastKey);
  }
  return keys.get(raw);
}
