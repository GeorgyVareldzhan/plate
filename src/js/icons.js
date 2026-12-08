/**
 * Product icons and categories.
 *
 * A product stores an icon key (product.icon), not an image. Currently the key is rendered as an emoji;
 * to switch to a custom drawn set, only IconTile.vue (and renderIcon for the share image) needs changing —
 * the data stays untouched.
 * Do not rename keys: they are already saved on products on users' devices.
 *
 * If a product has no icon of its own, the icon and category are matched by name (RULES, top to bottom —
 * first match wins). So the catalog can be edited without thinking about icons, and new products get
 * a fitting image right away.
 *
 * Emoji up to Unicode 15.1 (iOS 17.4+). Newer ones (e.g. 🫜 from iOS 18.4) are not used:
 * on older systems they show up as an empty box.
 */
import { RULES, LIQUID, DENSITY } from './i18n/icon-rules.ru.js';

/**
 * Category of products that match no rule
 */
export const OTHER_CATEGORY = 'other';

/**
 * Categories referred to in code (the full list is CATEGORIES)
 */
export const CATEGORY = Object.freeze({ DRINKS: 'drinks', GRAINS: 'grains', PASTA: 'pasta' });

/**
 * Icon picker grid sections: [title, { key: emoji }]
 */
export const ICON_GROUPS = [
  ['meatPoultry', {
    steak: '🥩', meatBone: '🍖', bacon: '🥓', sausage: '🌭', poultry: '🍗',
  }],
  ['fishSeafood', {
    fish: '🐟', tropicalFish: '🐠', blowfish: '🐡', shark: '🦈', shrimp: '🦐', friedShrimp: '🍤',
    lobster: '🦞', crab: '🦀', squid: '🦑', octopus: '🐙', oyster: '🦪', shell: '🐚',
    caviar: '🍣', fishCake: '🍥',
  }],
  ['eggsDairy', {
    egg: '🥚', friedEgg: '🍳', milk: '🥛', babyBottle: '🍼', cheese: '🧀', butter: '🧈',
  }],
  ['grainsBakery', {
    rice: '🍚', riceBall: '🍙', riceCracker: '🍘', porridge: '🥣', pasta: '🍝', noodles: '🍜',
    grain: '🌾', beans: '🫘', bread: '🍞', baguette: '🥖', croissant: '🥐', bagel: '🥯',
    flatbread: '🫓', pancakes: '🥞', waffle: '🧇', pretzel: '🥨',
  }],
  ['readyMeals', {
    salad: '🥗', soup: '🍲', stew: '🥘', fondue: '🫕', curry: '🍛', dumpling: '🥟',
    pizza: '🍕', burger: '🍔', sandwich: '🥪', shawarma: '🥙', wrap: '🌯', taco: '🌮',
    tamale: '🫔', falafel: '🧆', oden: '🍢', bento: '🍱', takeout: '🥡', fortune: '🥠',
  }],
  ['vegetables', {
    potato: '🥔', sweetPotato: '🍠', carrot: '🥕', onion: '🧅', garlic: '🧄', ginger: '🫚',
    cucumber: '🥒', tomato: '🍅', pepper: '🫑', hotPepper: '🌶️', eggplant: '🍆', pumpkin: '🎃',
    cabbage: '🥬', broccoli: '🥦', avocado: '🥑', peas: '🫛', corn: '🌽', olive: '🫒',
  }],
  ['greens', {
    herbs: '🌿', seedling: '🌱', shamrock: '☘️', clover: '🍀', mushroom: '🍄', brownMushroom: '🍄‍🟫',
  }],
  ['fruits', {
    apple: '🍎', greenApple: '🍏', pear: '🍐', peach: '🍑', cherry: '🍒', grapes: '🍇',
    watermelon: '🍉', melon: '🍈', banana: '🍌', orange: '🍊', lemon: '🍋', lime: '🍋‍🟩',
    pineapple: '🍍', mango: '🥭', kiwi: '🥝', coconut: '🥥', strawberry: '🍓', berries: '🫐',
  }],
  ['nuts', {
    peanut: '🥜', nut: '🌰', seeds: '🌻',
  }],
  ['sweets', {
    chocolate: '🍫', candy: '🍬', lollipop: '🍭', honey: '🍯', cake: '🍰', birthdayCake: '🎂',
    cupcake: '🧁', pie: '🥧', doughnut: '🍩', cookie: '🍪', custard: '🍮', iceCream: '🍨',
    softIce: '🍦', shavedIce: '🍧', dango: '🍡', mooncake: '🥮',
  }],
  ['saucesSpices', {
    oil: '🫗', jar: '🫙', salt: '🧂', canned: '🥫',
  }],
  ['snacks', {
    chips: '🍟', popcorn: '🍿',
  }],
  ['drinks', {
    water: '💧', ice: '🧊', juice: '🧃', shake: '🥤', bubbleTea: '🧋', tea: '🍵', teapot: '🫖',
    coffee: '☕', mate: '🧉',
  }],
  ['alcohol', {
    beer: '🍺', beers: '🍻', wine: '🍷', champagne: '🥂', bottle: '🍾', cocktail: '🍹',
    martini: '🍸', spirits: '🥃', sake: '🍶',
  }],
  [OTHER_CATEGORY, {
    plate: '🍽️', cutlery: '🍴', spoon: '🥄', chopsticks: '🥢', pill: '💊',
  }],
];

