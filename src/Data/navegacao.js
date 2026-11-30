// Seções do site: viram os nós da corda (navegação) e os links do rodapé.
export const SECOES = [
  { id: "inicio", rotulo: "Início" },
  { id: "trajetoria", rotulo: "Trajetória" },
  { id: "servicos", rotulo: "Serviços" },
  { id: "seguranca", rotulo: "Segurança" },
  { id: "obras", rotulo: "Obras" },
  { id: "equipe", rotulo: "Equipe" },
  { id: "diario", rotulo: "Diário de campo" },
  { id: "faq", rotulo: "Perguntas" },
  { id: "contato", rotulo: "Contato" },
];

export const LINKS = SECOES.filter((s) => s.id !== "inicio").map((s) => ({ href: `#${s.id}`, rotulo: s.rotulo }));
