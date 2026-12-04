<script setup>
/**
 * Cooked dish in a meal, its head row: name, calories of the eaten part, "200 of 420 g" and macros.
 * A tap opens its products and weights below it (MealDishBody.vue); "Delete" swipe removes the dish.
 */
import { computed } from 'vue';
import { sumNutrition } from '../js/calc.js';
import { fmt0, fmt1 } from '../js/dom.js';
import { t } from '../js/i18n.js';
import { cookedGrams } from '../js/items.js';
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
const emit = defineEmits(['toggle', 'delete']);

const nutrition = computed(() => sumNutrition([props.dish], props.byId));
const subParts = computed(() => {
  const p = nutrition.value;
  const cooked = fmt0.format(cookedGrams(props.dish));
  return [
    props.dish.eaten == null
      ? t('mealDish.whole', { grams: cooked })
      : t('mealDish.eatenOf', { eaten: fmt0.format(props.dish.eaten), cooked }),
    `${t('macro.p')} ${fmt1.format(p.protein)}`,
    `${t('macro.f')} ${fmt1.format(p.fat)}`,
    `${t('macro.c')} ${fmt1.format(p.carbs)}`,
  ];
});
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
      <AppIcon name="chevronDown" :size="18" :class="['item__chevron', { 'is-open': open }]" />
    </div>
  </SwipeRow>
</template>
