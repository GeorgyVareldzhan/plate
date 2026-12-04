<script setup>
/**
 * Product row with quantity: icon, name, portion calories, macros, stepper "− 150 g +"
 * and "g | pcs" / "ml | g" toggle, and a "raw | boiled | stewed | baked | grill" toggle for products with cooking variants. The same row is used in meals and in dish ingredients.
 * item — { productId, grams, unit }, a reactive object of the parent, changed in place; emits change after any change of
 * quantity or unit, delete — "Delete" swipe, toggle — a tap while picking products for a dish.
 */
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { itemPortion } from '../js/calc.js';
import { fmt0, fmt1, num } from '../js/dom.js';
import { t } from '../js/i18n.js';
import { MAX_GRAMS, amountForInput, steppedAmount, unitGrams, pieceGramsOf, round } from '../js/items.js';
import AppIcon from './AppIcon.vue';
import IconTile from './IconTile.vue';
import { mlDensity } from '../js/icons.js';
import { variantsOf, skinsOf, variantTitle, fullName } from '../js/variants.js';
import { refuseOf, isWhole, wholeNote } from '../js/refuse.js';
import { REFUSE } from '../js/constants.js';
import SwipeRow from './SwipeRow.vue';
import { UNIT } from '../js/constants.js';

const props = defineProps({
  item: { type: Object, required: true },
  product: { type: Object, default: null },
  highlight: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false }, // a friend's day: quantity as text, no controls
  selecting: { type: Boolean, default: false }, // picking products for a dish: a check circle, a tap toggles it
  selected: { type: Boolean, default: false },
});
const emit = defineEmits(['change', 'delete', 'toggle']);

const pieceGrams = computed(() => pieceGramsOf(props.product));
const density = computed(() => mlDensity(props.product));
// Units the product supports: ml for liquids, grams always, pieces with a piece weight (not liquids)
const units = computed(() => [
  ...(density.value ? [UNIT.ML] : []),
  UNIT.G,
  ...(pieceGrams.value ? [UNIT.PCS] : []),
]);
if (!units.value.includes(props.item.unit) && !props.readonly) {
  props.item.unit = units.value[0];
}

// Cooking variants: switching keeps the weight and replaces the product
const variants = computed(() => (props.readonly ? [] : variantsOf(props.product)));
// With and without skin: switches the product, keeping the cooking state when there is one
const skins = computed(() => (props.readonly ? [] : skinsOf(props.product)));
// With the toggles shown the state and skin are not repeated in the name: "Куриное бедро" + [С кожей] [Отварное]
const title = computed(() => {
  if (!props.product) {
    return t('product.unknown');
  }
  if (props.readonly) {
    return fullName(props.product, t);
  }
  return variants.value.length || skins.value.length ? variantTitle(props.product, variants.value, skins.value) : props.product.name;
});

// Weighed whole (meat on the bone, a fruit with the peel): the weight is as weighed, nutrition counts the edible part.
// "As it is" first, like the skin row: meat "With bone | Boneless", fruit "Whole | Edible part"
const refuse = computed(() => (props.readonly ? null : refuseOf(props.product)));
const wholeOptions = computed(() => {
  if (!refuse.value) {
    return [];
  }
  return refuse.value.kind === REFUSE.BONE
    ? [{ whole: true, label: 'item.withBoneLabel' }, { whole: false, label: 'item.boneless' }]
    : [{ whole: true, label: 'item.whole' }, { whole: false, label: 'item.edible' }];
});

/**
 * Mark the item as weighed whole or edible; a quantity in pieces keeps its count (2 bananas stay 2 bananas)
 */
function setWhole(whole) {
  if (isWhole(props.item) === whole) {
    return;
  }
  const pieces = props.item.unit === UNIT.PCS ? props.item.grams / unitGrams(props.item, props.product) : null;
  delete props.item.bone;
  if (whole) {
    props.item.whole = true;
  } else {
    delete props.item.whole;
  }
  if (pieces !== null) {
    props.item.grams = round(pieces * unitGrams(props.item, props.product), 1);
  }
  showAmount();
  emit('change');
}

/**
 * Replace the product with its other cooking variant; a unit the new product lacks falls back to ml or grams
 */
function setVariant(product) {
  if (product.id === props.item.productId) {
    return;
  }
  props.item.productId = product.id;
  if (isWhole(props.item) && !refuseOf(product)) {
    delete props.item.whole;
    delete props.item.bone;
  }
  if ((props.item.unit === UNIT.PCS && !pieceGramsOf(product)) || (props.item.unit === UNIT.ML && !mlDensity(product))) {
    props.item.unit = mlDensity(product) ? UNIT.ML : UNIT.G;
  }
  showAmount();
  emit('change');
}

/**
 * Short name of a unit for the stepper and the toggle
 */
function unitLabel(unit) {
  if (unit === UNIT.PCS) {
    return t('unit.pcs');
  }
  return unit === UNIT.ML ? t('unit.ml') : t('unit.g');
}

// Input label for screen readers by unit
const AMOUNT_LABEL = Object.freeze({ [UNIT.G]: 'item.amountG', [UNIT.PCS]: 'item.amountPcs', [UNIT.ML]: 'item.amountMl' });

