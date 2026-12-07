import {
  defineConfig,
  mergeConfig,
  configDefaults
} from "vitest/config";

import { playwright } from "@vitest/browser-playwright";
import viteConfig from "./vite.config.js";

import { browsers } from "./test-browsers.js";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      projects: [
        {
          extends: true,

          test: {
            name: "node",
            environment: "node",

            include: [
              "tests/unit/**/*.test.js",
              "tests/integration/**/*.test.js"
            ],

            exclude: [
              ...configDefaults.exclude,
              "**/*.browser.test.js"
            ]
          }
        },
        {
          extends: true,

          test: {
            name: "browser",

            include: [
              "tests/unit/**/*.browser.test.js",
              "tests/integration/**/*.browser.test.js"
            ],

            browser: {
              enabled: true,
              provider: playwright(),
              headless: true,
              instances: browsers.map(browser => ({ browser }))
            }
          }
        }
      ]
    }
  })
);