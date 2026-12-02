# Plate

Offline PWA for iPhone: daily food diary with calorie and macro targets. Vue 3 + vue-router (hash history),
Firestore with the offline cache, built by Vite and deployed to GitHub Pages by GitHub Actions.

## Commands

- `make install` — install dependencies (Node 20.19+ or 22.12+)
- `make dev` — dev server at http://localhost:8080 (no service worker)
- `make preview` — production build with the service worker
- `make catalog` — upload new products from `scripts/seed.js` to Firestore (the user runs it)
- `npm run lint` / `npm run lint:fix` — code style check / autofix
- `npm run build` — build into `dist/`

## Language

- Code, comments, commit messages: English. UI texts: Russian and English in `src/js/i18n/`.

## Code style

- Every `if`, `else`, `for`, `while` body is a block in braces on its own lines — no one-line ifs or loops.
  One statement per line. Enforced by ESLint (`curly`, `@stylistic/brace-style`, `@stylistic/max-statements-per-line`).
- JSDoc comments are multi-line, even for one sentence:
  ```js
  /**
   * Invites to the user: [{ id, from, name }]
   */
  ```
- No unexplained string literals in logic: values that are stored, compared or passed between modules are constants.
  - Shared ones live in `src/js/constants.js` (no imports — Node scripts use it too): `UNIT`, `NUTRIENT`,
    `NUTRIENT_KEYS`, `MACRO_KEYS`, `STATUS`, `COLLECTION`, `META_DOC`, `ROUTE`, `LANGUAGE`, `NAME_COLLATION`, `CHIP_ALL`.
  - Ones used by a single module are declared at its top (e.g. `OCR_STAGE` in `ocr.js`, `OTHER_CATEGORY` in `icons.js`).
  - Constant objects are `Object.freeze({ KEY: 'value' })`.
  - Not constants: translation keys (`t('day.title')`), CSS classes and selectors, values defined by browser/Intl/Firestore/Vue
    APIs (`'click'`, `'smooth'`, `'numeric'`, `'removed'`), and data tables (icon groups, icon rules, seed catalog).
- Indent 2 spaces, LF, UTF-8, final newline (`.editorconfig`).

## Rules

- Commit and push only when asked.
- Do not run `scripts/upload-catalog.mjs` (it writes to production Firestore) — not even to check imports; use `node --check`.
