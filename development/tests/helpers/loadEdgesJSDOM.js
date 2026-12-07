import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";

const scripts = [
  "../../../vendor/jquery-3.6.0/jquery-3.6.0.min.js",
  "../../../src/edges.js",
  "../../../src/datasources/es7x.js"
];

// Edges requires a browser environment to work, hence JSDOM being necessary for us to run any kind of unit testing
export function loadEdgesJSDOM({
  url = "http://localhost/",
  html = '<div id="app"></div>'
} = {}) {
  const dom = new JSDOM(html, {
    url,
    runScripts: "outside-only"
  });

  for (const path of scripts) {
    const source = readFileSync(
      new URL(path, import.meta.url),
      "utf8"
    );

    dom.window.eval(source);
  }

  return dom;
}