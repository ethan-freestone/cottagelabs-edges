// Accepting edges and es as arguments means we can reuse this for unit, int and e2e tests.
export function createSearchBoxEdge({
  edges,
  es,
  renderer = "bs3",
  searchUrl
}) {
  es.requestMethod = "get";

  return new edges.Edge({
    selector: "#app",
    searchUrl,
    datatype: "json",

    openingQuery: new es.Query({
      size: 10,
      trackTotalHits: true
    }),

    components: [
      new edges.components.FullSearchController({
        id: "search",
        defaultField: "title",

        renderer: new edges.renderers[renderer].SearchBox({
          searchButton: true,
          searchButtonText: "Search",
          freetextSubmitDelay: -1
        })
      })
    ],

    callbacks: {
      "edges:post-render": (edge) => {
        if (!edge.result) {
          return;
        }

        edge.context.find("#result-count")
          .text(edge.result.total() || 0);

        edge.context.find("#output")
          .text(JSON.stringify(edge.result.results(), null, 2));
      }
    }
  });
}
