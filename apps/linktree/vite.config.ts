import VueI18nPlugin from "@intlify/unplugin-vue-i18n/vite";
import vue from "@vitejs/plugin-vue";
import autoprefixer from "autoprefixer";
import { defineConfig } from "vite";
import { qrcode } from "vite-plugin-qrcode";
import svgLoader from "vite-svg-loader";

import pkg from "./package.json" with { type: "json" };

export default defineConfig({
  plugins: [
    vue(),
    svgLoader(),
    qrcode(),
    VueI18nPlugin({
      include: ["./src/i18n/*.json"],
      runtimeOnly: true,
    }),
  ],
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  resolve: {
    alias: { "@": "/src" },
  },
  server: {
    watch: { usePolling: true },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData:
          '@use "@/styles/variables" as v;\n@use "@/styles/mixins" as m;\n',
      },
    },
    postcss: {
      plugins: [autoprefixer()],
    },
  },
});
