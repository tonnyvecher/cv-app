import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  // Файлы для проверки
  files: ["**/*.{js,ts,vue}"],

  // Исключения
  ignores: [
    "node_modules/**",
    ".nuxt/**",
    "dist/**",
    ".output/**",
    "coverage/**",
    ".nitro/**",
  ],

  languageOptions: {
    globals: {
      defineNuxtConfig: "readonly",
      NuxtWelcome: "readonly",
      NuxtPage: "readonly",
      NuxtLayout: "readonly",
      NuxtLink: "readonly",
      NuxtRouteAnnouncer: "readonly",
      NuxtLoadingIndicator: "readonly",
    },
  },

  rules: {
    // Общие правила
    // 'no-console': 'warn',
    "no-console": ["warn", { allow: ["error", "warn"] }],
    "no-debugger": "error",
    "no-unused-vars": "warn",
    "no-undef": "error",

    // Vue специфичные правила
    "vue/no-unused-vars": "warn",
    // FIXлучше error но пока что ставнлю off
    "vue/no-undef-components": "off",
    "vue/require-default-prop": "warn",
    "vue/require-prop-types": "warn",
    "vue/no-unused-components": "warn",
    "vue/component-name-in-template-casing": ["error", "PascalCase"],
    "vue/html-self-closing": [
      "error",
      {
        html: {
          void: "always",
          normal: "always",
          component: "always",
        },
        svg: "always",
        math: "always",
      },
    ],
    "vue/block-order": ["error", { order: ["script", "template", "style"] }],
    "vue/no-v-html": "off",
    "vue/block-lang": [
      "error",
      {
        script: { lang: "ts" },
      },
    ],
    "vue/no-import-compiler-macros": "error",
    "vue/multi-word-component-names": "off",

    // Стиль кода
    indent: "off",
    quotes: ["error", "single"],
    semi: ["error", "never"],
    "comma-dangle": ["error", "always-multiline"],
    "object-curly-spacing": ["error", "always"],
    "array-bracket-spacing": ["error", "never"],
    // FIX выключено из за конфликтов
    // 'space-before-function-paren': ['error', 'never'],
    "keyword-spacing": "error",
    "space-infix-ops": "error",
    "eol-last": "error",
    "no-trailing-spaces": "error",
  },
});
