import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  use: { baseURL: "http://localhost:4173", locale: "en-GB" },
  webServer: {
    command: "pnpm preview --port 4173 --strictPort --bypass-lock",
    port: 4173,
    reuseExistingServer: true,
  },
});
