<script setup>
/**
 * Product picker (with saved dishes when adding into a dish): "Dishes" and "Frequent" on top, then products
 * by section; when searching — one ranked list. With onEmpty it picks a dish only: "Build from products"
 * (onEmpty) on top, then the saved dishes.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue';
import { t } from '../js/i18n.js';
import { productCategory } from '../js/icons.js';
import { search } from '../js/search.js';
import {
  CAN_ADD_PRODUCTS, searchProducts, resultChips, sectionChips, groupProducts, searchNote,
} from '../js/products.js';
import { scrollToSection, initScrollSpy } from '../js/searchbar.js';
import { products, usage } from '../js/store.js';
import { sheets, openProductDialog } from '../js/sheets.js';
import SearchBar from './SearchBar.vue';
import ProductRow from './ProductRow.vue';
import DishRowBody from './DishRowBody.vue';
import AddRow from './AddRow.vue';
import { CHIP_ALL } from '../js/constants.js';
import { useProgressiveLimit, limitGroups } from '../js/progressive.js';
import { useDebounced } from '../js/debounced.js';

const FREQUENT_LIMIT = 10;
const DISHES = 'dishes';
const FREQUENT = 'frequent';

const dialog = ref(null);
const list = ref(null);
const bar = ref(null);

const options = shallowRef(null); // { title, onProduct?, dishes?, onDish?, onEmpty? }
const query = ref('');
const typed = computed(() => query.value.trim());
// Searched after a pause in typing; "create" takes the name as typed
const q = useDebounced(() => typed.value);
const activeChip = ref(CHIP_ALL); // section filter while searching
const spyActive = ref(null); // section at the top while not searching
watch(query, () => {
  activeChip.value = CHIP_ALL;
});

const dishes = computed(() => options.value?.dishes ?? []);
/**
 * Picking a dish for a meal, not a product
 */
const dishMode = computed(() => Boolean(options.value?.onEmpty));

/**
 * Most frequently added products, most used first; ties go to the one used more recently
 */
const frequent = computed(() => {
  const byId = new Map(products.value.map((p) => [p.id, p]));
  return [...usage.value.entries()]
    .filter(([id]) => byId.has(id))
    .sort(([, a], [, b]) => b.count - a.count || b.lastUsed - a.lastUsed)
    .slice(0, FREQUENT_LIMIT)
    .map(([id]) => byId.get(id));
});

const groups = computed(() => groupProducts(products.value, [{ id: FREQUENT, title: t('picker.frequent'), items: frequent.value }]));
// ~900 rows: drawn in parts from the first opening, then they stay
const limit = useProgressiveLimit(() => products.value.length + frequent.value.length, () => Boolean(options.value));
const shownGroups = computed(() => limitGroups(groups.value, limit.value));

// Search
const foundDishes = computed(() => (q.value ? search(dishes.value, q.value) : []));
const results = computed(() => (q.value ? searchProducts(products.value, q.value, usage.value) : []));
const showDishes = computed(() => foundDishes.value.length > 0 && (activeChip.value === CHIP_ALL || activeChip.value === DISHES));
const shown = computed(() => (activeChip.value === CHIP_ALL ? results.value
  : results.value.filter(({ item }) => productCategory(item) === activeChip.value)));

const chips = computed(() => {
  if (dishMode.value) {
    return [];
  }
  if (!q.value) {
    return sectionChips(products.value, [
      ...(dishes.value.length ? [{ id: DISHES, label: t('picker.dishes') }] : []),
      ...(frequent.value.length ? [{ id: FREQUENT, label: t('picker.frequent') }] : []),
    ]);
  }
  if (!results.value.length && !foundDishes.value.length) {
    return [];
  }
  const extra = foundDishes.value.length ? [{ id: DISHES, label: t('picker.dishes'), count: foundDishes.value.length }] : [];
  return resultChips(results.value, extra);
});
// A filter that has no matches any more falls back to "All"
watch(chips, (list) => {
  if (q.value && !list.some((c) => c.id === activeChip.value)) {
    activeChip.value = CHIP_ALL;
  }
});

function pickChip(id) {
  if (q.value) {
    activeChip.value = id;
    return;
  }
  spy.follow(id);
  scrollToSection(list.value, bar.value.root, id, dialog.value);
}

let spy = null;
onMounted(() => {
  spy = initScrollSpy({
    list: () => list.value,
    searchBar: () => bar.value.root,
    chips: () => bar.value.chipsEl,
    scrollRoot: dialog.value,
    enabled: () => !q.value,
    onActive: (id) => {
      spyActive.value = id;
    },
  });
  sheets.picker = async (opts) => {
    options.value = opts;
    query.value = '';
    activeChip.value = CHIP_ALL;
    await nextTick();
    dialog.value.showModal();
    dialog.value.scrollTop = 0;
    spy.refresh();
  };
});
onBeforeUnmount(() => spy.stop());

