/**
 * Long lists drawn in parts: the first rows at once, the rest a part per frame. The screen appears without
 * waiting for hundreds of rows (the product list has ~900), and the rest is drawn while the top is being looked at.
 */
import { shallowRef, watch } from 'vue';

const FIRST_ROWS = 40;
const ROWS_PER_FRAME = 80;

/**
 * How many rows to draw: grows from FIRST_ROWS to Infinity, a part per frame, once active() first becomes true.
 * After the whole list has been drawn it stays Infinity: rows already on screen are never taken away.
 * total() — the number of rows now.
 */
export function useProgressiveLimit(total, active = () => true) {
  const limit = shallowRef(FIRST_ROWS);
  const grow = () => {
    if (limit.value + ROWS_PER_FRAME >= total()) {
      limit.value = Infinity;
      return;
    }
    limit.value += ROWS_PER_FRAME;
    requestAnimationFrame(grow);
  };
  const stop = watch(active, (on) => {
    if (on) {
      // The first part is painted first, then the next ones follow
      requestAnimationFrame(grow);
      queueMicrotask(() => stop());
    }
  }, { immediate: true });
  return limit;
}

/**
 * Groups of a sectioned list with at most limit items in all, in order. Section titles stay, so jumping
 * to a section works while its rows are still on the way. Unchanged groups are returned as they are.
 */
export function limitGroups(groups, limit) {
  if (limit === Infinity) {
    return groups;
  }
  let left = limit;
  return groups.map((group) => {
    const items = left >= group.items.length ? group.items : group.items.slice(0, Math.max(0, left));
    left -= group.items.length;
    return items === group.items ? group : { ...group, items };
  });
}
