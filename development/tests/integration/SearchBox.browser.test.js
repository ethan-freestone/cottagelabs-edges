import {
  describe,
  beforeEach,
  test,
  expect
} from "vitest";

import {
  edgesHarnessBrowser,
} from "../harnesses/edgesHarnessBrowser.js";

import {
  waitForSearch,
  runSearchCycle
} from "../helpers";

import { SearchBox }
  from "../interactors";

const harness = edgesHarnessBrowser();

describe.each(["bs3", "bs5"])("SearchBox (%s)", version => {
  let edge;

  beforeEach(async () => {
    const { edges, es } = harness;

    edge = harness.mountEdge({
      searchUrl: "/opensearch/publications/_search",

      openingQuery: new es.Query({
        size: 10,
        trackTotalHits: true
      }),

      components: [
        new edges.components.FullSearchController({
          id: "search",
          defaultField: "title",

          renderer: new edges.renderers[version].SearchBox({
            searchButton: true,
            freetextSubmitDelay: -1
          })
        })
      ]
    });

    await waitForSearch(edge);
  }, 15000);

  test("initially returns all publications", () => {
    expect(edge.result.total()).toBe(6);
  });

  describe("searching for optics", () => {
    beforeEach(async () => {
      await runSearchCycle(
        edge,
        () => SearchBox("search").search("optics")
      );
    }, 15000);

    test("returns only the matching publication", () => {
      expect(
        edge.result.results().map(result => result.title)
      ).toEqual([
        "Modern approaches to optics"
      ]);
    });

    test("preserves the search text after redrawing", async () => {
      await expect.element(SearchBox("search").input)
        .toHaveValue("optics");
    });

    describe("clearing the search", () => {
      beforeEach(async () => {
        await runSearchCycle(
          edge,
          () => SearchBox("search").clear()
        );
      }, 15000);

      test("returns all publications again", () => {
        expect(edge.result.total()).toBe(6);
      });

      test("clears the search input", async () => {
        await expect.element(SearchBox("search").input)
          .toHaveValue("");
      });
    });
  });
});