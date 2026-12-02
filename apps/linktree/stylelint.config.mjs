export default {
  overrides: [
    { files: ["**/*.vue"], customSyntax: "postcss-html" },
    { files: ["**/*.scss"], customSyntax: "postcss-scss" },
    {
      files: ["src/styles/variables.scss"],
      rules: { "color-no-hex": null },
    },
  ],
  rules: {
    "unit-disallowed-list": ["px"],
    "color-no-hex": true,
    "color-named": "never",
  },
};
