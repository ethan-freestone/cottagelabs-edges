import { test, expect } from "@playwright/test";

for (const version of ["bs3", "bs5"]) {
  test.describe(`SearchBox (${version})`, () => {
    const inputSelector =
      `#edges-${version}-search-box_search_text`;

    const buttonSelector =
      `.js-edges-${version}-search-box_search_search-button`;

    test.beforeEach(async ({ page }) => {
      await page.goto(
        `/pages/search-box/?renderer=${version}`
      );

      await expect(
        page.locator("#result-count")
      ).toHaveText("6");
    });

    test.describe("searching for optics", () => {
      test.beforeEach(async ({ page }) => {
        await page.locator(inputSelector).fill("optics");
        await page.locator(buttonSelector).click();
      });

      test("displays only one result", async ({ page }) => {
        await expect(
          page.locator("#result-count")
        ).toHaveText("1");
      });

      test("displays the matching publication", async ({ page }) => {
        await expect(
          page.locator("#output")
        ).toContainText("Modern approaches to optics");
      });

      test("preserves the search text", async ({ page }) => {
        await expect(
          page.locator("#result-count")
        ).toHaveText("1");

        await expect(
          page.locator(inputSelector)
        ).toHaveValue("optics");
      });
    });
  });
}