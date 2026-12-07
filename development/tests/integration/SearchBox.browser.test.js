import {
  describe,
  beforeAll,
  beforeEach,
  afterEach,
  test,
  expect
} from "vitest";

import { userEvent } from "vitest/browser";

import { loadEdges } from "../../src/loadEdges.js";
import { createSearchBoxEdge }
  from "../../pages/search-box/setup.js";

let edges;
let es;

beforeAll(() => {
  ({ edges, es } = loadEdges());
});

describe.each(["bs3", "bs5"])("SearchBox (%s)", (version) => {
  let container;
  let edge;

  const inputSelector =
    `#edges-${version}-search-box_search_text`;

  const buttonSelector =
    `.js-edges-${version}-search-box_search_search-button`;

  beforeEach(async () => {
    container = document.createElement("div");

    container.innerHTML = `
      <main id="app">
        <div id="search"></div>
        <span id="result-count"></span>
        <pre id="output"></pre>
      </main>
    `;

    document.body.appendChild(container);

    edge = createSearchBoxEdge({
      edges,
      es,
      renderer: version,
      searchUrl: "/opensearch/publications/_search"
    });

    await expect.poll(
      () => edge.result && !edge.searching
        ? edge.result.total()
        : null,
      { timeout: 10000 }
    ).toBe(6);
  }, 15000);

  afterEach(() => {
    container?.remove();
  });

  describe("searching for optics", () => {
    beforeEach(async () => {
      const previousResult = edge.result;

      await userEvent.fill(
        container.querySelector(inputSelector),
        "optics"
      );

      await userEvent.click(
        container.querySelector(buttonSelector)
      );

      await expect.poll(
        () => edge.result !== previousResult && !edge.searching,
        { timeout: 10000 }
      ).toBe(true);
    }, 15000);

    test("returns only the matching publication", () => {
      expect(
        edge.result.results().map(result => result.title)
      ).toEqual([
        "Modern approaches to optics"
      ]);
    });

    test("preserves the search text after redrawing", () => {
      expect(
        container.querySelector(inputSelector).value
      ).toBe("optics");
    });
  });
});