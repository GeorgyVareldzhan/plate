/**
 * Variants of products: raw, boiled, baked, grilled versions of the same product, and a fruit weighed
 * with its peel or stone, are linked by name (rules in i18n/variants.ru.js), so a meal item can switch
 * between them in one tap.
 * The product list stays flat: every variant is still a separate product.
 */
import { computed } from 'vue';
import { products } from './store.js';
import { classify, CATEGORY } from './icons.js';
import { STATE_WORDS, BASE_ALIASES, ADJECTIVE_GENDER, NOUN_GENDER } from './i18n/variants.ru.js';
import { VARIANT, GENDER } from './constants.js';

/**
 * Product states in the order of the toggle
 */
const ORDER = [VARIANT.WHOLE, VARIANT.RAW, VARIANT.BOILED, VARIANT.BAKED, VARIANT.GRILL];

/**
 * Categories whose raw state is "dry" and boiled one is "cooked" (grains, pasta)
 */
const DRY_CATEGORIES = new Set([CATEGORY.GRAINS, CATEGORY.PASTA]);

const normalize = (name) => name.toLowerCase().replaceAll('ё', 'е').replace(/\s+/g, ' ').trim();

/**
 * State and base name of a product name: "Куриная грудка отварная" → { state: boiled, base: "куриная грудка" }
 */
export function variantKey(name) {
  let base = normalize(name ?? '');
  let state = VARIANT.RAW;
  for (const [key, pattern] of STATE_WORDS) {
    if (pattern.test(base)) {
      state = key;
      base = base.replace(pattern, '').replace(/\s+/g, ' ').replace(/,$/, '').trim();
      break;
    }
  }
  return { state, base: BASE_ALIASES[base] ?? base };
}

/**
 * Base name → Map(state → product), only bases with two or more states
 */
const groups = computed(() => {
  const all = new Map();
  for (const product of products.value) {
    const { state, base } = variantKey(product.name);
    if (!all.has(base)) {
      all.set(base, new Map());
    }
    const states = all.get(base);
    if (!states.has(state)) {
      states.set(state, product);
    }
  }
  return new Map([...all].filter(([, states]) => states.size > 1));
});

/**
 * Variants of a product including itself: [{ state, product, label }] in toggle order (label — translation key);
 * empty if it has none
 */
export function variantsOf(product) {
  if (!product) {
    return [];
  }
  const { base, state } = variantKey(product.name);
  const states = groups.value.get(base);
  if (!states) {
    return [];
  }
  // A second product with the same state (a user's own copy) takes that state's place in its own toggle
  return ordered(states.get(state)?.id === product.id ? states : new Map(states).set(state, product));
}

function ordered(states) {
  const list = [...states.values()];
  const gender = genderOf(list);
  const dry = DRY_CATEGORIES.has(classify(list[0].name).category);
  // Fruit weighed whole or only its edible part: "Whole | Edible part"
  const fruit = states.has(VARIANT.WHOLE);
  return ORDER.filter((state) => states.has(state)).map((state) => ({
    state,
    product: states.get(state),
    label: fruit ? FRUIT_LABEL[state] : variantLabel(state, gender, dry),
  }));
}

// Labels of a fruit's variants
const FRUIT_LABEL = Object.freeze({ [VARIANT.WHOLE]: 'variant.whole', [VARIANT.RAW]: 'variant.edible' });

const matchGender = (word, table) => table.find(([pattern]) => pattern.test(word))?.[1];

/**
 * Gender of a variant group: from the state adjective in a cooked variant's name ("грудка отварная"),
 * otherwise from the first word of the name ("говядина, фланк", "свиные рёбрышки")
 */
function genderOf(products) {
  for (const product of products) {
    const name = normalize(product.name);
    for (const [, pattern] of STATE_WORDS) {
      const word = name.match(pattern)?.[0].trim();
      const gender = word && matchGender(word, ADJECTIVE_GENDER);
      if (gender) {
        return gender;
      }
    }
  }
  const first = normalize(products[0].name).split(' ')[0].replace(/[^а-я-]/g, '');
  return matchGender(first, ADJECTIVE_GENDER) ?? matchGender(first, NOUN_GENDER) ?? GENDER.M;
}

/**
 * Name of a product without its state, for a row that shows the state in the toggle:
 * "Куриная грудка отварная" → "Куриная грудка" (the raw variant's name); the full name if there is no raw one
 */
export function variantTitle(product, variants) {
  return variants.find((v) => v.state === VARIANT.RAW)?.product.name ?? product.name;
}

/**
 * Translation key of a state label in the group's gender: grains and pasta are "dry / cooked", the rest "raw / boiled"
 */
function variantLabel(state, gender, dry) {
  if (state === VARIANT.GRILL) {
    return 'variant.grill';
  }
  const kinds = { [VARIANT.RAW]: dry ? 'dry' : 'raw', [VARIANT.BOILED]: dry ? 'cooked' : 'boiled', [VARIANT.BAKED]: 'baked' };
  return `variant.${kinds[state]}.${gender}`;
}
