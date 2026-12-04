/**
 * Cooking variants of a product in Russian names: "Куриная грудка", "Куриная грудка отварная",
 * "Куриная грудка запечённая", "Шашлык из куриной грудки" are one product in different states.
 *
 * A state is recognized by the words below; removing them gives the base name the variants share.
 * Names that do not reduce to the same base (genitive after "шашлык из", a note in brackets) are
 * mapped by BASE_ALIASES.
 */
import { VARIANT, GENDER, SKIN } from '../constants.js';

/**
 * [state, pattern of the state words] — checked top to bottom; a name with none of them is raw (dry)
 */
export const STATE_WORDS = [
  [VARIANT.GRILL, /^шашлык из |^стейк |\s+на гриле(?=\s|,|$)|-гриль(?=\s|,|$)/],
  [VARIANT.BAKED, /\s+запеч[её]нн?[а-яё]*/],      // also the common misspelling "запеченое"
  [VARIANT.BOILED, /\s+(отвар|вар[её]н)[а-яё]*|\s+на воде(?=\s|,|$)/],
  [VARIANT.STEWED, /\s+туш[её]н(ый|ая|ое|ые)(?=\s|,|$)/], // not "тушёнка" (canned meat)
];

/**
 * [skin, pattern of the skin words]: "Куриное бедро с кожей" / "… без кожи" are one product with and without skin
 */
export const SKIN_WORDS = [
  [SKIN.WITH, /\s+с кожей(?=\s|,|$)/],
  [SKIN.WITHOUT, /\s+без кожи(?=\s|,|$)/],
];

/**
 * Base name (lower case, ё → е, state and skin words removed) → the base name of the raw product
 */
export const BASE_ALIASES = {
  'курица': 'курица целиком',
  'говядина, лопатка': 'говядина, лопатка (гуляш)',
  'говядина, толстый край': 'говядина, толстый край (рибай)',
  'куриной грудки': 'куриная грудка',
  'куриного бедра': 'куриное бедро',
  'свинины, шея': 'свинина, шея',
  'свинины, корейка': 'свинина, корейка',
  'свинины, вырезка': 'свинина, вырезка',
  'свинины, лопатка': 'свинина, лопатка',
  'свинины, окорок': 'свинина, окорок',
  'свинины, грудинка': 'свинина, грудинка',
  'говядины, вырезка': 'говядина, вырезка',
  'говядины, лопатка': 'говядина, лопатка (гуляш)',
  'индейки, филе': 'индейка, филе',
  'индейки, бедро': 'индейка, бедро',
  'утиного филе': 'утиное филе',
  'лазанья, листы': 'листы для лазаньи',
  'овсянка': 'овсяные хлопья',
  'баранины': 'баранина',
  'телятины': 'телятина',
  'рибай': 'говядина, толстый край (рибай)',
  'стриплойн': 'говядина, тонкий край (стриплойн)',
  't-bone': 'говядина, t-bone',
  'пиканья': 'говядина, пиканья',
  'денвер': 'говядина, денвер',
  'топ-блейд': 'говядина, топ-блейд',
  'мачете (скерт)': 'говядина, мачете (скерт)',
  'фланк': 'говядина, фланк',
};

/**
 * Gender by an adjective ending: "отварная", "запечённый", "варёные"
 */
export const ADJECTIVE_GENDER = [
  [/(ая|яя)$/, GENDER.F],
  [/(ые|ие)$/, GENDER.PL],
  [/(ое|ее)$/, GENDER.N],
  [/(ый|ий|ой)$/, GENDER.M],
];

/**
 * Gender by a noun ending, when no adjective tells it: "говядина", "крылья", "картофель"
 */
export const NOUN_GENDER = [
  [/[ая]$/, GENDER.F],
  [/[ыи]$/, GENDER.PL],
  [/[ое]$/, GENDER.N],
];

