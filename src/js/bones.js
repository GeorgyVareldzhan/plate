/**
 * Bone-in weight: a meal item of a bone-in cut (thigh, drumstick, wings, ribs…) can be weighed with the bone
 * (item.bone = true); its nutrition is then counted for the meat only. The toggle sits under the cooking variants.
 */
import { BONE_SHARE } from './i18n/bones.ru.js';

/**
 * Share of meat in the weight with the bone for a bone-in cut, otherwise null
 */
export function meatShare(product) {
  const name = (product?.name ?? '').toLowerCase();
  return BONE_SHARE.find(([pattern]) => pattern.test(name))?.[1] ?? null;
}

/**
 * Grams of the item that count for nutrition: the meat only when it is weighed with the bone
 */
export function edibleGrams(item, product) {
  const share = item.bone ? meatShare(product) : null;
  return share ? item.grams * share : item.grams;
}
