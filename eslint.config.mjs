// @ts-check
import { defineConfig } from 'eslint/config';
import upfluence from '@upfluence/w-conf/eslint';

export default defineConfig(...upfluence, {
  name: 'upfluence/dev-config-files',
  files: ['eslint.config.mjs', 'prettier.config.mjs'],
  rules: {
    // Dev-only configuration files import devDependencies
    'n/no-unpublished-import': 'off'
  }
});
