import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
const origin = "http://127.0.0.1:4333";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  timeout: 120000,
  workers: 1,
  use: {
    baseURL: origin + "/cyberai-academy/",
    viewport: { width: 1366, height: 900 },
    launchOptions: {
      executablePath:
        !process.env.CI && existsSync("/usr/bin/chromium")
          ? "/usr/bin/chromium"
          : undefined,
    },
  },
  webServer: {
    command: "npm run preview",
    env: { PORT: "4333" },
    url: origin + "/cyberai-academy/",
    timeout: 20000,
  },
});
