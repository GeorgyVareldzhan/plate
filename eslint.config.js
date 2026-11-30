/**
 * Lint: code style rules of the project (see CLAUDE.md). Run `npm run lint`, fix with `npm run lint:fix`.
 */
import stylistic from '@stylistic/eslint-plugin';
import vue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
  {
    ignores: ['dist/', 'node_modules/', 'public/vendor/'],
  },
  // Parse .vue files (no Vue template style rules)
  ...vue.configs['flat/base'],
  {
    files: ['**/*.{js,mjs,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { '@stylistic': stylistic },
    rules: {
      // Every if / else / for / while body is a block in braces...
      curly: ['error', 'all'],
      // ...on its own lines
      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: false }],
      '@stylistic/max-statements-per-line': ['error', { max: 1 }],
      '@stylistic/indent': ['error', 2, { SwitchCase: 1 }],
      '@stylistic/no-trailing-spaces': 'error',
    },
  },
];
