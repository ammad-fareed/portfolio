import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { buildSchema, pageTitle, pageDescription } from "./lib/schema";

/**
 * Build-time entry point. `scripts/prerender.mjs` calls this in Node and
 * writes the result into dist/index.html, so the deployed SPA ships with its
 * content already in the HTML.
 */
export function render() {
  return {
    html: renderToString(<App />),
    schema: JSON.stringify(buildSchema()),
    title: pageTitle,
    description: pageDescription,
  };
}
