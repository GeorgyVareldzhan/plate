/**
 * Weighing whole: a meal item of a product with an inedible part (meat on the bone, a fruit with the peel
 * or stone) can be marked as weighed whole (item.whole = true; item.bone in early records). Its weight stays
 * as weighed and its nutrition counts the edible part only. The toggle sits under the cooking variants.
 */
import { REFUSE_SHARE } from './i18n/refuse.ru.js';
import { REFUSE } from './constants.js';

/**
 * Edible share and kind of a product weighed whole: { share, kind }, or null if it is always weighed edible
 */
export function refuseOf(product) {
  const name = (product?.name ?? '').toLowerCase();
  const found = REFUSE_SHARE.find(([pattern]) => pattern.test(name));
  return found ? { share: found[1], kind: found[2] } : null;
}

/**
 * Whether the item is marked as weighed whole
 */
export const isWhole = (item) => Boolean(item.whole || item.bone);

/**
 * Translation key of the note for an item weighed whole ("с костью", "целиком"), or null
 */
export function wholeNote(item, product) {
  const refuse = isWhole(item) ? refuseOf(product) : null;
  if (!refuse) {
    return null;
  }
  return refuse.kind === REFUSE.BONE ? 'item.withBone' : 'item.wholeNote';
}

/**
 * Grams of the item that count for nutrition: the edible part when it is weighed whole
 */
export function edibleGrams(item, product) {
  const refuse = isWhole(item) ? refuseOf(product) : null;
  return refuse ? item.grams * refuse.share : item.grams;
}
