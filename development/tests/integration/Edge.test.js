import {
  describe,
  beforeEach,
  afterEach,
  expect,
  test
} from "vitest";

import { loadEdgesJSDOM } from "../helpers/loadEdgesJSDOM";

describe("Edge", () => {
  let dom;
  let edges;
  let es;

  beforeEach(() => {
    dom = loadEdgesJSDOM({
      url: "http://127.0.0.1:9201/"
    });

    ({ edges, es } = dom.window);

    es.requestMethod = "get";
  });

  afterEach(() => {
    dom?.window.close();
  });

  describe("initial search", () => {
    let edge;

    beforeEach(async () => {
      edge = await new Promise((resolve, reject) => {
        new edges.Edge({
          selector: "#app",
          searchUrl: "/publications/_search",
          datatype: "json",

          openingQuery: new es.Query({
            size: 10,
            trackTotalHits: true
          }),

          // Hooking into the Edges callbacks allow us to do this WITHOUT polling
          callbacks: {
            "edges:post-render": resolve,
            "edges:query-fail": () => {
              reject(new Error("Edges primary query failed"));
            }
          }
        });
      });
    }, 15000);

    test("stores the search response as an es.Result", () => {
      expect(edge.result).toBeInstanceOf(es.Result);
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