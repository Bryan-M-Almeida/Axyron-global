import { cld } from "../../lib/img";
import { Check, Escudo } from "../Icones";

const FOTO = (id) => `https://res.cloudinary.com/dx1rrsnob/image/upload/${id}`;

const PRATICAS = [
  "Análise preliminar de risco (APR) e JSA antes de cada operação",
  "Auditorias semanais de campo",
  "EPI e EPC certificados e inspecionados periodicamente",
  "Todos os técnicos em altura com certificação IRATA",
  "Seguro de responsabilidade civil para operações críticas",
];

const CERTIFICACOES = [
  { sigla: "IRATA", nome: "Acesso por cordas, níveis 1 a 3" },
  { sigla: "GWO", nome: "Global Wind Organisation" },
  { sigla: "HUET", nome: "Escape de aeronave submersa" },
  { sigla: "CBSP", nome: "Segurança em plataforma" },
];

// Selo desenhado: anel com texto circular e a sigla no centro.
const Selo = ({ sigla }) => (
  <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
    <defs>
      <path id={`arco-${sigla}`} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
    </defs>
    <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".35" />
    <circle cx="60" cy="60" r="36" fill="none" stroke="var(--color-epi)" strokeWidth="2" />
    <text fontSize="9.5" fontWeight="600" letterSpacing="3.2" fill="currentColor" opacity=".7">
      <textPath href={`#arco-${sigla}`}>EQUIPE CERTIFICADA · AXYRON GLOBAL ·</textPath>
    </text>
    <text
      x="60"
      y="64.5"
      textAnchor="middle"
      fontSize={sigla.length > 4 ? 15 : 17}
      fontWeight="800"
      fill="currentColor"
      style={{ fontVariationSettings: '"wdth" 125' }}
    >
      {sigla}
    </text>
  </svg>
);

const Seguranca = () => (
  <section id="seguranca" aria-labelledby="seg-titulo" className="relative overflow-hidden bg-aco py-24 text-fibra sm:py-32">
    <div className="container-site grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <Escudo size={40} className="text-epi" />
        <h2 id="seg-titulo" className="titulo-lg mt-6">
          Zero acidente com afastamento desde a fundação
        </h2>
        <p className="mt-6 max-w-[56ch] text-fibra/70">
          Em parque eólico ou plataforma, segurança é a condição para o trabalho acontecer. Nenhuma
          operação começa sem análise técnica, avaliação de riscos e escopo validado, e cada técnico
          volta para casa no fim do dia.
        </p>
        <ul className="mt-10 space-y-4">
          {PRATICAS.map((p) => (
            <li key={p} className="flex gap-3.5">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-epi text-aco">
                <Check size={15} strokeWidth={2.4} />
              </span>
              <span className="text-fibra/90">{p}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 border-l-2 border-epi pl-4 text-[0.95rem] text-fibra/60">
          Processos de qualidade, meio ambiente e saúde e segurança alinhados às normas ISO 9001, ISO
          14001 e ISO 45001.
        </p>
      </div>

      <div className="lg:col-span-6">
        <div className="grid grid-cols-2 gap-4">
          <img
            src={cld(FOTO("v1769684295/Foto_3_poxgia.jpg"), { w: 520, h: 700 })}
            width="520"
            height="700"
            loading="lazy"
            alt="Técnico com máscara de proteção durante blade repair na Suécia"
            className="aspect-[52/70] w-full rounded-[22px] object-cover"
          />
          <img
            src={cld(FOTO("v1769684305/Foto_32_xeu6zj.jpg"), { w: 520, h: 700 })}
            width="520"
            height="700"
            loading="lazy"
            alt="Técnico em acesso por cordas sobre pá eólica, visto de cima"
            className="mt-12 aspect-[52/70] w-full rounded-[22px] object-cover"
          />
        </div>

        <h3 className="titulo-md mt-14">Certificações da equipe</h3>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
          {CERTIFICACOES.map((c) => (
            <li key={c.sigla} className="flex items-center gap-4">
              <Selo sigla={c.sigla} />
              <span className="text-[0.95rem] leading-snug text-fibra/75">{c.nome}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Seguranca;
