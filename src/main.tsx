import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <App />
  </HelmetProvider>
);

const normalizePath = (value: string) => value === "/" ? value : value.replace(/\/+$/, "");
const prerenderedPath = root.dataset.prerenderPath;

if (prerenderedPath && normalizePath(prerenderedPath) === normalizePath(window.location.pathname)) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}
