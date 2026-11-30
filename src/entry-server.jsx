// Usado só no build (scripts/prerender.mjs) para gerar o HTML com o conteúdo pronto.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export { gerarHead, gerarSitemap } from "./seo.js";

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
