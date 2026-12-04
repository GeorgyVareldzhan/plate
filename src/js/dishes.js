/**
 * Dishes. A dish is a template of products with portions. When added to a meal, it becomes a cooked dish
 * of the meal with a copy of its products, which can then be changed without touching the dish itself.
 */
import { fmt0, fmt1 } from './dom.js';
import { t } from './i18n.js';
import { mlDensity } from './icons.js';
import { pieceGramsOf } from './items.js';
import { wholeNote } from './refuse.js';
import { fullName } from './variants.js';
import { UNIT } from './constants.js';

/**
 * Creating dishes is hidden for now (the code stays)
 */
export const CAN_ADD_DISHES = false;

export const dishName = (dish) => dish.name.trim() || t('dish.untitled');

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
