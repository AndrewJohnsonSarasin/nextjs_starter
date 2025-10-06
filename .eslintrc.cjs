/* eslint configuration enforcing unified Next.js TypeScript rules */
// Note: adjust parserOptions.project if using project references.

module.exports = {
  root: true,
  env: {
    browser: true,
    es2024: true,
    node: true,
  },
  extends: [
    'next/core-web-vitals',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:jsx-a11y/recommended',
    'plugin:testing-library/react',
    'plugin:jest-dom/recommended',
    'prettier'
  ],
  plugins: [
    '@typescript-eslint',
    'jsx-a11y',
    'testing-library',
    'jest-dom'
  ],
  settings: {
    react: { version: 'detect' },
  },
  ignorePatterns: [
    'node_modules/',
    '.next/',
    'dist/',
    'coverage/',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    // TypeScript strictness
    '@typescript-eslint/explicit-module-boundary-types': 'warn',
    '@typescript-eslint/no-explicit-any': ['warn', { ignoreRestArgs: false }],
    '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports', disallowTypeAnnotations: false }],

    // Disallow JS/JSX source files (project is TS only)
    'no-restricted-syntax': [
      'error',
      {
        selector: "Program:has(> :matches(ImportDeclaration,ExportNamedDeclaration,ExportAllDeclaration))",
        message: 'General guard',
      }
    ],
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['*.js', '*.jsx'],
            message: 'Use TypeScript files only (.ts/.tsx).',
          }
        ]
      }
    ],

    // React & hooks
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',

    // Accessibility adjustments
    'jsx-a11y/anchor-is-valid': 'off', // Next.js <Link> handles this

    // Testing best practices
    'testing-library/no-node-access': 'warn',
    'testing-library/no-container': 'warn',

    // Style / maintainability
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'eqeqeq': ['error', 'always'],
    'curly': ['error', 'all'],
  },
  overrides: [
    {
      files: ['**/*.test.ts', '**/*.test.tsx', '**/__tests__/**'],
      env: { jest: false }, // Using Vitest; jest globals provided via environment shim if needed
      rules: {
        '@typescript-eslint/no-explicit-any': 'off',
      }
    }
  ]
};
