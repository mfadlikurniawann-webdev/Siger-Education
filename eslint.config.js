import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import boundaries from 'eslint-plugin-boundaries'
import checkFile from 'eslint-plugin-check-file'
import prettier from 'eslint-config-prettier'

// Satu konfigurasi untuk seluruh monorepo, supaya aturan lapis berlaku juga lintas paket.
export default tseslint.config(
  {
    ignores: ['**/dist', '**/node_modules', '**/public', 'knowledge'],
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsx-a11y': jsxA11y,
      boundaries,
    },
    settings: {
      'import/resolver': { typescript: { project: './apps/web/tsconfig.app.json' } },
      'boundaries/elements': [
        { type: 'package', pattern: 'packages/ui/src/**' },
        { type: 'shared', pattern: 'apps/web/src/shared/**' },
        { type: 'services', pattern: 'apps/web/src/services/**' },
        { type: 'feature', pattern: 'apps/web/src/features/*/**', capture: ['feature'] },
        { type: 'app', pattern: ['apps/web/src/app/**', 'apps/web/src/routes/**'] },
      ],
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'jsx-a11y/alt-text': 'error',
      'jsx-a11y/anchor-is-valid': 'error',
      'jsx-a11y/no-static-element-interactions': 'warn',
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            // `@siger/ui` tidak tahu situs mana yang memakainya: tanpa copy, tanpa data, tanpa rute.
            { from: 'package', allow: ['package'] },
            { from: 'shared', allow: ['package', 'shared'] },
            // `services` = lapis data bersama, satu folder per entitas. Ia tidak boleh menyentuh
            // fitur mana pun: begitu ia tahu satu layar, ia berhenti bisa dipakai layar lain.
            { from: 'services', allow: ['package', 'shared', 'services'] },
            {
              from: 'feature',
              allow: ['package', 'shared', 'services', ['feature', { feature: '${from.feature}' }]],
            },
            { from: 'app', allow: ['package', 'shared', 'services', 'feature', 'app'] },
          ],
        },
      ],
    },
  },
  {
    // Seluruh isi src kebab-case, di aplikasi maupun paket.
    files: ['apps/*/src/**/*.{ts,tsx}', 'packages/*/src/**/*.{ts,tsx}'],
    plugins: { 'check-file': checkFile },
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        { '**/src/**/*.{ts,tsx}': '*([a-z0-9])*(-+([a-z0-9]))*(.@(store|d))' },
        { ignoreMiddleExtensions: false },
      ],
      'check-file/folder-naming-convention': [
        'error',
        { '**/src/**/': '+([a-z0-9])*(-+([a-z0-9]))' },
      ],
    },
  },
  {
    // Berkas rute fitur mengekspor TABEL RUTE, bukan komponen. Halaman fitur hanya boleh masuk lewat
    // `lazyPage(() => import(...))`; satu import statis menyeret seluruh fitur ke entry chunk.
    files: ['apps/web/src/features/*/routes.tsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['./pages/*', './components/*', '../*/pages/*', '@/features/*'],
              message:
                'Berkas rute: pakai `lazyPage(() => import(...))`, bukan import statis. Import statis menyeret seluruh fitur ke entry chunk.',
              allowTypeImports: true,
            },
          ],
        },
      ],
    },
  },
  {
    // Primitif bervarian mengekspor komponen bersama cva variants (buttonVariants), pola bawaan shadcn.
    files: ['packages/ui/src/ui/**/*.tsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
  {
    files: ['**/*.{js,mjs}'],
    languageOptions: { globals: globals.node },
    extends: [js.configs.recommended],
  },
  prettier,
)
