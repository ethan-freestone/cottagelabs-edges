import jquerySource from "../../vendor/jquery-3.6.0/jquery-3.6.0.min.js?raw";
import edgesSource from "../../src/edges.js?raw";
import esSource from "../../src/datasources/es7x.js?raw";

function loadScript(source) {
  const script = document.createElement("script");
  script.textContent = source;
  document.head.appendChild(script);
}

loadScript(jquerySource);
loadScript(edgesSource);
loadScript(esSource);

es.requestMethod = "get";

const edge = new edges.Edge({
  selector: "#output",
  searchUrl: "/opensearch/publications/_search",
  datatype: "json",

  openingQuery: new es.Query({
    size: 10,
    trackTotalHits: true
  }),

  callbacks: {
    "edges:post-render": (edge) => {
      console.log("Edge:", edge);
      console.log("Results:", edge.result);

      if (edge.result) {
        document.getElementById("output").textContent =
          JSON.stringify(edge.result.results(), null, 2);
      }
    }
  }
});

window.developmentEdge = edge;