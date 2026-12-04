/**
 * Values shared across the app: stored field values, Firestore collections, screen names.
 * No imports: Node scripts use it too.
 */

/**
 * How an item's quantity is entered and shown; the weight is always stored in grams
 */
export const UNIT = Object.freeze({ G: 'g', PCS: 'pcs', ML: 'ml' });

/**
 * Cooking state of a product: raw (dry), boiled (cooked), stewed, baked, grilled — the variant toggle of an item
 */
export const VARIANT = Object.freeze({ RAW: 'raw', BOILED: 'boiled', STEWED: 'stewed', BAKED: 'baked', GRILL: 'grill' });

/**
 * Skin of a product that comes with or without it (chicken thigh, duck fillet) — the skin toggle of an item
 */
export const SKIN = Object.freeze({ WITH: 'with', WITHOUT: 'without' });

/**
 * What is not eaten of a product weighed whole: the bone of meat, the peel or stone of a fruit
 */
export const REFUSE = Object.freeze({ BONE: 'bone', PEEL: 'peel' });

/**
 * Grammatical gender of a product name — the form of its variant labels ("Сырая грудка", "Сырой картофель")
 */
export const GENDER = Object.freeze({ M: 'm', F: 'f', N: 'n', PL: 'pl' });

/**
 * Nutrients: product values per 100 g, day totals and targets
 */
export const NUTRIENT = Object.freeze({ KCAL: 'kcal', PROTEIN: 'protein', FAT: 'fat', CARBS: 'carbs' });

/**
 * All nutrients in display order
 */
export const NUTRIENT_KEYS = Object.freeze(Object.values(NUTRIENT));

/**
 * Dietary fiber: part of the carbs (catalog products from USDA count it in), stored apart from the nutrients above
 */
export const FIBER = 'fiber';

/**
 * Macronutrients in display order
 */
export const MACRO_KEYS = Object.freeze([NUTRIENT.PROTEIN, NUTRIENT.FAT, NUTRIENT.CARBS]);

/**
 * A value against its target
 */
export const STATUS = Object.freeze({ OK: 'ok', BAD: 'bad' });

/**
 * Firestore collections
 */
export const COLLECTION = Object.freeze({
  CATALOG: 'catalog',
  STARTER_DISHES: 'starterDishes',
  USERS: 'users',
  PROFILES: 'profiles',
  INVITES: 'invites',
  DISH_SHARES: 'dishShares',
  // Inside users/{uid}
  PRODUCTS: 'products',
  DAYS: 'days',
  DISHES: 'dishes',
  META: 'meta',
  FRIENDS: 'friends',
});

/**
 * Documents in users/{uid}/meta
 */
export const META_DOC = Object.freeze({ ACCOUNT: 'account' });

/**
 * Screens (route names)
 */
export const ROUTE = Object.freeze({
  AUTH: 'auth',
  DAYS: 'days',
  DAY: 'day',
  DISHES: 'dishes',
  DISH: 'dish',
  PRODUCTS: 'products',
});

/**
 * Interface languages
 */
export const LANGUAGE = Object.freeze({ EN: 'en', RU: 'ru' });

/**
 * Product and dish names are Russian: they are sorted by Russian rules in any interface language
 */
export const NAME_COLLATION = LANGUAGE.RU;

/**
 * Id of the "All" chip above search results
 */
export const CHIP_ALL = 'all';
