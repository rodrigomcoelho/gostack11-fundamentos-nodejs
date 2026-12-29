const js = require('@eslint/js');
const { defineConfig, globalIgnores } = require('eslint/config');
const prettier = require('eslint-plugin-prettier/recommended');
const tseslint = require('typescript-eslint');

module.exports = defineConfig(
  globalIgnores(['**/*.js', 'dist/', 'coverage/']),
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
  {
    rules: {
      'no-console': 'warn',
    },
  },
);