const nutrition = computed(() => (props.product ? itemPortion(props.item, props.product) : null));
const subParts = computed(() => {
  const p = nutrition.value;
  const parts = [
    `${t('macro.p')} ${fmt1.format(p.protein)}`,
    `${t('macro.f')} ${fmt1.format(p.fat)}`,
    `${t('macro.c')} ${fmt1.format(p.carbs)}`,
  ];
  const { unit } = props.item;
  const grams = `${fmt0.format(props.item.grams)} ${t('unit.g')}`;
  const ml = density.value ? `${fmt0.format(props.item.grams / density.value)} ${t('unit.ml')}` : grams;
  if (props.readonly) {
    if (unit === UNIT.PCS && pieceGrams.value) {
      parts.unshift(`${fmt1.format(props.item.grams / pieceGrams.value)} ${t('unit.pcs')} · ${ml}`);
    } else {
      // Liquids saved in pieces before pieces were dropped for them read as ml
      parts.unshift(unit !== UNIT.G && density.value ? ml : grams);
    }
    // No toggle in a friend's day: say it in text
    const note = wholeNote(props.item, props.product);
    if (note) {
      parts[0] += ` ${t(note)}`;
    }
  } else if (unit === UNIT.PCS) {
    // A piece of a drink is shown in ml (a 330 ml can), of food in g
    parts.unshift(ml);
  } else if (unit === UNIT.ML) {
    parts.unshift(grams);
  }
  return parts;
});

// The input is not bound to the grams: typing "12," must not be rewritten to "12"
const input = ref(null);
const showAmount = () => {
  input.value.value = amountForInput(props.item, props.product);
};
onMounted(() => {
  if (input.value) {
    showAmount();
  }
});
// The stepper comes back after picking products for a dish: fill it again
watch(() => props.selecting, async (selecting) => {
  await nextTick();
  if (!selecting && input.value) {
    showAmount();
  }
});

/**
 * Set the quantity in the current unit
 */
function setAmount(amount) {
  const value = Number.isFinite(amount) && amount > 0 ? amount : 0;
  props.item.grams = Math.min(MAX_GRAMS, value * unitGrams(props.item, props.product));
  emit('change');
}

function step(direction) {
  setAmount(steppedAmount(props.item, props.product, direction));
  showAmount();
}

/**
 * Unit toggle — only for products with more than one unit (a piece weight set, or a liquid)
 */
function setUnit(unit) {
  if (props.item.unit === unit) {
    return;
  }
  props.item.unit = unit;
  showAmount();
  emit('change');
}

function onFocus() {
  setTimeout(() => input.value?.select(), 0);
}
</script>

<template>
  <SwipeRow
    :class="['item', { 'item--selecting': selecting }]"
    :highlight="highlight"
    :locked="readonly || selecting"
    :role="selecting ? 'checkbox' : null"
    :aria-checked="selecting ? String(selected) : null"
    @delete="emit('delete')"
    @click="selecting && emit('toggle')"
  >
    <span v-if="selecting" :class="['check', { 'is-on': selected }]"><AppIcon v-if="selected" name="check" :size="16" /></span>
    <IconTile :product="product ?? { name: '' }" />
    <div class="item__head">
      <span class="item__title">{{ title }}</span>
      <span class="item__kcal"><template v-if="nutrition">{{ fmt0.format(nutrition.kcal) }}<small>{{ ` ${t('unit.kcal')}` }}</small></template></span>
    </div>
    <div class="item__line">
      <span class="item__sub">
        <template v-if="nutrition">
          <!-- Keep each value whole: line breaks only between them -->
          <template v-for="(text, i) in subParts" :key="i">{{ i ? ' · ' : '' }}<span class="nowrap">{{ text }}</span></template>
        </template>
        <template v-else>{{ t('product.deleted') }}</template>
      </span>
      <div v-if="!readonly && !selecting" class="item__controls">
        <div class="stepper">
          <button type="button" :aria-label="t('item.decrease')" @click="step(-1)"><AppIcon name="minus" :size="18" /></button>
          <input
            ref="input"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            enterkeyhint="done"
            :aria-label="t(AMOUNT_LABEL[item.unit] ?? AMOUNT_LABEL[UNIT.G])"
            @focus="onFocus"
            @input="setAmount(num($event.target.value))"
            @keydown.enter="$event.target.blur()"
          >
          <span class="stepper__unit">{{ unitLabel(item.unit) }}</span>
          <button type="button" :aria-label="t('item.increase')" @click="step(1)"><AppIcon name="plus" :size="18" /></button>
        </div>
        <div v-if="units.length > 1" class="units" role="group" :aria-label="t('item.units')">
          <button v-for="u in units" :key="u" type="button" :data-unit="u" :aria-pressed="String(item.unit === u)" @click="setUnit(u)">
            {{ u === UNIT.PCS ? `${t('unit.pcs')} · ${fmt0.format(pieceGrams)} ${t('unit.g')}` : unitLabel(u) }}
          </button>
        </div>
      </div>
    </div>
    <!-- Skin and bone: side by side when they fit, the second wraps on a narrow screen -->
    <div v-if="!selecting && (skins.length || wholeOptions.length)" class="item__variants item__toggles">
      <div v-if="skins.length" class="units" role="group" :aria-label="t('item.skin')">
        <button
          v-for="o in skins"
          :key="o.skin"
          type="button"
          :aria-pressed="String(o.product.id === item.productId)"
          @click="setVariant(o.product)"
        >
          {{ t(o.label) }}
        </button>
      </div>
      <div v-if="wholeOptions.length" class="units" role="group" :aria-label="t('item.wholeToggle')">
        <button
          v-for="o in wholeOptions"
          :key="o.label"
          type="button"
          :aria-pressed="String(isWhole(item) === o.whole)"
          @click="setWhole(o.whole)"
        >
          {{ t(o.label) }}
        </button>
      </div>
    </div>
    <div v-if="!selecting && variants.length" class="units item__variants" role="group" :aria-label="t('item.variants')">
      <button
        v-for="v in variants"
        :key="v.state"
        type="button"
        :aria-pressed="String(v.product.id === item.productId)"
        @click="setVariant(v.product)"
      >
        {{ t(v.label) }}
      </button>
    </div>
  </SwipeRow>
</template>
