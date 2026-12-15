/**
 * Input that leads to a search or to totals is applied after a pause in typing, not on every key:
 * the field itself follows the keys at once, the work behind it runs once the user stops.
 */
import { shallowRef, watch } from 'vue';

/**
 * Pause in typing, ms, after which an input is applied
 */
export const INPUT_DELAY = 250;

/**
 * A ref that follows source() after a pause in its changes. An empty value (a cleared field) is taken at once:
 * there is nothing to compute, and the screen returns to the full list without a lag.
 */
export function useDebounced(source, ms = INPUT_DELAY) {
  const value = shallowRef(source());
  let timer = null;
  watch(source, (next) => {
    clearTimeout(timer);
    if (!next) {
      value.value = next;
      return;
    }
    timer = setTimeout(() => {
      value.value = next;
    }, ms);
  });
  return value;
}
