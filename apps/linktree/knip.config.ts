import type { KnipConfig } from "knip";

const config: KnipConfig = {
  ignoreDependencies: ["lint-staged"],
  ignore: ["src/styles/variables.scss", "src/styles/mixins.scss"],
};

export default config;