function pickProduct(product) {
  if (dialog.value.open) {
    dialog.value.close();
  }
  options.value.onProduct(product);
}

function pickDish(dish) {
  if (dialog.value.open) {
    dialog.value.close();
  }
  options.value.onDish(dish);
}

function pickEmpty() {
  if (dialog.value.open) {
    dialog.value.close();
  }
  options.value.onEmpty();
}

async function createProduct(name) {
  const product = await openProductDialog(null, { name });
  if (product?.id) {
    pickProduct(product);
  }
}
</script>

<template>
  <dialog id="picker" ref="dialog" autofocus tabindex="-1" class="sheet sheet--tall">
    <div class="sheet__head">
      <button type="button" class="link" @click="dialog.close()">{{ t('action.cancel') }}</button>
      <strong>{{ options?.title ?? t('meal.addProduct') }}</strong>
      <button v-if="CAN_ADD_PRODUCTS && !dishMode" type="button" class="link" @click="createProduct(typed)">{{ t('action.new') }}</button>
      <span v-else />
    </div>
    <div class="sheet__body">
      <SearchBar
        id="picker-searchbar"
        ref="bar"
        v-model="query"
        :placeholder="dishMode ? t('picker.searchDish') : t('picker.search')"
        :chips="chips"
        :active="q ? activeChip : spyActive"
        :scroll-area="() => dialog"
        @pick="pickChip"
      />
      <div id="picker-list" ref="list">
        <template v-if="options && dishMode">
          <ul v-if="!q" class="group group--icons">
            <AddRow :label="t('picker.buildDish')" @add="pickEmpty" />
          </ul>
          <template v-if="q ? foundDishes.length : dishes.length">
            <p class="group-title">{{ t('picker.dishes') }}</p>
            <ul class="group group--icons">
              <li v-for="{ item, ranges } in (q ? foundDishes : dishes.map((d) => ({ item: d, ranges: null })))" :key="item.id">
                <button type="button" class="row" @click="pickDish(item)"><DishRowBody :dish="item" :ranges="ranges" /></button>
              </li>
            </ul>
          </template>
          <p v-else-if="q" class="empty-note">{{ t('products.notFound', { query: q }) }}</p>
        </template>
        <template v-else-if="options && !q">
          <template v-if="dishes.length">
            <p class="group-title" :data-section="DISHES">{{ t('picker.dishes') }}</p>
            <ul class="group group--icons">
              <li v-for="dish in dishes" :key="dish.id">
                <button type="button" class="row" @click="pickDish(dish)"><DishRowBody :dish="dish" /></button>
              </li>
            </ul>
          </template>
          <!-- Products in their own block: the first section title there gets the small top margin -->
          <div>
            <template v-for="group in shownGroups" :key="group.id">
              <p class="group-title" :data-section="group.id">{{ group.title }}</p>
              <ul class="group group--icons">
                <ProductRow
                  v-for="p in group.items"
                  :key="p.id"
                  :product="p"
                  :section="group.id"
                  :note="group.id === FREQUENT ? t('picker.timesUsed', { count: usage.get(p.id)?.count }) : null"
                  @pick="pickProduct"
                />
              </ul>
            </template>
          </div>
        </template>
        <template v-else-if="options">
          <template v-if="showDishes">
            <p class="group-title" :data-section="DISHES">{{ t('picker.dishes') }}</p>
            <ul class="group group--icons">
              <li v-for="{ item, ranges } in foundDishes" :key="item.id">
                <button type="button" class="row" @click="pickDish(item)"><DishRowBody :dish="item" :ranges="ranges" /></button>
              </li>
            </ul>
          </template>
          <template v-if="activeChip !== DISHES && shown.length">
            <p v-if="showDishes" class="group-title">{{ t('products.title') }}</p>
            <ul class="group group--icons">
              <ProductRow
                v-for="{ item, ranges } in shown"
                :key="item.id"
                :product="item"
                :section="productCategory(item)"
                :note="searchNote(item, usage)"
                :ranges="ranges"
                @pick="pickProduct"
              />
            </ul>
          </template>
          <p v-if="!results.length && !foundDishes.length" class="empty-note">{{ t('products.notFound', { query: q }) }}</p>
          <ul v-if="CAN_ADD_PRODUCTS" class="group group--icons group--create">
            <AddRow :label="t('search.create', { query: typed })" @add="createProduct(typed)" />
          </ul>
        </template>
      </div>
    </div>
  </dialog>
</template>
