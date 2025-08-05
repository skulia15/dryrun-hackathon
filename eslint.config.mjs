import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'
import prettierPlugin from 'eslint-plugin-prettier'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

// Extend Next.js ESLint configuration
const baseConfig = [
  ...compat.extends(
    'next/core-web-vitals',
    'next/typescript',
    'prettier', // Add Prettier to avoid conflicts between ESLint and Prettier
  ),
]

// Custom configuration to differentiate between errors and warnings
const eslintConfig = [
  ...baseConfig,
  {
    // Base rules for all files
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      // Error rules - catch likely bugs and serious issues
      // 'no-console': 'error',
      'no-debugger': 'error',
      // 'no-undef': 'error',
      'no-const-assign': 'error',
      'no-dupe-args': 'error',
      'no-dupe-keys': 'error',
      'no-duplicate-case': 'error',
      'no-empty': 'error',
      'no-ex-assign': 'error',
      'no-extra-boolean-cast': 'error',
      'no-func-assign': 'error',
      'no-invalid-regexp': 'error',
      'no-obj-calls': 'error',
      'no-unreachable': 'error',
      'use-isnan': 'error',
      'valid-typeof': 'error',

      // Warning rules - encourage best practices but don't block development
      // 'prefer-const': 'warn',
      // 'prefer-arrow-callback': 'warn',
      // 'no-var': 'warn',
      // eqeqeq: 'warn',
      // 'array-callback-return': 'warn',
      // 'block-scoped-var': 'warn',
      // camelcase: 'warn',
      // curly: 'warn',
      // 'dot-notation': 'warn',
      // 'no-alert': 'warn',
      // 'no-else-return': 'warn',
      // 'no-empty-function': 'warn',
      // 'no-eval': 'warn',
      // 'no-implied-eval': 'warn',
      // 'no-lone-blocks': 'warn',
      // 'no-multi-spaces': 'warn',
      // 'no-multi-str': 'warn',
      // 'no-param-reassign': 'warn',
      // 'no-return-assign': 'warn',
      // 'no-script-url': 'warn',
      // 'no-self-compare': 'warn',
      // 'no-useless-concat': 'warn',
      // 'no-useless-return': 'warn',
      // 'require-await': 'warn',
      // yoda: 'warn',

      // // Prettier integration
      // 'prettier/prettier': 'warn',
    },
  },
  // TypeScript specific rules with type information
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parserOptions: {
        project: ['tsconfig.json', 'apps/*/tsconfig(.*)?.json', 'libs/*/tsconfig(.*)?.json'],
      },
    },
    rules: {
      // Type-aware rules (these require parserOptions.project)
      // '@typescript-eslint/await-thenable': 'error',
      // '@typescript-eslint/no-floating-promises': 'error',
      // '@typescript-eslint/no-misused-promises': 'error',
      // '@typescript-eslint/no-unnecessary-type-assertion': 'error',
      // '@typescript-eslint/no-unsafe-argument': 'error',
      // '@typescript-eslint/no-unsafe-assignment': 'error',
      // '@typescript-eslint/no-unsafe-call': 'error',
      // '@typescript-eslint/no-unsafe-member-access': 'error',
      // '@typescript-eslint/no-unsafe-return': 'error',
      // '@typescript-eslint/unbound-method': 'error',
      // // Replace standard rules with TypeScript-aware versions
      // 'no-unused-vars': 'off',
      // '@typescript-eslint/no-unused-vars': 'error',
      // TypeScript best practices as warnings
      // '@typescript-eslint/consistent-type-assertions': 'warn',
      // '@typescript-eslint/consistent-type-definitions': 'warn',
      // '@typescript-eslint/no-unnecessary-condition': 'warn',
      // '@typescript-eslint/prefer-as-const': 'warn',
      // '@typescript-eslint/prefer-for-of': 'warn',
      // '@typescript-eslint/prefer-nullish-coalescing': 'warn',
      // '@typescript-eslint/prefer-optional-chain': 'warn',
    },
  },
]

export default eslintConfig
