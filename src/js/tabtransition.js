/**
 * Switching tabs: the new screen slides in a little from the side of its tab (Days → Dishes →
 * Products) and fades in. The header (logo, account, "+") is the same on every tab and stays put.
 */
import { nextTick } from 'vue';
import { ROUTE } from './constants.js';
import { reducedMotion } from './ui.js';

/**
 * Tabs in the order of the tab bar
 */
const TAB_ORDER = [ROUTE.DAYS, ROUTE.DISHES, ROUTE.PRODUCTS];

const SHIFT_PX = 24;
const DURATION_MS = 240;
const EASE = 'cubic-bezier(.2, .8, .2, 1)';

/**
 * Animate tab switches of the router
 */
export function initTabTransition(router) {
  router.afterEach(async (to, from) => {
    const fromIndex = TAB_ORDER.indexOf(from.name);
    const toIndex = TAB_ORDER.indexOf(to.name);
    if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex || reducedMotion()) {
      return;
    }
    await nextTick();
    const view = document.querySelector('main.app > .view');
    if (!view) {
      return;
    }
    const shift = toIndex > fromIndex ? SHIFT_PX : -SHIFT_PX;
    for (const el of view.children) {
      if (el.matches('.navbar')) {
        continue;
      }
      el.animate(
        [{ translate: `${shift}px 0`, opacity: 0 }, { translate: '0 0', opacity: 1 }],
        { duration: DURATION_MS, easing: EASE },
      );
    }
  });
}
