import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/global.css";
import App from "./App.jsx";

const container = document.getElementById("root");
const tree = (
  <StrictMode>
    <App />
  </StrictMode>
);

// `npm run build` prerenders the page into dist/index.html, so in production
// the container already holds markup and React hydrates it in place. During
// `npm run dev` the container is empty and we mount normally.
if (container.hasChildNodes()) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
