import {
  describe,
  beforeEach,
  test,
  expect,
  vi
} from "vitest";

import { edgesHarnessBrowser }
  from "../harnesses/edgesHarnessBrowser.js";

import { SearchBox }
  from "../interactors";

const harness = edgesHarnessBrowser();

describe.each(["bs3", "bs5"])("SearchBox (%s)", version => {
  let component;

  function mountSearchBox(id) {
    return harness.mountRenderer({
      id,

      renderer: new harness.edges.renderers[version].SearchBox({
        searchButton: true,
        freetextSubmitDelay: -1
      }),

      state: {
        searchString: false,
        searchField: false,
        fieldOptions: false,
        setSearchText: vi.fn()
      }
    });
  }

  beforeEach(() => {
    component = mountSearchBox("search");
  });

  test("initially renders an empty search input", async () => {
    await expect.element(SearchBox("search").input)
      .toHaveValue("");
  });

  describe("searching for optics", () => {
    beforeEach(async () => {
      await SearchBox("search").search("optics");
    });

    test("passes the search text to the component", () => {
      expect(component.setSearchText)
        .toHaveBeenCalledExactlyOnceWith("optics");
    });
  });

  describe("with two search boxes", () => {
    let secondComponent;

    beforeEach(async () => {
      secondComponent = mountSearchBox("second-search");

      await SearchBox("second-search").search("optics");
    });

    test("passes the search text to the correct component", () => {
      expect(secondComponent.setSearchText)
        .toHaveBeenCalledExactlyOnceWith("optics");
    });

    test("does not submit the other search box", () => {
      expect(component.setSearchText)
        .not.toHaveBeenCalled();
    });
  });
});