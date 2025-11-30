import pluginNext from '@next/eslint-plugin-next'
import eslintConfigPrettier from 'eslint-config-prettier'
// import pluginReact from 'eslint-plugin-react'
import pluginReactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// const compat = new FlatCompat({
//   baseDirectory: __dirname, // ベースディレクトリ
// });

const eslintConfig = [
  // Next.js と TypeScript の共通設定を継承
  // ...compat.extends("next/core-web-vitals", "next/typescript"),
  eslintConfigPrettier,
  ...tseslint.configs.recommended,
  // {
  //   ...pluginReact.configs.flat.recommended,
  //   languageOptions: {
  //     ...pluginReact.configs.flat.recommended.languageOptions,
  //     globals: {
  //       ...globals.serviceworker,
  //     },
  //   },
  // },
  {
    plugins: {
      '@next/next': pluginNext,
    },
    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs['core-web-vitals'].rules,
    },
  },
  {
    plugins: {
      'react-hooks': pluginReactHooks,
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...pluginReactHooks.configs.recommended.rules,
      // React scope no longer necessary with new JSX transform.
      'react/react-in-jsx-scope': 'off',
    },
  },
  // グローバルルール
  {
    files: ['**/*.{js,jsx,ts,tsx}'], // すべてのファイルに適用
    rules: {
      // "require-jsdoc": "off",
      // "valid-jsdoc": "off",
      // "new-cap": "off",
      // semi: ["error", "never"],
      // quotes: ["error", "double"],
      // "no-shadow": ["error"],
      // "space-before-function-paren": ["error", "never"],
      // "object-curly-spacing": ["error", "always"],
      // "comma-dangle": ["error", "never"],
      // "max-len": "off",
      'next/no-img-element': 'off',
      'no-html-link-for-pages': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          varsIgnorePattern: '^_',
          argsIgnorePattern: '^_',
        },
      ],
    },
  },

  // cms-app/src/utils 配下のファイルに適用
  // {
  //   files: [
  //     "apps/cms/src/utils/*.{ts,tsx}",
  //     "apps/web/src/utils/*.{ts,tsx}"
  //   ],
  //   rules: {
  //     "require-jsdoc": "error",
  //     "valid-jsdoc": "error"
  //   }
  // },

  // storybook-app 配下のファイルに適用
  {
    files: ['apps/docs/src/stories/*.{ts,tsx}'],
    rules: {
      'react/no-unescaped-entities': 'off',
    },
  },

  // types ディレクトリ配下のファイルに適用
  {
    files: ['**/*.{ts,d.ts}'],
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'no-shadow': 'off',
    },
  },
]

export default eslintConfig
