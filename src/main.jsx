import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "@fontsource-variable/archivo/wdth.css";
import "./index.css";
import App from "./App.jsx";

const raiz = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Em produção o HTML já chega pré-renderizado (bom para SEO): só hidrata.
if (raiz.hasChildNodes()) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);

// Métricas de velocidade da Vercel, fora da árvore pré-renderizada.
const metricas = document.createElement("div");
document.body.appendChild(metricas);
createRoot(metricas).render(<SpeedInsights />);
