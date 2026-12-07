import { page } from "vitest/browser";
import "./locators.js";

const namespaces = [
  "edges-bs3-search-box",
  "edges-bs5-search-box"
];

export function SearchBox(id) {
  const control = field =>
    page.getByEdgesControl(id, namespaces, field);

  const input = control("text");
  const searchButton = control("search-button");
  const clearButton = control("reset");
  const fieldSelect = control("field");

  return {
    input,
    searchButton,
    clearButton,
    fieldSelect,

    async search(text) {
      await input.fill(text);
      await searchButton.click();
    },

    async clear() {
      await clearButton.click();
    }
  };
}