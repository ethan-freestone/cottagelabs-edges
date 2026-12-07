import { beforeEach, afterEach } from "vitest";
import { loadEdgesJSDOM } from "../../loaders/loadEdgesJSDOM";

export function edgesHarnessJSDOM(options = {}) {
  let dom;

  beforeEach(() => {
    dom = loadEdgesJSDOM(options);
    dom.window.es.requestMethod = "get";
  });

  afterEach(() => {
    dom?.window.close();
    dom = undefined;
  });

  function mountEdge(options = {}) {
    return new dom.window.edges.Edge({
      selector: "#app",
      datatype: "json",
      ...options
    });
  }

  return {
    get dom() {
      return dom;
    },

    get edges() {
      return dom.window.edges;
    },

    get es() {
      return dom.window.es;
    },

    mountEdge
  };
}