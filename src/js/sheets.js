/**
 * Sheets shared by screens (mounted once in App.vue). Each sheet component registers its
 * open() here when mounted; screens call the functions below.
 */
export const sheets = { account: null, picker: null, product: null, place: null };

export const openAccount = () => sheets.account();

/**
 * options: { title, onProduct(product), dishes?: [...], onDish?(dish) }
 */
export const openPicker = (options) => sheets.picker(options);

/**
 * Open the product card (product = null — new product). Resolves with the saved product,
 * { deleted: true }, or null on cancel.
 */
export const openProductDialog = (product = null, prefill = {}) => sheets.product(product, prefill);

/**
 * Where to put a dish: a day (a date; a choice when several days share it) and a meal of it.
 * options: { title, date, current?: { dayId, meal } — the meal the dish is in (not offered; the next one is
 * the default), save?: true — also offer "Save to Dishes", note? — a line under the choices }. Resolves with { dayId, date, meal, save }
 * (dayId null — a new day, meal null — a new meal), or null on cancel.
 */
export const openPlace = (options) => sheets.place(options);
