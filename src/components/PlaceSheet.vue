<script setup>
/**
 * Where to put a dish (another portion, a dish sent by a friend): the date, the day when several share
 * that date, the meal — an existing one or a new one — and optionally "Save to Dishes". See openPlace().
 */
import { computed, onMounted, ref, shallowRef } from 'vue';
import { db, revision } from '../js/db.js';
import { sumNutrition } from '../js/calc.js';
import { fmt0 } from '../js/dom.js';
import { t } from '../js/i18n.js';
import { todayIso } from '../js/dates.js';
import { MAX_MEALS } from '../js/items.js';
import { productsById } from '../js/store.js';
import { sheets } from '../js/sheets.js';
import AppIcon from './AppIcon.vue';
import { COLLECTION } from '../js/constants.js';

const NEW = 'new';

const dialog = ref(null);
const options = shallowRef(null);
const date = ref('');
const dayId = ref(null); // the chosen day of that date, null — a new one
const meal = ref(NEW); // index of the chosen meal, or NEW
const save = ref(false);
let resolve = () => {};

const kcal = (items) => fmt0.format(sumNutrition(items, productsById.value).kcal);

/**
 * Days on the chosen date, the earliest made first
 */
const sameDate = computed(() => {
  void revision.value;
  return db.all(COLLECTION.DAYS).filter((d) => d.date === date.value).sort((a, b) => a.createdAt - b.createdAt);
});
const day = computed(() => sameDate.value.find((d) => d.id === dayId.value) ?? null);
const isCurrent = computed(() => options.value?.current?.dayId === dayId.value && dayId.value !== null);

/**
 * Meals of the chosen day to offer: all but the one the dish is in
 */
const meals = computed(() => (day.value?.meals ?? [])
  .map((m, index) => ({ index, items: m.items }))
  .filter((m) => !(isCurrent.value && m.index === options.value.current.meal)));
const canAddMeal = computed(() => (day.value?.meals.length ?? 0) < MAX_MEALS);

/**
 * Default meal: the next one after the dish's own in its day, an empty last meal, or a new one
 */
function defaultMeal() {
  const list = day.value?.meals ?? [];
  if (isCurrent.value) {
    const next = options.value.current.meal + 1;
    return list[next] ? next : NEW;
  }
  return list.length && !list.at(-1).items.length ? list.length - 1 : NEW;
}

/**
 * A day chosen: its default meal (a full day without room for a new meal gets its last one)
 */
function chooseDay(id) {
  dayId.value = id;
  meal.value = defaultMeal();
  if (meal.value === NEW && !canAddMeal.value && day.value) {
    meal.value = day.value.meals.length - 1;
  }
}

/**
 * A date chosen: the dish's own day if it is on that date, else the last made one, else a new day
 */
function chooseDate() {
  const current = options.value?.current?.dayId;
  chooseDay(sameDate.value.some((d) => d.id === current) ? current : (sameDate.value.at(-1)?.id ?? null));
}

onMounted(() => {
  sheets.place = (opts) => new Promise((done) => {
    resolve = done;
    options.value = opts;
    save.value = false;
    date.value = opts.date ?? todayIso();
    chooseDate();
    dialog.value.showModal();
  });
});

function confirm() {
  resolve({ dayId: dayId.value, date: date.value || todayIso(), meal: meal.value === NEW ? null : meal.value, save: save.value });
  resolve = () => {};
  dialog.value.close();
}

function onClose() {
  resolve(null);
  resolve = () => {};
}
</script>

<template>
  <dialog id="place-dialog" ref="dialog" autofocus tabindex="-1" class="sheet" @close="onClose">
    <form v-if="options" novalidate @submit.prevent="confirm">
      <div class="sheet__head">
        <button type="button" class="link" @click="dialog.close()">{{ t('action.cancel') }}</button>
        <strong>{{ options.title }}</strong>
        <button type="submit" class="link link--bold">{{ t('dishShare.add') }}</button>
      </div>
      <div class="sheet__body">
        <ul class="group group--form">
          <li class="form-row">
            <label class="form-row__label" for="place-date">{{ t('place.date') }}</label>
            <input id="place-date" v-model="date" type="date" class="form-row__date" @change="chooseDate">
          </li>
        </ul>

        <template v-if="sameDate.length > 1">
          <p class="group-title">{{ t('place.day') }}</p>
          <ul class="group place-list">
            <li v-for="(d, i) in sameDate" :key="d.id">
              <button type="button" class="row" :aria-pressed="String(dayId === d.id)" @click="chooseDay(d.id)">
                <span class="row__body">
                  <span class="row__title">{{ t('place.dayN', { n: i + 1 }) }}</span>
                  <span class="row__sub">{{ `${t('days.meals', { count: d.meals.filter((m) => m.items.length).length })} · ${kcal(d.meals.flatMap((m) => m.items))} ${t('unit.kcal')}` }}</span>
                </span>
                <AppIcon v-if="dayId === d.id" name="check" :size="20" class="place-list__check" />
              </button>
            </li>
          </ul>
        </template>
        <p v-else-if="!sameDate.length" class="footnote">{{ t('place.newDay') }}</p>

        <p class="group-title">{{ t('place.meal') }}</p>
        <ul class="group place-list">
          <li v-for="m in meals" :key="m.index">
            <button type="button" class="row" :aria-pressed="String(meal === m.index)" @click="meal = m.index">
              <span class="row__body">
                <span class="row__title">{{ t('meal.title', { n: m.index + 1 }) }}</span>
                <span class="row__sub">{{ m.items.length ? `${kcal(m.items)} ${t('unit.kcal')}` : t('days.empty') }}</span>
              </span>
              <AppIcon v-if="meal === m.index" name="check" :size="20" class="place-list__check" />
            </button>
          </li>
          <li v-if="canAddMeal">
            <button type="button" class="row" :aria-pressed="String(meal === NEW)" @click="meal = NEW">
              <span class="row__body">
                <span class="row__title">{{ t('place.newMeal', { n: (day?.meals.length ?? 0) + 1 }) }}</span>
              </span>
              <AppIcon v-if="meal === NEW" name="check" :size="20" class="place-list__check" />
            </button>
          </li>
        </ul>

        <p v-if="options.note" class="footnote">{{ options.note }}</p>
        <ul v-if="options.save" class="group group--form group--spaced">
          <li class="form-row">
            <label class="form-row__label" for="place-save">{{ t('mealDish.save') }}</label>
            <input id="place-save" v-model="save" type="checkbox" class="switch">
          </li>
        </ul>
      </div>
    </form>
  </dialog>
</template>
