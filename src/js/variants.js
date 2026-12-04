/**
 * Variants of products: raw, boiled, stewed, baked, grilled versions of the same product, with and without skin,
 * are linked by name (rules in i18n/variants.ru.js), so a meal item can switch between them in one tap.
 * The product list stays flat: every variant is still a separate product.
 */
import { computed } from 'vue';
import { products } from './store.js';
import { classify, CATEGORY } from './icons.js';
import { STATE_WORDS, SKIN_WORDS, BASE_ALIASES, ADJECTIVE_GENDER, NOUN_GENDER } from './i18n/variants.ru.js';
import { VARIANT, GENDER, SKIN } from './constants.js';

/**
 * Product states in the order of the toggle
 */
const ORDER = [VARIANT.RAW, VARIANT.BOILED, VARIANT.STEWED, VARIANT.BAKED, VARIANT.GRILL];
const SKIN_ORDER = [SKIN.WITH, SKIN.WITHOUT];

/**
 * Categories whose raw state is "dry" and boiled one is "cooked" (grains, pasta)
 */
const DRY_CATEGORIES = new Set([CATEGORY.GRAINS, CATEGORY.PASTA]);

const normalize = (name) => name.toLowerCase().replaceAll('ё', 'е').replace(/\s+/g, ' ').trim();
const strip = (text, pattern) => text.replace(pattern, '').replace(/\s+/g, ' ').replace(/,$/, '').trim();

/**
 * State, skin and base name of a product name:
 * "Куриное бедро запечённое без кожи" → { state: baked, skin: without, base: "куриное бедро" }; skin is null if not named
 */
export function variantKey(name) {
  let base = normalize(name ?? '');
  let state = VARIANT.RAW;
  for (const [key, pattern] of STATE_WORDS) {
    if (pattern.test(base)) {
      state = key;
      base = strip(base, pattern);
      break;
    }
  }
  let skin = null;
  for (const [key, pattern] of SKIN_WORDS) {
    if (pattern.test(base)) {
      skin = key;
      base = strip(base, pattern);
      break;
    }
  }
  return { state, skin, base: BASE_ALIASES[base] ?? base };
}

const slot = (skin, state) => `${skin}/${state}`;

/**
 * Bases by the skin their products name: base → Set of skins ("с кожей", "без кожи")
 */
const namedSkins = computed(() => {
  const bases = new Map();
  for (const product of products.value) {
    const { skin, base } = variantKey(product.name);
    if (skin) {
      bases.set(base, (bases.get(base) ?? new Set()).add(skin));
    }
  }
  return bases;
});

/**
 * Variant key with the skin filled in when the name does not say: the opposite of the skin its siblings name —
 * skinless next to "… с кожей" ("Куриная грудка"), with skin next to "… без кожи" ("Куриная голень")
 */
function keyOf(name) {
  const key = variantKey(name);
  const named = key.skin === null ? namedSkins.value.get(key.base) : null;
  if (!named) {
    return key;
  }
  return { ...key, skin: named.has(SKIN.WITH) ? SKIN.WITHOUT : SKIN.WITH };
}

/**
 * Base name → Map(skin/state → product), only bases with two or more products
 */
const groups = computed(() => {
  const all = new Map();
  for (const product of products.value) {
    const { state, skin, base } = keyOf(product.name);
    if (!all.has(base)) {
      all.set(base, new Map());
    }
    const slots = all.get(base);
    if (!slots.has(slot(skin, state))) {
      slots.set(slot(skin, state), product);
    }
  }
  return new Map([...all].filter(([, slots]) => slots.size > 1));
});

/**
 * The group of a product with the product itself in its slot (a user's own copy of a catalog product
 * takes that slot in its own toggles), and its key
 */
function groupOf(product) {
  if (!product) {
    return null;
  }
  const key = keyOf(product.name);
  const slots = groups.value.get(key.base);
  if (!slots) {
    return null;
  }
  const own = slots.get(slot(key.skin, key.state))?.id === product.id ? slots : new Map(slots).set(slot(key.skin, key.state), product);
  return { key, slots: own };
}

