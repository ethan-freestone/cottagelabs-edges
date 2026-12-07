import {
  describe,
  beforeEach,
  expect,
  test
} from "vitest";

import { edgesHarnessJSDOM } from "../harnesses/edgesHarnessJSDOM";
import { waitForSearch } from "../helpers";

const harness = edgesHarnessJSDOM({
  url: "http://127.0.0.1:9201/"
});

describe("Edge", () => {
  describe("initial search", () => {
    let edge;

    beforeEach(async () => {
      edge = harness.mountEdge({
        searchUrl: "/publications/_search",

        openingQuery: new harness.es.Query({
          size: 10,
          trackTotalHits: true
        })
      });

      await waitForSearch(edge);
    }, 15000);

    test("stores the search response as an es.Result", () => {
      expect(edge.result).toBeInstanceOf(harness.es.Result);
    });

    test("reports the total number of matching records", () => {
      expect(edge.result.total()).toBe(6);
    });

    test("returns all matching documents within the page size", () => {
      expect(edge.result.results()).toHaveLength(6);
    });

    test("clears the searching state after completing the cycle", () => {
      expect(edge.searching).toBe(false);
    });
  });
});