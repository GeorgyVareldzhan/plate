<script setup>
/**
 * Cooked dish in a meal, its head row: name, calories and macros of the eaten part, and the eaten weight in
 * a stepper "− 200 g +" like a product's (all of the dish until changed). A dish with a yield (9 burgers) can be
 * counted in servings: "− 1 pcs +" with a pcs / g toggle. A tap elsewhere opens its products below it
 * (MealDishBody.vue); "Delete" swipe removes the dish.
 */
import { computed } from 'vue';
import { sumNutrition } from '../js/calc.js';
import { fmt0, fmt1 } from '../js/dom.js';
import { t } from '../js/i18n.js';
import { eatenGrams, servingGrams, MAX_GRAMS, STEP_GRAMS, STEP_PIECES } from '../js/items.js';
import { UNIT } from '../js/constants.js';
import AppIcon from './AppIcon.vue';
import IconTile from './IconTile.vue';
import SwipeRow from './SwipeRow.vue';
import StepperInput from './StepperInput.vue';

const props = defineProps({
  dish: { type: Object, required: true },
  byId: { type: Map, required: true },
  open: { type: Boolean, default: false },
  highlight: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
});
const emit = defineEmits(['toggle', 'delete', 'change']);

const nutrition = computed(() => sumNutrition([props.dish], props.byId));
// Weight of one serving; the amount is in servings when the dish has a yield and pcs is chosen
const pieceGrams = computed(() => servingGrams(props.dish));
const inPieces = computed(() => pieceGrams.value !== null && props.dish.unit === UNIT.PCS);
const amount = computed(() => (inPieces.value ? eatenGrams(props.dish) / pieceGrams.value : eatenGrams(props.dish)));
const subParts = computed(() => {
  const p = nutrition.value;
  const parts = [
    `${t('macro.p')} ${fmt1.format(p.protein)}`,
    `${t('macro.f')} ${fmt1.format(p.fat)}`,
    `${t('macro.c')} ${fmt1.format(p.carbs)}`,
  ];
  // No stepper in a friend's day: say the weight in text
  if (props.readonly) {
    parts.unshift(inPieces.value
      ? `${fmt1.format(amount.value)} ${t('unit.pcs')}`
      : `${fmt0.format(eatenGrams(props.dish))} ${t('unit.g')}`);
  }
  return parts;
});

/**
 * Eaten weight; empty or zero — nothing eaten yet
 */
function setEaten(grams) {
  props.dish.eaten = Math.min(MAX_GRAMS, Number.isFinite(grams) && grams > 0 ? grams : 0);
  emit('change');
}

/**
 * Amount typed in the current unit: servings or grams
 */
function setAmount(value) {
  setEaten(inPieces.value ? value * pieceGrams.value : value);
}

/**
 * Servings / grams toggle of a dish with a yield; the eaten weight stays
 */
function setUnit(unit) {
  if (props.dish.unit === unit) {
    return;
  }
  props.dish.unit = unit;
  emit('change');
}
</script>

<template>
  <SwipeRow
    class="item item--dish"
    :highlight="highlight"
    :locked="readonly"
    role="button"
    :aria-expanded="String(open)"
    @delete="emit('delete')"
    @click="emit('toggle')"
  >
    <IconTile :product="{ name: dish.name }" />
    <div class="item__head">
      <span class="item__title">{{ dish.name.trim() || t('mealDish.untitled') }}</span>
      <span class="item__kcal">{{ fmt0.format(nutrition.kcal) }}<small>{{ ` ${t('unit.kcal')}` }}</small></span>
    </div>
    <div class="item__line">
      <span class="item__sub">
        <template v-for="(text, i) in subParts" :key="i">{{ i ? ' · ' : '' }}<span class="nowrap">{{ text }}</span></template>
      </span>
      <div v-if="!readonly" class="item__controls" @click.stop>
        <StepperInput
          :model-value="amount"
          :step="inPieces ? STEP_PIECES : STEP_GRAMS"
          :digits="inPieces ? 2 : 1"
          :max="inPieces ? MAX_GRAMS / pieceGrams : MAX_GRAMS"
          :unit="t(inPieces ? 'unit.pcs' : 'unit.g')"
          :label="t('mealDish.eaten')"
          @update:model-value="setAmount"
        />
        <div v-if="pieceGrams" class="units" role="group" :aria-label="t('item.units')">
          <button type="button" :aria-pressed="String(inPieces)" @click="setUnit(UNIT.PCS)">{{ `${t('unit.pcs')} · ${fmt0.format(pieceGrams)} ${t('unit.g')}` }}</button>
          <button type="button" :aria-pressed="String(!inPieces)" @click="setUnit(UNIT.G)">{{ t('unit.g') }}</button>
        </div>
      </div>
      <AppIcon name="chevronDown" :size="18" :class="['item__chevron', { 'is-open': open }]" />
    </div>
  </SwipeRow>
</template>
