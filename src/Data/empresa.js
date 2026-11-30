// Dados da empresa usados no site inteiro e no SEO.
export const empresa = {
  nome: "Axyron Global",
  site: "https://www.axyronglobal.com.br",
  whatsapp: "5521966476613",
  whatsappTexto: "+55 21 96647-6613",
  telefone: "+55 22 99853-4631",
  email: "contato@axyronglobal.com",
  cnpj: "37.069.232/0001-06",
  // Sede atual. Quando houver rua e número, preencha `rua` e `cep`.
  endereco: {
    rua: "",
    bairro: "Unamar",
    distrito: "Tamoios",
    cidade: "Cabo Frio",
    uf: "RJ",
    cep: "",
  },
  sede: "Unamar, Tamoios (Cabo Frio, RJ)",
  mapa: "https://www.google.com/maps?q=Unamar,+Tamoios,+Cabo+Frio+-+RJ&z=13&output=embed",
  // Preencha quando a empresa tiver os perfis; links vazios ficam escondidos.
  redes: { linkedin: "", instagram: "", facebook: "", youtube: "" },
};

export const linkWhats = (texto) =>
  `https://wa.me/${empresa.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;

// Foto principal (técnico em blade repair para a Vestas, Chile, 2023).
export const FOTO_HERO = "https://res.cloudinary.com/dx1rrsnob/image/upload/v1769684297/Foto_10_ocxent.jpg";
