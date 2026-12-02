/**
 * Products often weighed whole, with a part that is not eaten (bone, peel, stone), in Russian names:
 * [name pattern, edible share of the whole weight, kind]. A meal item of such a product can be marked
 * as weighed whole: its nutrition is then counted for the edible part only.
 * Shares are approximate: USDA refuse for fruits, chicken, duck and ribs, reference tables for the rest.
 */
import { REFUSE } from '../constants.js';

// Whole word at the start of the name: "Слива", not "Сливки"; "Лимон", not "Лимонад"
const START = (re) => new RegExp(`^(${re})(?![а-яё])`);

export const REFUSE_SHARE = [
  // Meat with the bone; shashlik ("из куриного бедра") is boneless
  [/куриное бедро/, 0.8, REFUSE.BONE],
  [/куриная голень/, 0.7, REFUSE.BONE],
  [/куриные крылья/, 0.55, REFUSE.BONE],
  [/^курица целиком|^курица-гриль/, 0.7, REFUSE.BONE],
  [/утиные ножки/, 0.7, REFUSE.BONE],
  [/^утка целиком/, 0.72, REFUSE.BONE],
  [/индейка, бедро/, 0.8, REFUSE.BONE],
  [/свиные р[её]брышки/, 0.6, REFUSE.BONE],
  [/свиная рулька/, 0.6, REFUSE.BONE],
  [/говяжьи р[её]бра/, 0.65, REFUSE.BONE],
  [/бараньи р[её]брышки/, 0.7, REFUSE.BONE],
  [/каре ягн[её]нка/, 0.75, REFUSE.BONE],
  [/t-bone/, 0.85, REFUSE.BONE],
  // Fruits with the peel / stone; melons with the rind
  [START('банан'), 0.64, REFUSE.PEEL],
  [START('апельсин'), 0.73, REFUSE.PEEL],
  [START('мандарин'), 0.74, REFUSE.PEEL],
  [START('грейпфрут'), 0.5, REFUSE.PEEL],
  [START('лимон'), 0.53, REFUSE.PEEL],
  [START('киви'), 0.86, REFUSE.PEEL],
  [START('ананас'), 0.51, REFUSE.PEEL],
  [START('манго'), 0.69, REFUSE.PEEL],
  [START('авокадо'), 0.67, REFUSE.PEEL],
  [START('абрикос'), 0.93, REFUSE.PEEL],
  [START('персик'), 0.96, REFUSE.PEEL],
  [START('нектарин'), 0.91, REFUSE.PEEL],
  [START('слива'), 0.94, REFUSE.PEEL],
  [START('вишня'), 0.9, REFUSE.PEEL],
  [START('черешня'), 0.9, REFUSE.PEEL],
  [START('арбуз'), 0.52, REFUSE.PEEL],
  [START('дыня'), 0.51, REFUSE.PEEL],
];
