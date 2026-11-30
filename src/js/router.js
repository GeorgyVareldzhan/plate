/**
 * Screens and navigation. Hash history (#/day/…): the app lives in a subfolder on GitHub Pages
 * with no server rewrites, and a reload (the auto-update) reopens the same screen.
 * Drilling down (a day, a dish) pushes a history entry; tabs replace the current one.
 */
import { nextTick, shallowRef } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import { db } from './db.js';
import { friendReady, friendDay } from './friends.js';
import AuthView from '../views/AuthView.vue';
import DaysView from '../views/DaysView.vue';
import DayView from '../views/DayView.vue';
import DishesView from '../views/DishesView.vue';
import DishView from '../views/DishView.vue';
import ProductsView from '../views/ProductsView.vue';
import { ROUTE } from './constants.js';

/**
 * Set once at startup: whether a user is signed in
 */
export const session = { signedIn: false };

/**
 * Name of the screen shown before the current one (null at startup)
 */
export const previousRoute = shallowRef(null);

// Screens that are not tabs highlight their parent tab
export const TAB_OF = { [ROUTE.DAY]: ROUTE.DAYS, [ROUTE.DISH]: ROUTE.DISHES };

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/auth', name: ROUTE.AUTH, component: AuthView },
    { path: '/', name: ROUTE.DAYS, component: DaysView },
    // ?user=uid — a friend's days, read-only
    {
      path: '/day/:id',
      name: ROUTE.DAY,
      component: DayView,
      props: (route) => ({ id: route.params.id, user: route.query.user ?? null }),
      beforeEnter: async (to) => {
        const { user } = to.query;
        if (user) {
          await friendReady(user);
        }
        const found = user ? friendDay(user, to.params.id) : db.get('days', to.params.id);
        return found ? true : { name: ROUTE.DAYS, query: to.query, replace: true };
      },
    },
    { path: '/dishes', name: ROUTE.DISHES, component: DishesView },
    {
      path: '/dish/:id',
      name: ROUTE.DISH,
      component: DishView,
      props: true,
      beforeEnter: (to) => (db.get('dishes', to.params.id) ? true : { name: ROUTE.DISHES, replace: true }),
    },
    { path: '/products', name: ROUTE.PRODUCTS, component: ProductsView },
    { path: '/:rest(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  if (!session.signedIn && to.name !== ROUTE.AUTH) {
    return { name: ROUTE.AUTH, replace: true };
  }
  if (session.signedIn && to.name === ROUTE.AUTH) {
    return { name: ROUTE.DAYS, replace: true };
  }
  return true;
});

router.afterEach((to, from) => {
  previousRoute.value = from.name ?? null;
  document.body.dataset.view = to.name;
});

/**
 * The days list a day belongs to: the user's own or a friend's
 */
export const daysOf = (route) => ({ name: ROUTE.DAYS, query: route.query.user ? { user: route.query.user } : {} });

/**
 * Back from a pushed screen to its parent (a route name or location): through the history when
 * the parent is the entry before, otherwise by replacing the current one (e.g. a day reopened
 * after a reload). Resolves once the parent is on screen.
 */
export async function goBack(parent) {
  const location = typeof parent === 'string' ? { name: parent } : parent;
  const target = router.resolve(location).fullPath;
  if (router.options.history.state.back !== target) {
    await router.replace(location);
    return nextTick();
  }
  const done = new Promise((resolve) => {
    const off = router.afterEach(() => {
      off();
      resolve();
    });
    setTimeout(() => {
      off();
      resolve();
    }, 1000); // navigation cancelled: don't hang the caller
  });
  router.back();
  await done;
  return nextTick();
}

/**
 * Switch tabs
 */
export const goTab = (name) => router.replace({ name });
