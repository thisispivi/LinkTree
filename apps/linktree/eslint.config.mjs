import eslint from "@eslint/js";
import vueI18n from "@intlify/eslint-plugin-vue-i18n";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier";
import noUnsanitized from "eslint-plugin-no-unsanitized";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import pluginVue from "eslint-plugin-vue";
import vueA11y from "eslint-plugin-vuejs-accessibility";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.strict,
  pluginVue.configs["flat/recommended"],
  vueA11y.configs["flat/recommended"],
  vueI18n.configs.recommended,
  {
    settings: {
      "vue-i18n": {
        localeDir: "./src/i18n/*.json",
        messageSyntaxVersion: "^11.0.0",
      },
    },
  },
  {
    files: ["**/*.{ts,vue}"],
    plugins: {
      nounsanitized: noUnsanitized,
      "simple-import-sort": simpleImportSort,
    },
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: [".vue"],
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
        __APP_VERSION__: "readonly",
      },
    },
    rules: {
      "nounsanitized/method": "error",
      "nounsanitized/property": "error",
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",

      "vue/multi-word-component-names": "off",
      "vue/block-lang": [
        "error",
        { script: { lang: "ts" }, style: { lang: "scss" } },
      ],
      "vue/block-order": ["error", { order: ["script", "template", "style"] }],
      "vue/component-api-style": ["error", ["script-setup"]],
      "vue/define-emits-declaration": ["error", "type-based"],
      "vue/define-props-declaration": ["error", "type-based"],
      "vue/enforce-style-attribute": ["error", { allow: ["scoped"] }],
      "vue/html-button-has-type": "error",
      "vue/no-unused-properties": "error",
      "vue/no-unused-refs": "error",
      "vue/no-useless-v-bind": "error",
      "vue/prefer-true-attribute-shorthand": "error",
      "vue/v-bind-style": [
        "error",
        "shorthand",
        { sameNameShorthand: "always" },
      ],

      "no-restricted-imports": ["error", { patterns: ["../*"] }],

      "@intlify/vue-i18n/no-raw-text": [
        "error",
        {
          ignorePattern: "^[\\s·©v]*(Andrea Piras|\\(Pivi\\)|GitHub)?[\\s·]*$",
        },
      ],
      "@intlify/vue-i18n/no-missing-keys": "error",
      "@intlify/vue-i18n/no-missing-keys-in-other-locales": "error",
      "@intlify/vue-i18n/key-format-style": ["error", "camelCase"],
      "@intlify/vue-i18n/no-dynamic-keys": "off",
    },
  },
  {
    files: ["src/i18n/*.json"],
    rules: {
      "@intlify/vue-i18n/no-unused-keys": [
        "error",
        {
          src: "./src",
          extensions: [".ts", ".vue"],
          ignores: [
            "/^projects\\.items\\./",
            "/^categories\\./",
            "/^socials\\./",
            "/^footer\\.items\\./",
          ],
        },
      ],
    },
  },
  eslintConfigPrettier
);
