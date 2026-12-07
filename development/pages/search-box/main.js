import { loadEdgesBrowser } from "../../loaders/loadEdgesBrowser.js";
import { createSearchBoxEdge } from "./setup.js";

const { edges, es } = loadEdgesBrowser();

const params = new URLSearchParams(window.location.search);
const renderer = params.get("renderer") ?? "bs3";

const edge = createSearchBoxEdge({
  edges,
  es,
  renderer,
  searchUrl: "/opensearch/publications/_search"
});

window.developmentEdge = edge;
