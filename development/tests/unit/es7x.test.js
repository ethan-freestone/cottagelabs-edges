import {
  beforeEach,
  describe,
  expect,
  it,
  test
} from "vitest";

import { edgesHarnessJSDOM } from "../harnesses/edgesHarnessJSDOM";
const harness = edgesHarnessJSDOM();

describe("es.Query", () => {
  let query;
  describe.each([
    {
      testLabel: "Page size",
      input: {
        size: 10
      },
      expectedOutput: {
        size: 10
      }
    },
    {
      testLabel: "Ignored values",
      input: {
        size: 10,
        wibble: "aaaa",
        wobble: "bbbb",
        wubble: 32
      },
      expectedOutput: {
        size: 10
      }
    }
  ])("$testLabel", ({ input, expectedOutput }) => {
    beforeEach(() => {
      query = query = new harness.es.Query(input);
    });

    test('objectify matches expected output', () => {
      expect(query.objectify()).toMatchObject(expectedOutput);
    })
  });
});

describe("es.Result", () => {
  it("extracts documents from search hits", () => {
    const result = new harness.es.Result({
      raw: {
        hits: {
          total: { value: 2, relation: "eq" },
          hits: [
            { _source: { id: "1" } },
            { _source: { id: "2" } }
          ]
        }
      }
    });

    expect(result.results()).toEqual([
      { id: "1" },
      { id: "2" }
    ]);

    expect(result.total()).toBe(2);
  });
});
