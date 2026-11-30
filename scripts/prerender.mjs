// Gera o HTML final com o conteúdo já renderizado e os metadados de SEO, além do sitemap.xml.
// Roda depois de `vite build` e `vite build --ssr`.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(raiz, "dist");
const ssr = join(raiz, "dist-ssr");

const { render, gerarHead, gerarSitemap } = await import(pathToFileURL(join(ssr, "entry-server.js")).href);

const modelo = readFileSync(join(dist, "index.html"), "utf8");
const SEO = /<!--seo-->[\s\S]*?<!--\/seo-->/;
if (!SEO.test(modelo) || !modelo.includes('<div id="root"></div>'))
  throw new Error("index.html sem os marcadores esperados");

const html = modelo
  .replace(SEO, `<!--seo-->\n    ${gerarHead()}\n    <!--/seo-->`)
  .replace('<div id="root"></div>', `<div id="root">${render()}</div>`);

writeFileSync(join(dist, "index.html"), html);
writeFileSync(join(dist, "sitemap.xml"), gerarSitemap(new Date().toISOString().slice(0, 10)));
rmSync(ssr, { recursive: true, force: true });
console.log(`prerender: index.html (${(html.length / 1024).toFixed(0)} KB) + sitemap.xml`);
