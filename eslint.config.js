// @ts-check
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const boundaries = require('eslint-plugin-boundaries');
const prettier = require('eslint-config-prettier');

module.exports = tseslint.config(
  {
    ignores: ['dist/**', '.angular/**', 'coverage/**', 'out-tsc/**'],
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
      prettier,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/no-extraneous-class': 'off',
    },
  },
  {
    files: ['**/*.ts'],
    plugins: {
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        { type: 'core', pattern: 'src/app/core/**/*' },
        { type: 'shared-ui', pattern: 'src/app/shared/ui/**/*' },
        { type: 'shared-music', pattern: 'src/app/shared/music/**/*' },
        { type: 'shared', pattern: 'src/app/shared/**/*' },
        { type: 'layout', pattern: 'src/app/layout/**/*' },
        { type: 'platform', pattern: 'src/app/platform/**/*' },
        { type: 'feature-circle', pattern: 'src/app/features/circle-of-fifths/**/*' },
        { type: 'feature-home', pattern: 'src/app/features/home/**/*' },
        { type: 'app', pattern: 'src/app' },
        { type: 'app', pattern: 'src' },
      ],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            {
              from: { element: { type: 'core' } },
              allow: { to: { element: { type: 'core' } } },
            },
            {
              from: { element: { type: 'shared-ui' } },
              allow: { to: { element: { type: 'shared-ui' } } },
            },
            {
              from: { element: { type: 'shared-music' } },
              allow: { to: { element: { types: ['shared-music', 'shared-ui', 'core'] } } },
            },
            {
              from: { element: { type: 'shared' } },
              allow: {
                to: { element: { types: ['shared', 'shared-ui', 'shared-music', 'core'] } },
              },
            },
            {
              from: { element: { type: 'layout' } },
              allow: { to: { element: { types: ['layout', 'shared', 'core'] } } },
            },
            {
              from: { element: { type: 'platform' } },
              allow: {
                to: {
                  element: { types: ['platform', 'feature-circle', 'shared', 'core'] },
                },
              },
            },
            {
              from: { element: { type: 'feature-circle' } },
              allow: {
                to: {
                  element: {
                    types: ['feature-circle', 'shared', 'core', 'platform'],
                  },
                },
              },
            },
            {
              from: { element: { type: 'feature-home' } },
              allow: {
                to: { element: { types: ['feature-home', 'shared', 'core', 'platform'] } },
              },
            },
            {
              from: { element: { type: 'app' } },
              allow: {
                to: {
                  element: {
                    types: [
                      'app',
                      'layout',
                      'platform',
                      'shared',
                      'core',
                      'feature-circle',
                      'feature-home',
                    ],
                  },
                },
              },
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {},
  },
);