/**
 * Cooking variants of a product with the same skin, including itself: [{ state, product, label }] in toggle order
 * (label — translation key); empty if it has none
 */
export function variantsOf(product) {
  const group = groupOf(product);
  if (!group) {
    return [];
  }
  const { skin } = group.key;
  const states = ORDER.filter((state) => group.slots.has(slot(skin, state)));
  if (states.length < 2) {
    return [];
  }
  const list = states.map((state) => group.slots.get(slot(skin, state)));
  const gender = genderOf(list);
  const dry = DRY_CATEGORIES.has(classify(list[0].name).category);
  return states.map((state, i) => ({ state, product: list[i], label: variantLabel(state, gender, dry) }));
}

/**
 * The product with and without skin: [{ skin, product, label }] — in the same cooking state, or raw if there is
 * no such state with the other skin; empty if the product does not come both ways
 */
export function skinsOf(product) {
  const group = groupOf(product);
  if (!group?.key.skin) {
    return [];
  }
  const { state } = group.key;
  const options = SKIN_ORDER.map((skin) => ({
    skin,
    product: group.slots.get(slot(skin, state)) ?? group.slots.get(slot(skin, VARIANT.RAW)),
    label: `variant.skin.${skin}`,
  })).filter((o) => o.product);
  return options.length > 1 ? options : [];
}

const matchGender = (word, table) => table.find(([pattern]) => pattern.test(word))?.[1];

/**
 * Gender of a variant group: from the state adjective in a cooked variant's name ("грудка отварная"),
 * otherwise from the first word of the name ("говядина, фланк", "свиные рёбрышки")
 */
function genderOf(list) {
  for (const product of list) {
    const name = normalize(product.name);
    for (const [, pattern] of STATE_WORDS) {
      const word = name.match(pattern)?.[0].trim();
      const gender = word && matchGender(word, ADJECTIVE_GENDER);
      if (gender) {
        return gender;
      }
    }
  }
  const first = normalize(list[0].name).split(' ')[0].replace(/[^а-я-]/g, '');
  return matchGender(first, ADJECTIVE_GENDER) ?? matchGender(first, NOUN_GENDER) ?? GENDER.M;
}

/**
 * Name of a product without what its toggles show: "Куриное бедро запечённое без кожи" → "Куриное бедро"
 * (the raw variant's name without the skin words); the full name if there is no raw one
 */
export function variantTitle(product, variants, skins) {
  let name = variants.find((v) => v.state === VARIANT.RAW)?.product.name ?? product.name;
  if (skins.length) {
    for (const [, pattern] of SKIN_WORDS) {
      name = name.replace(pattern, '');
    }
  }
  return name.trim();
}

/**
 * Translation key of the skin a product has without naming it ("Куриная голень" — with skin, "Куриная грудка" —
 * skinless next to "… с кожей"), or null when the name says it or the product has no skin variants
 */
export function impliedSkin(product) {
  if (!product || variantKey(product.name).skin) {
    return null;
  }
  const { skin } = keyOf(product.name);
  return skin ? `item.skin.${skin}` : null;
}

/**
 * Full name for places without toggles (a friend's day, a share image): the implied skin is said
 */
export function fullName(product, t) {
  const skin = impliedSkin(product);
  return skin ? `${product.name} ${t(skin)}` : product.name;
}

/**
 * Translation key of a state label in the group's gender: grains and pasta are "dry / cooked", the rest "raw / boiled"
 */
function variantLabel(state, gender, dry) {
  if (state === VARIANT.GRILL) {
    return 'variant.grill';
  }
  const kinds = { [VARIANT.RAW]: dry ? 'dry' : 'raw', [VARIANT.BOILED]: dry ? 'cooked' : 'boiled', [VARIANT.STEWED]: 'stewed', [VARIANT.BAKED]: 'baked' };
  return `variant.${kinds[state]}.${gender}`;
}
