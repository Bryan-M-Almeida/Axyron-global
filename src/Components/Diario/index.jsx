import { useState } from "react";
import posts from "../../Data/posts.json";
import { LinkedIn, SetaDiag, Mais } from "../Icones";

// Publicações da equipe no LinkedIn. As imagens do LinkedIn expiram,
// então cada entrada vira um registro de diário com link para a publicação.
const autor = (url) =>
  url.includes("aramis") ? "Aramis" : url.includes("alan-cicero") ? "Alan Cícero" : "Equipe Axyron";

const LUGARES = [
  [/greece|grécia|greek/i, "Grécia"],
  [/chile/i, "Chile"],
  [/sweden|suécia/i, "Suécia"],
];
const lugar = (p) => {
  const txt = `${p.tittle} ${p.descricao} ${p.url}`;
  return LUGARES.find(([re]) => re.test(txt))?.[1];
};

const Diario = () => {
  const [todos, setTodos] = useState(false);
  const lista = todos ? posts : posts.slice(0, 6);

  return (
    <section id="diario" aria-labelledby="diario-titulo" className="py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="diario-titulo" className="titulo-lg">
              Diário de campo
            </h2>
            <p className="texto mt-5">
              O que a equipe publica no LinkedIn entre uma obra e outra: certificações renovadas,
              projetos concluídos e o dia a dia em altura.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol className="border-t border-linha">
            {lista.map((p) => {
              const [mes, ano] = p.data.split(", ");
              const onde = lugar(p);
              return (
                <li key={p.id} className="border-b border-linha">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[4.5rem_1fr_auto] items-start gap-4 py-6 sm:grid-cols-[6rem_1fr_auto] sm:gap-6"
                  >
                    <span className="leading-tight">
                      <span className="titulo block text-[1.35rem] tabular-nums">{ano}</span>
                      <span className="text-[0.85rem] capitalize text-concreto">{mes.toLowerCase()}</span>
                    </span>
                    <span>
                      <span className="block text-[1.1rem] font-semibold leading-snug transition-colors group-hover:text-epi-2" style={{ fontVariationSettings: '"wdth" 108' }}>
                        {p.tittle}
                      </span>
                      <span className="mt-1.5 block text-[0.96rem] text-concreto">{p.descricao}</span>
                      <span className="mt-3 flex items-center gap-2 text-[0.85rem] font-semibold text-aco/70">
                        <LinkedIn size={16} />
                        {autor(p.url)}
                        {onde && <span className="font-normal text-concreto">em {onde}</span>}
                      </span>
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-aco/15 transition-colors group-hover:border-aco group-hover:bg-aco group-hover:text-fibra">
                      <SetaDiag size={17} />
                      <span className="sr-only">Abrir publicação no LinkedIn</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
          {!todos && posts.length > 6 && (
            <button type="button" onClick={() => setTodos(true)} className="botao-linha mt-8">
              <Mais size={18} />
              Ver as {posts.length} publicações
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Diario;
