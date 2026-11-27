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

console.log("Edges:", window.edges);
console.log("Query:", query);

document.getElementById("output").textContent =
  JSON.stringify(query.objectify(), null, 2);