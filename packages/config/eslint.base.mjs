import js from '@eslint/js';
import tseslint from 'typescript-eslint';

/**
 * Règle d'isolation front / back (architecture-technique.md §4.2, C-02).
 * Interdit à apps/web d'importer @pm/api, apps/api ou @prisma/client.
 */
export const webRestrictionRules = {
  'no-restricted-imports': [
    'error',
    {
      paths: [
        {
          name: '@pm/api',
          message:
            'apps/web ne doit jamais importer @pm/api (séparation §4.2).',
        },
        {
          name: '@prisma/client',
          message:
            'apps/web ne doit jamais importer @prisma/client (séparation §4.2).',
        },
      ],
      patterns: [
        {
          group: [
            'apps/api',
            'apps/api/*',
            '**/apps/api',
            '**/apps/api/*',
            '**/apps/api/**',
            '@pm/api/*',
            '@prisma/*',
          ],
          message:
            'apps/web ne doit jamais importer le service métier ni Prisma (séparation §4.2).',
        },
      ],
    },
  ],
};

export function createBaseEslintConfig(extraConfigs = []) {
  return tseslint.config(
    {
      ignores: ['dist/**', 'node_modules/**', '.next/**', 'coverage/**'],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
      rules: {
        '@typescript-eslint/no-unused-vars': [
          'error',
          {
            argsIgnorePattern: '^_',
            varsIgnorePattern: '^_',
            caughtErrorsIgnorePattern: '^_',
          },
        ],
        '@typescript-eslint/consistent-type-imports': [
          'warn',
          { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
        ],
      },
    },
    {
      files: ['apps/web/**/*.{ts,tsx,js,jsx}'],
      rules: webRestrictionRules,
    },
    ...extraConfigs,
  );
}

export function createWebEslintConfig(extraConfigs = []) {
  return createBaseEslintConfig([
    {
      rules: webRestrictionRules,
    },
    ...extraConfigs,
  ]);
}

export default createBaseEslintConfig();
