// pravidlá kontroly kódu Väzníka (tools/kod/kontrola.mjs) – len veci, ktoré sú naozaj chyba alebo mŕtvy kód
import globals from '../../vaznik-src/node_modules/globals/index.js';
export default [{files: ['**/*.js'], languageOptions: {ecmaVersion: 2024, sourceType: 'module', globals: {...globals.browser, process: 'readonly'}},
  rules: {'no-undef': 'error', 'no-import-assign': 'error', 'no-dupe-keys': 'error', 'no-redeclare': 'error', 'no-unreachable': 'warn',
    'no-unused-vars': ['warn', {args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_'}]}}];
