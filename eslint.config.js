import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'coverage', 'node_modules'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  // Enforce strict layer boundaries (see docs/architecture.md)
  {
    files: ['src/data/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/sim/**', '**/sim', '**/render/**', '**/render', '**/ui/**', '**/ui', 'pixi.js', 'react', 'react-dom'],
              message: 'src/data/ must stay pure and cannot import from sim, render, ui, pixi.js, or react.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/sim/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/render/**', '**/render', '**/ui/**', '**/ui', 'pixi.js', 'react', 'react-dom'],
              message: 'src/sim/ must remain headless and cannot import from render, ui, pixi.js, or react.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/render/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/ui/**', '**/ui', 'react', 'react-dom'],
              message: 'src/render/ cannot import from ui or react.',
            },
          ],
        },
      ],
    },
  },
);
