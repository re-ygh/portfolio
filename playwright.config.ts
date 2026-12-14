import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3226";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    browserName: "chromium",
    channel: process.env.PW_CHANNEL || undefined,
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3226",
    url: baseURL,
    reuseExistingServer: false,
  },
});
