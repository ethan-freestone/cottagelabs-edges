import jquerySource from "../../vendor/jquery-3.6.0/jquery-3.6.0.min.js?raw";
import edgesSource from "../../src/edges.js?raw";
import esSource from "../../src/datasources/es7x.js?raw";

import controllerSource from "../../src/components/FullSearchController.js?raw";

import bs3SearchBoxSource from "../../src/renderers/bs3/SearchBox.js?raw";
import bs5SearchBoxSource from "../../src/renderers/bs5/SearchBox.js?raw";

function loadScript(source) {
  const script = document.createElement("script");
  script.textContent = source;
  document.head.appendChild(script);
}

export function loadEdgesBrowser() {
  loadScript(jquerySource);
  loadScript(edgesSource);
  loadScript(esSource);

  loadScript(controllerSource);

  loadScript(bs3SearchBoxSource);
  loadScript(bs5SearchBoxSource);

  return {
    edges: window.edges,
    es: window.es
  };
}
