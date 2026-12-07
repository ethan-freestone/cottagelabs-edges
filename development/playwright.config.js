import { defineConfig } from "@playwright/test";
import { browsers } from "./test-browsers.js";

export default defineConfig({
  testDir: "./tests/e2e",

  forbidOnly: !!process.env.CI,

  projects: browsers.map(browserName => ({
    name: browserName,
    use: { browserName }
  })),

  use: {
    baseURL: "http://127.0.0.1:5173",
    headless: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure"
  },

  reporter: [
    ["list"],
    ["html", { open: "never" }]
  ],

  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 5173 --strictPort",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: !process.env.CI
  }
});