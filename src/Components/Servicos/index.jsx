import { useState } from "react";
import { m as M } from "motion/react";
import servicos from "../../Data/services.json";
import { cld } from "../../lib/img";
import { ICONES_SERVICO } from "../iconesServico";
import { Turbina, Plataforma, AltoForno, Corda, SetaDiag } from "../Icones";

const FOTO = (id) => `https://res.cloudinary.com/dx1rrsnob/image/upload/${id}`;

const SETORES = [
  {
    id: "eolico",
    nome: "Eólico",
    filtro: ["Eólico"],
    Icone: Turbina,
    frase: "Pás, torres e turbinas, onshore e offshore. É onde a equipe passa a maior parte do ano.",
    foto: FOTO("v1769684295/Foto_5_p7wajd.jpg"),
    legenda: "Blade repair na Suécia",
  },
  {
    id: "oleo-gas",
    nome: "Petróleo e gás",
    filtro: ["Petróleo e Gás"],
    Icone: Plataforma,
    frase: "Inspeção e manutenção em plataformas, FPSOs e estruturas marítimas.",
    foto: FOTO("v1769684303/Foto_25_uocqup.jpg"),
    legenda: "Acesso por cordas em plataforma",
  },
  {
    id: "siderurgia",
    nome: "Siderurgia",
    filtro: ["Siderúrgica"],
    Icone: AltoForno,
    frase: "Manutenção pesada e paradas gerais em altos-fornos, aciarias e laminações.",
    foto: FOTO("v1769684295/Foto_1_pxzupy.jpg"),
    legenda: "Trabalho em espaço confinado",
  },
  {
    id: "industrial",
    nome: "Industrial",
    filtro: ["Geral", "Industrial"],
    Icone: Corda,
    frase: "Acesso por cordas, pintura anticorrosiva e caldeiraria para qualquer planta.",
    foto: FOTO("v1769684297/Foto_12_i61xgg.jpg"),
    legenda: "Acesso por cordas IRATA",
  },
];

const Servicos = () => {
  const [ativo, setAtivo] = useState(SETORES[0].id);
  // Só anima depois que a pessoa troca de aba (o HTML inicial já chega visível).
  const [mexeu, setMexeu] = useState(false);

  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-fibra py-24 sm:py-32">
      <div className="container-site">
        <div className="max-w-3xl">
          <h2 id="servicos-titulo" className="titulo-lg">
            Doze serviços, quatro setores, uma equipe que sobe
          </h2>
          <p className="texto mt-5">
            Acesso por cordas em torres e pás eólicas, plataformas de petróleo e gás, siderúrgicas e
            plantas industriais. Escolha o setor: cada serviço tem um botão que abre o WhatsApp com o
            pedido de orçamento já escrito.
          </p>
        </div>

        <div role="tablist" aria-label="Setores" className="sem-barra -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {SETORES.map((s) => {
            const sel = s.id === ativo;
            return (
              <button
                key={s.id}
                id={`aba-${s.id}`}
                role="tab"
                type="button"
                aria-selected={sel}
                aria-controls={`painel-${s.id}`}
                onClick={() => {
                  setAtivo(s.id);
                  setMexeu(true);
                }}
                className={`relative flex shrink-0 items-center gap-2.5 rounded-full px-5 py-3 font-semibold transition-colors ${
                  sel ? "text-fibra" : "text-aco/70 hover:text-aco"
                }`}
                style={{ fontVariationSettings: '"wdth" 110' }}
              >
                {sel && (
                  <M.span
                    layoutId="aba-servico"
                    className="absolute inset-0 rounded-full bg-aco"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <s.Icone size={20} className="relative" />
                <span className="relative">{s.nome}</span>
              </button>
            );
          })}
        </div>

        {SETORES.map((s) => {
          const lista = servicos.filter((x) => s.filtro.includes(x.setor));
          const sel = s.id === ativo;
          return (
            <div
              key={s.id}
              id={`painel-${s.id}`}
              role="tabpanel"
              aria-labelledby={`aba-${s.id}`}
              hidden={!sel}
              className="mt-8 grid gap-8 lg:grid-cols-12"
            >
              <M.figure
                key={sel ? `${s.id}-on` : s.id}
                initial={mexeu ? { opacity: 0, clipPath: "inset(0 0 12% 0)" } : false}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative lg:col-span-5"
              >
                <img
                  src={cld(s.foto, { w: 720, h: 820 })}
                  width="720"
                  height="820"
                  loading="lazy"
                  alt={s.legenda}
                  className="aspect-[4/3] w-full rounded-[24px] object-cover lg:aspect-[72/82]"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 rounded-b-[24px] bg-gradient-to-t from-aco/85 to-transparent p-6 pt-16 text-fibra">
                  <p className="titulo-md">{s.nome}</p>
                  <p className="mt-1.5 max-w-sm text-[0.95rem] text-fibra/80">{s.frase}</p>
                </figcaption>
              </M.figure>

              <ul className="divide-y divide-linha border-y border-linha lg:col-span-7">
                {lista.map((sv, i) => {
                  const Icone = ICONES_SERVICO[sv.icon] || Corda;
                  return (
                    <M.li
                      key={sv.id}
                      initial={mexeu ? { opacity: 0, y: 10 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * i, duration: 0.35 }}
                      className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-nevoa text-aco transition-colors group-hover:bg-epi">
                        <Icone size={26} />
                      </span>
                      <div>
                        <h3 className="titulo text-[1.15rem] leading-tight sm:text-[1.25rem]">{sv.service}</h3>
                        <p className="mt-1.5 text-[0.97rem] text-concreto">{sv.descricao}</p>
                      </div>
                      <a
                        href={sv.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Pedir orçamento de ${sv.service} no WhatsApp`}
                        className="col-start-2 inline-flex items-center gap-1.5 justify-self-start rounded-full border border-aco/20 px-4 py-2 text-[0.9rem] font-semibold transition-colors hover:border-aco hover:bg-aco hover:text-fibra sm:col-start-3"
                      >
                        Orçamento
                        <SetaDiag size={16} />
                      </a>
                    </M.li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Servicos;
