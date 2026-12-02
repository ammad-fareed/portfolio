import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

/**
 * The %ANALYTICS% placeholder in index.html is replaced with the Plausible
 * snippet only when VITE_PLAUSIBLE_DOMAIN is configured, so the default build
 * contains no third-party script at all. `defer` keeps it off the critical
 * path (spec item 17).
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const domain = env.VITE_PLAUSIBLE_DOMAIN?.trim();
  const analytics = domain
    ? `<script defer data-domain="${domain}" src="https://plausible.io/js/script.outbound-links.tagged-events.js"></script>\n    <script>window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };</script>`
    : "<!-- analytics disabled: set VITE_PLAUSIBLE_DOMAIN to enable -->";

  return {
    plugins: [
      react(),
      {
        name: "analytics-snippet",
        transformIndexHtml: (html) => html.replace("%ANALYTICS%", analytics),
      },
    ],
  };
});
