import {
  describe,
  beforeAll,
  beforeEach,
  afterEach,
  test,
  expect,
  vi
} from "vitest";

import { userEvent } from "vitest/browser";

import { loadEdges } from "../../src/loadEdges.js";

let edges;

beforeAll(() => {
  ({ edges } = loadEdges());
});

describe.each(["bs3", "bs5"])("SearchBox (%s)", (version) => {
  let container;
  let component;
  let renderer;

  const inputSelector =
    `#edges-${version}-search-box_search_text`;

  const buttonSelector =
    `.js-edges-${version}-search-box_search_search-button`;

  beforeEach(() => {
    container = document.createElement("div");
    container.id = "search";

    document.body.appendChild(container);

    const $ = window.jQuery;

    component = {
      id: "search",
      context: $(container),

      jq: selector => $(selector, container),

      searchString: false,
      searchField: false,
      fieldOptions: false,

      setSearchText: vi.fn()
    };

    renderer = new edges.renderers[version].SearchBox({
      searchButton: true,
      searchButtonText: "Search",
      freetextSubmitDelay: -1
    });

    renderer.init(component);
    renderer.draw();
  });

  afterEach(() => {
    container?.remove();
  });

  test("initially renders an empty search input", () => {
    const input = container.querySelector(inputSelector);

    expect(input.value).toBe("");
  });

  describe("searching for optics", () => {
    beforeEach(async () => {
      await userEvent.fill(
        container.querySelector(inputSelector),
        "optics"
      );

      await userEvent.click(
        container.querySelector(buttonSelector)
      );
    });

    test("passes the search text to the component", () => {
      expect(component.setSearchText)
        .toHaveBeenCalledExactlyOnceWith("optics");
    });
  });
});