/**
 * All icons: key → emoji
 */
export const ICONS = Object.assign({}, ...ICON_GROUPS.map(([, icons]) => icons));

export const DEFAULT_ICON = 'plate';

/**
 * Categories in display order in the product list; hue — icon tile hue
 */
export const CATEGORIES = [
  ['beef', 8], ['pork', 355], ['lamb', 14], ['meat', 8], ['sausages', 2],
  ['chicken', 28], ['turkey', 34], ['duck', 22], ['poultry', 28],
  ['fish', 205], ['seafood', 190], ['eggs', 45], ['dairy', 210], ['cheese', 42],
  ['grains', 38], ['pasta', 40], ['bread', 32], ['bakery', 32], ['readyMeals', 18], ['vegetables', 110],
  ['fermented', 75], ['greens', 95], ['fruits', 350], ['berries', 280], ['driedFruits', 30],
  ['nuts', 32], ['oilsSauces', 55], ['snacks', 20], ['sweets', 300], ['sports', 250],
  ['Bombbar', 300], ['Snaq Fabriq', 300], ['От Розумовича', 8], ['Роллтон', 18], ['Бигбон', 18],
  ['drinks', 260], [OTHER_CATEGORY, 0],
];
const HUE = Object.fromEntries(CATEGORIES);


/**
 * Category and icon by product name
 */
export function classify(name) {
  const n = name.toLowerCase();
  for (const [category, icon, pattern] of RULES) {
    if (pattern.test(n)) {
      return { category, icon };
    }
  }
  return { category: OTHER_CATEGORY, icon: DEFAULT_ICON };
}

/**
 * Category by icon — for products with an unrecognized name but a manually chosen icon
 */
const ICON_CATEGORY = {};
for (const [category, key] of RULES) {
  ICON_CATEGORY[key] ??= category;
}
// Icons with no name-based rules
Object.assign(ICON_CATEGORY, {
  tropicalFish: 'fish', blowfish: 'fish', shark: 'fish',
  friedShrimp: 'seafood', shell: 'seafood', fishCake: 'seafood', babyBottle: 'dairy',
  riceBall: 'grains', riceCracker: 'grains', fondue: 'readyMeals', tamale: 'readyMeals',
  oden: 'readyMeals', bento: 'readyMeals', takeout: 'readyMeals', fortune: 'bakery',
  shamrock: 'greens', clover: 'greens', brownMushroom: 'greens',
  birthdayCake: 'bakery', softIce: 'sweets', shavedIce: 'sweets',
  dango: 'sweets', mooncake: 'bakery', ice: 'drinks', teapot: 'drinks',
  beers: 'drinks', bottle: 'drinks',
});

export const productIcon = (product) => (product?.icon && ICONS[product.icon] ? product.icon : classify(product?.name ?? '').icon);

/**
 * Brands get their own sections in the product list. Icon and tile color follow the product type.
 */
const BRANDS = [
  ['Bombbar', /bombbar/],
  ['Snaq Fabriq', /snaq fabriq/],
  ['От Розумовича', /^от розумовича/],
  ['Роллтон', /^роллтон/],
  ['Бигбон', /^бигбон/],
];

/**
 * Category by product type (meat, sweets…) — determines the icon tile color
 */
function typeCategory(product) {
  const { category } = classify(product?.name ?? '');
  if (category !== OTHER_CATEGORY || !product?.icon) {
    return category;
  }
  return ICON_CATEGORY[product.icon] ?? category;
}

/**
 * Liquid product: amounts in ml instead of g (stored the same, 1 ml = 1 g)
 */
export const isLiquid = (product) => mlDensity(product) !== null;

/**
 * Density (g/ml) of a liquid — drinks, broths, milk: measured in ml by default, also weighable in g.
 * null for solid products. Liquids without their own density count as water (1 g/ml).
 */
export function mlDensity(product) {
  const name = (product?.name ?? '').toLowerCase();
  const density = DENSITY.find(([pattern]) => pattern.test(name))?.[1];
  if (density) {
    return density;
  }
  return typeCategory(product) === CATEGORY.DRINKS || LIQUID.test(name) ? 1 : null;
}

/**
 * Length of the brand prefix in a product name ("Bombbar …"), 0 for products without a brand
 */
export function brandPrefixLength(name) {
  const lower = name.toLowerCase();
  const brand = BRANDS.find(([title, pattern]) => pattern.test(lower) && lower.startsWith(title.toLowerCase()));
  return brand ? brand[0].length + 1 : 0;
}

/**
 * Product list section: the brand for branded products, otherwise the type category
 */
export function productCategory(product) {
  const name = (product?.name ?? '').toLowerCase();
  const brand = BRANDS.find(([, pattern]) => pattern.test(name));
  return brand ? brand[0] : typeCategory(product);
}

/**
 * Hue of a product's icon tile (IconTile.vue)
 */
export const tileHue = (product) => HUE[typeCategory(product)] ?? 0;

/**
 * Emoji for an icon key. For a drawn set, render an <svg> by the key in IconTile.vue instead.
 */
export function renderIcon(key) {
  return ICONS[key] ?? ICONS[DEFAULT_ICON];
}
