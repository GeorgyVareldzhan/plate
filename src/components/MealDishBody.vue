<script setup>
/**
 * Open cooked dish under its head row (MealDishRow.vue): name, weight of the whole cooked dish, eaten weight,
 * and its products as they went in. Changes the dish in place and emits change; add — "Add to the dish",
 * ungroup — back to separate products of the meal, empty — its last product was deleted.
 * It can also be saved to the dishes list (as a recipe) and sent to a friend.
 */
import { ref } from 'vue';
import { db } from '../js/db.js';
import { fmt0, num, toInput } from '../js/dom.js';
import { t } from '../js/i18n.js';
import { keyOf, rawGrams, copyItems, MAX_GRAMS } from '../js/items.js';
import { dishes } from '../js/store.js';
import { friends, displayName, shareDish } from '../js/friends.js';
import { actionSheet } from '../js/ui.js';
import { COLLECTION } from '../js/constants.js';
import AddRow from './AddRow.vue';
import ItemRow from './ItemRow.vue';

const props = defineProps({
  dish: { type: Object, required: true },
  byId: { type: Map, required: true },
  readonly: { type: Boolean, default: false },
  updated: { type: Set, default: () => new Set() }, // keys of products just added — highlighted
});
const emit = defineEmits(['change', 'add', 'ungroup', 'empty']);

// Inputs keep what is typed ("12,"); the dish gets the number
const cookedText = ref(props.dish.cooked != null ? toInput(props.dish.cooked) : '');
const eatenText = ref(props.dish.eaten != null ? toInput(props.dish.eaten) : '');

/**
 * Cooked or eaten weight; empty — the default (the products' weight, all of it)
 */
function setWeight(key, text) {
  const value = num(text);
  if (Number.isFinite(value) && value > 0) {
    props.dish[key] = Math.min(MAX_GRAMS, value);
  } else {
    delete props.dish[key];
  }
  emit('change');
}

function setName(e) {
  props.dish.name = e.target.value;
  emit('change');
}

const saved = ref(false);
const sentTo = ref('');

/**
 * Save the dish to the dishes list as a recipe; a dish of the same name there gets these products instead
 */
function saveToDishes() {
  const name = props.dish.name.trim() || t('mealDish.untitled');
  const now = Date.now();
  const same = dishes.value.find((d) => d.name.trim() === name);
  if (same && !confirm(t('mealDish.replaceConfirm', { name }))) {
    return;
  }
  const items = copyItems(props.dish.items);
  if (same) {
    db.put(COLLECTION.DISHES, { ...same, items, updatedAt: now });
  } else {
    db.put(COLLECTION.DISHES, { name, items, createdAt: now, updatedAt: now });
  }
  saved.value = true;
}

/**
 * Send the dish to a friend picked in an action sheet
 */
function share() {
  actionSheet(t('mealDish.shareTo'), friends.value.map((f) => ({
    label: displayName(f),
    onClick: () => {
      shareDish(f.uid, props.dish);
      sentTo.value = displayName(f);
    },
  })));
}

function removeItem(index) {
  props.dish.items.splice(index, 1);
  emit(props.dish.items.length ? 'change' : 'empty');
}
</script>

<template>
  <li class="dish-body">
    <ul v-if="!readonly" class="dish-body__fields">
      <li class="form-row">
        <input class="form-row__full dish-body__name" type="text" :value="dish.name" :placeholder="t('mealDish.name')" enterkeyhint="done" @input="setName" @keydown.enter="$event.target.blur()">
      </li>
      <li class="form-row">
        <span class="form-row__label">{{ t('mealDish.cooked') }}</span>
        <span class="form-row__input">
          <input v-model="cookedText" type="text" inputmode="decimal" autocomplete="off" :placeholder="fmt0.format(rawGrams(dish))" :aria-label="t('mealDish.cooked')" @input="setWeight('cooked', cookedText)">
          <em>{{ t('unit.g') }}</em>
        </span>
      </li>
      <li class="form-row">
        <span class="form-row__label">{{ t('mealDish.eaten') }}</span>
        <span class="form-row__input">
          <input v-model="eatenText" type="text" inputmode="decimal" autocomplete="off" :placeholder="t('mealDish.all')" :aria-label="t('mealDish.eaten')" @input="setWeight('eaten', eatenText)">
          <em>{{ t('unit.g') }}</em>
        </span>
      </li>
    </ul>
    <ul class="dish-body__items group--icons">
      <ItemRow
        v-for="(item, i) in dish.items"
        :key="keyOf(item)"
        :item="item"
        :product="byId.get(item.productId)"
        :readonly="readonly"
        :highlight="updated.has(keyOf(item))"
        @change="emit('change')"
        @delete="removeItem(i)"
      />
      <AddRow v-if="!readonly" :label="t('mealDish.addProduct')" @add="emit('add')" />
    </ul>
    <template v-if="!readonly">
      <p class="dish-body__note">{{ t('mealDish.note') }}</p>
      <div v-if="dish.items.length" class="dish-body__actions">
        <button type="button" class="link" :disabled="saved" @click="saveToDishes">{{ saved ? t('mealDish.saved') : t('mealDish.save') }}</button>
        <button v-if="friends.length" type="button" class="link" @click="share">{{ sentTo ? t('mealDish.sent', { name: sentTo }) : t('mealDish.share') }}</button>
        <button type="button" class="link" @click="emit('ungroup')">{{ t('mealDish.ungroup') }}</button>
      </div>
    </template>
  </li>
</template>
