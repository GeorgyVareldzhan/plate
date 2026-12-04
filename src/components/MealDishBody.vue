<script setup>
/**
 * Open cooked dish under its head row (MealDishRow.vue): its name and its products as they went in (the eaten
 * weight is in the head row). Changes the dish in place and emits change; add — "Add to the dish",
 * ungroup — back to separate products of the meal, empty — its last product was deleted, again(done) — another
 * portion of it elsewhere (done(text) reports where it went).
 * It can also be saved to the dishes list (as a recipe) and sent to a friend. A dish sent by a friend is shown,
 * not edited: only its eaten weight (in the head row) is the user's.
 */
import { computed, ref } from 'vue';
import { t } from '../js/i18n.js';
import { keyOf } from '../js/items.js';
import { saveDish } from '../js/dishes.js';
import { friends, displayName, shareDish } from '../js/friends.js';
import { actionSheet } from '../js/ui.js';
import AddRow from './AddRow.vue';
import ItemRow from './ItemRow.vue';

const props = defineProps({
  dish: { type: Object, required: true },
  byId: { type: Map, required: true },
  readonly: { type: Boolean, default: false },
  updated: { type: Set, default: () => new Set() }, // keys of products just added — highlighted
});
const emit = defineEmits(['change', 'add', 'ungroup', 'empty', 'again']);

const fixed = computed(() => props.readonly || Boolean(props.dish.sharedBy));

function setName(e) {
  props.dish.name = e.target.value;
  emit('change');
}

const saved = ref(false);
const sentTo = ref('');
const againAt = ref('');

/**
 * Save the dish to the dishes list as a recipe
 */
function saveToDishes() {
  saved.value = saveDish(props.dish.name.trim() || t('mealDish.untitled'), props.dish.items);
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
    <ul v-if="!fixed" class="dish-body__fields">
      <li class="form-row">
        <input class="form-row__full dish-body__name" type="text" :value="dish.name" :placeholder="t('mealDish.name')" enterkeyhint="done" @input="setName" @keydown.enter="$event.target.blur()">
      </li>
    </ul>
    <ul class="dish-body__items group--icons">
      <ItemRow
        v-for="(item, i) in dish.items"
        :key="keyOf(item)"
        :item="item"
        :product="byId.get(item.productId)"
        :readonly="fixed"
        :highlight="updated.has(keyOf(item))"
        @change="emit('change')"
        @delete="removeItem(i)"
      />
      <AddRow v-if="!fixed" :label="t('mealDish.addProduct')" @add="emit('add')" />
    </ul>
    <template v-if="!readonly">
      <p v-if="!fixed" class="dish-body__note">{{ t('mealDish.note') }}</p>
      <div v-if="dish.items.length" class="dish-body__actions">
        <button type="button" class="link" @click="emit('again', (text) => { againAt = text; })">{{ againAt || t('mealDish.again') }}</button>
        <button type="button" class="link" :disabled="saved" @click="saveToDishes">{{ saved ? t('mealDish.saved') : t('mealDish.save') }}</button>
        <template v-if="!fixed">
          <button v-if="friends.length" type="button" class="link" @click="share">{{ sentTo ? t('mealDish.sent', { name: sentTo }) : t('mealDish.share') }}</button>
          <button type="button" class="link" @click="emit('ungroup')">{{ t('mealDish.ungroup') }}</button>
        </template>
      </div>
    </template>
  </li>
</template>
