import {
  beforeAll,
  afterEach,
  expect
} from "vitest";

// This import is why we can't index and export * from this file for helpers
import { loadEdgesBrowser } from "../../src/loadEdgesBrowser.js";

// Helper harness for deploying an edges application in test scenarios
export function edgesHarness() {
  let runtime;
  const mounted = [];

  beforeAll(() => {
    runtime = loadEdgesBrowser();
    runtime.es.requestMethod = "get";
  });

  afterEach(() => {
    for (const element of mounted.splice(0)) {
      window.jQuery(element).remove();
    }
  });

  function mount(id) {
    const element = document.createElement("div");

    element.id = id;
    document.body.appendChild(element);
    mounted.push(element);

    return element;
  }

  function mountRenderer({
    id,
    renderer,
    state = {}
  }) {
    const container = mount(id);
    const $ = window.jQuery;

    const component = {
      ...state,
      id,
      context: $(container),
      jq: selector => $(selector, container)
    };

    renderer.init(component);
    renderer.draw();

    return component;
  }

  function mountEdge({
    id = "app",
    components = [],
    ...options
  }) {
    const container = mount(id);

    for (const component of components) {
      const element = document.createElement("div");

      element.id = component.id;
      container.appendChild(element);
    }

    return new runtime.edges.Edge({
      datatype: "json",
      ...options,
      selector: `#${CSS.escape(id)}`,
      components
    });
  }

  return {
    get edges() {
      return runtime.edges;
    },

    get es() {
      return runtime.es;
    },

    mountRenderer,
    mountEdge
  };
}

export async function waitForSearch(
  edge,
  previousResult = false
) {
  await expect.poll(
    () => Boolean(
      edge.result &&
      edge.result !== previousResult &&
      !edge.searching
    ),
    { timeout: 10000 }
  ).toBe(true);
}

export async function runSearchCycle(edge, action) {
  const previousResult = edge.result;

  await action();
  await waitForSearch(edge, previousResult);
}