// Metadados de SEO e dados estruturados, injetados no HTML no build.
import { empresa, FOTO_HERO } from "./Data/empresa.js";
import servicos from "./Data/services.json";
import faq from "./Data/faq.json";
import { cld } from "./lib/img.js";

const URL_SITE = `${empresa.site}/`;
const TITULO = "Axyron Global | Acesso por cordas: torres eólicas, petróleo e gás";
const DESCRICAO =
  "Acesso por cordas IRATA para reparo de pás e torres eólicas, plataformas de petróleo e gás e siderurgia. Técnicos IRATA N3 e GWO, sede em Unamar, Cabo Frio (RJ).";
const IMAGEM = cld(FOTO_HERO, { w: 1200, h: 630 }).replace("f_auto", "f_jpg");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function dadosEstruturados() {
  const { endereco: e } = empresa;
  const negocio = {
    "@type": "ProfessionalService",
    "@id": `${URL_SITE}#empresa`,
    name: empresa.nome,
    url: URL_SITE,
    image: IMAGEM,
    logo: `${URL_SITE}apple-touch-icon.png`,
    description: DESCRICAO,
    telephone: `+${empresa.whatsapp}`,
    email: empresa.email,
    taxID: empresa.cnpj,
    address: {
      "@type": "PostalAddress",
      ...(e.rua && { streetAddress: e.rua }),
      ...(e.cep && { postalCode: e.cep }),
      addressLocality: `${e.bairro}, ${e.distrito}, ${e.cidade}`,
      addressRegion: e.uf,
      addressCountry: "BR",
    },
    areaServed: ["Brasil", "América Latina", "Europa"],
    knowsAbout: [
      "Acesso por cordas",
      "Acesso por cordas IRATA",
      "Trabalho em altura",
      "Torres eólicas",
      "Reparo de pás eólicas (blade repair)",
      "Petróleo e gás",
      "Inspeção offshore",
      "Siderurgia",
      "GWO",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: servicos.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.service, description: s.descricao, category: s.setor },
      })),
    },
  };
  const perguntas = {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.pergunta,
      acceptedAnswer: { "@type": "Answer", text: f.resposta },
    })),
  };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [negocio, perguntas] }).replace(/</g, "\\u003c");
}

export function gerarHead() {
  return [
    `<title>${esc(TITULO)}</title>`,
    `<meta name="description" content="${esc(DESCRICAO)}" />`,
    `<link rel="canonical" href="${URL_SITE}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${empresa.nome}" />`,
    `<meta property="og:title" content="${esc(TITULO)}" />`,
    `<meta property="og:description" content="${esc(DESCRICAO)}" />`,
    `<meta property="og:url" content="${URL_SITE}" />`,
    `<meta property="og:image" content="${IMAGEM}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Técnico da Axyron Global em reparo de pá eólica com acesso por cordas" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="preload" as="image" href="${cld(FOTO_HERO, { w: 900, h: 1150 })}" fetchpriority="high" />`,
    `<script type="application/ld+json">${dadosEstruturados()}</script>`,
  ].join("\n    ");
}

export function gerarSitemap(data) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${URL_SITE}</loc><lastmod>${data}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>
</urlset>
`;
}
