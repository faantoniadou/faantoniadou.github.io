import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import json from '@eslint/json';
import css from '@eslint/css';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintPluginAstro from 'eslint-plugin-astro'

export default defineConfig(
  globalIgnores([
    '.astro/*',
    '../.gitignore'
  ]),
  [
    { files: ['**/*.{js,mjs,cjs,ts,mts,cts}'], plugins: { js }, extends: ['js/recommended'], languageOptions: { globals: globals.browser } },
    tseslint.configs.recommended,
    { files: ['**/*.json'], plugins: { json }, language: 'json/json', extends: ['json/recommended'] },
    { files: ['**/*.jsonc'], plugins: { json }, language: 'json/jsonc', extends: ['json/recommended'] },
    { files: ['**/*.css'], plugins: { css }, language: 'css/css', extends: ['css/recommended'], rules: {'css/no-invalid-at-rules': 'off'}},
    { files: ['**/*.{js,mjs,cjs,ts,mts,cts}'], rules: { 'quotes': ['error', 'single'] } },
    ...eslintPluginAstro.configs.recommended,
    { files: ['**/*.astro'], rules: { 'quotes': ['error', 'single'] } },
  ]
);


// globalIgnores: ['.astro/content.d.ts']


