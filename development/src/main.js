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

const query = new window.es.Query({
  size: 10,
  trackTotalHits: true
});

const queryBody = query.objectify();

const response = await fetch("/opensearch/publications/_search", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(queryBody)
});

if (!response.ok) {
  throw new Error(await response.text());
}

const results = await response.json();

console.log("Edges:", window.edges);
console.log("Query:", queryBody);
console.log("Results:", results);

document.getElementById("output").textContent =
  JSON.stringify({
    query: queryBody,
    results: results.hits
  }, null, 2);