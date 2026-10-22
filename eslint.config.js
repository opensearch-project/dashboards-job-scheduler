/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 */

const cypressPlugin = require('eslint-plugin-cypress');
const unusedImportsPlugin = require('eslint-plugin-unused-imports');

const osdConfig = require('@elastic/eslint-config-kibana');
const { eui } = require('@elastic/eslint-config-kibana/extras');

const SPDX_LICENSE_HEADER = `
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 */
`;

module.exports = [
  // Replaces .eslintignore (ESLint 10 no longer reads it).
  { ignores: ['node_modules', 'data', 'optimize', 'build', 'target', 'cypress.config.js'] },
  ...osdConfig,
  ...eui,
  {
    // cypress and unused-imports are not registered by the shared config, so
    // register them here. unused-imports is a plugin-level devDependency.
    plugins: {
      cypress: cypressPlugin,
      'unused-imports': unusedImportsPlugin,
    },
    languageOptions: {
      globals: {
        ...cypressPlugin.configs.globals.languageOptions.globals,
      },
    },
    rules: {
      '@osd/eslint/no-restricted-paths': [
        'error',
        {
          basePath: __dirname,
          zones: [
            {
              target: ['(public|server)/**/*'],
              from: ['../../packages/**/*', 'packages/**/*'],
            },
          ],
        },
      ],
      // Cypress specific rules
      'cypress/no-assigning-return-values': 'error',
      'cypress/no-unnecessary-waiting': 'error',
      'cypress/assertion-before-screenshot': 'warn',
      'cypress/no-force': 'warn',
      'cypress/no-async-tests': 'error',
      // Unused imports and variables rules
      'no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
    },
  },
  {
    files: ['**/*.{js,ts,tsx}'],
    rules: {
      '@osd/eslint/require-license-header': ['error', { licenses: [SPDX_LICENSE_HEADER] }],
      'no-console': 0,
    },
  },
];
