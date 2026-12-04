<script setup>
/**
 * Cooked dish in a meal, its head row: name, calories and macros of the eaten part, and the eaten weight in
 * a stepper "− 200 g +" like a product's (all of the dish until changed). A tap elsewhere opens its products
 * below it (MealDishBody.vue); "Delete" swipe removes the dish.
 */
import { computed, onMounted, ref, watch } from 'vue';
import { sumNutrition } from '../js/calc.js';
import { fmt0, fmt1, num, toInput } from '../js/dom.js';
import { t } from '../js/i18n.js';
import { eatenGrams, round, MAX_GRAMS, STEP_GRAMS } from '../js/items.js';
import AppIcon from './AppIcon.vue';
import IconTile from './IconTile.vue';
import SwipeRow from './SwipeRow.vue';

const props = defineProps({
  dish: { type: Object, required: true },
  byId: { type: Map, required: true },
  open: { type: Boolean, default: false },
  highlight: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
});
const emit = defineEmits(['toggle', 'delete', 'change']);

const nutrition = computed(() => sumNutrition([props.dish], props.byId));
const subParts = computed(() => {
  const p = nutrition.value;
  const parts = [
    `${t('macro.p')} ${fmt1.format(p.protein)}`,
    `${t('macro.f')} ${fmt1.format(p.fat)}`,
    `${t('macro.c')} ${fmt1.format(p.carbs)}`,
  ];
  // No stepper in a friend's day: say the weight in text
  if (props.readonly) {
    parts.unshift(`${fmt0.format(eatenGrams(props.dish))} ${t('unit.g')}`);
  }
  return parts;
});

// The input is not bound to the weight: typing "12," must not be rewritten to "12"
const input = ref(null);
const showAmount = () => {
  input.value.value = toInput(round(eatenGrams(props.dish), 1));
};
onMounted(() => {
  if (input.value) {
    showAmount();
  }
});
// Products added or removed while the dish is eaten whole: the stepper follows, unless it is being typed in
watch(() => eatenGrams(props.dish), () => {
  if (input.value && document.activeElement !== input.value) {
    showAmount();
  }
});

/**
 * Eaten weight; empty or zero — nothing eaten yet
 */
function setEaten(grams) {
  props.dish.eaten = Math.min(MAX_GRAMS, Number.isFinite(grams) && grams > 0 ? grams : 0);
  emit('change');
}

/**
 * "−" / "+": the weight snaps to a multiple of the step (123 g → 130 or 120)
 */
function step(direction) {
  const steps = eatenGrams(props.dish) / STEP_GRAMS;
  const next = direction > 0 ? Math.floor(steps + 1e-9) + 1 : Math.ceil(steps - 1e-9) - 1;
  setEaten(Math.max(0, next * STEP_GRAMS));
  showAmount();
}

function onFocus() {
  setTimeout(() => input.value?.select(), 0);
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
        <div class="stepper">
          <button type="button" :aria-label="t('item.decrease')" @click="step(-1)"><AppIcon name="minus" :size="18" /></button>
          <input
            ref="input"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            enterkeyhint="done"
            :aria-label="t('mealDish.eaten')"
            @focus="onFocus"
            @input="setEaten(num($event.target.value))"
            @keydown.enter="$event.target.blur()"
          >
          <span class="stepper__unit">{{ t('unit.g') }}</span>
          <button type="button" :aria-label="t('item.increase')" @click="step(1)"><AppIcon name="plus" :size="18" /></button>
        </div>
      </div>
      <AppIcon name="chevronDown" :size="18" :class="['item__chevron', { 'is-open': open }]" />
    </div>
  </SwipeRow>
</template>
