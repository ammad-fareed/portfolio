/**
 * Prerender step.
 *
 * The site is a Vite SPA. After the client bundle is built, this script runs
 * the same React tree once in Node (via the SSR bundle in .ssr/) and writes
 * the resulting markup into dist/index.html, together with the JSON-LD graph
 * and the <title>/<meta description> taken from src/lib/schema.js.
 *
 * The result is a static HTML file that already contains the headline, copy,
 * stats, every project card and every case study, so crawlers and
 * no-JavaScript visitors see real content. On load, React hydrates that markup
 * instead of replacing it (see src/main.jsx), so there is no second render and
 * no layout shift.
 */
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = resolve(root, "dist/index.html");

const { render } = await import(resolve(root, ".ssr/entry-server.js"));
const { html, schema, title, description } = render();

let document = await readFile(indexPath, "utf8");

const rootTag = '<div id="root"></div>';
if (!document.includes(rootTag)) {
  throw new Error("prerender: could not find an empty #root in dist/index.html");
}

document = document
  .replace(rootTag, `<div id="root">${html}</div>`)
  .replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(title)}</title>`,
  )
  .replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  )
  .replace(
    "</head>",
    `  <script type="application/ld+json">${schema.replace(/</g, "\\u003c")}</script>\n  </head>`,
  );

await writeFile(indexPath, document, "utf8");
await rm(resolve(root, ".ssr"), { recursive: true, force: true });

const sizeKb = (Buffer.byteLength(document, "utf8") / 1024).toFixed(1);
console.log(
  `prerendered dist/index.html — ${sizeKb} kB of static markup, JSON-LD injected`,
);

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
