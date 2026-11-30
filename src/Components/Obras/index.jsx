import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, m as M } from "motion/react";
import projetos from "../../Data/projects.json";
import galeria from "../../Data/gallery.json";
import { cld, srcset } from "../../lib/img";
import { Fechar, Seta, Ampliar, Mais } from "../Icones";

const empresa = (e) => (e === "Empresa local" ? null : e === "Muehlham" ? "Muehlhan" : e);

const OBRAS = projetos.map((p) => ({
  id: `p${p.id}`,
  url: p.imagem,
  titulo: p.titulo,
  setor: p.setor[0],
  detalhe: [empresa(p.empresa), p.local, p.ano].filter(Boolean).join(", "),
}));

// Fotos da galeria que não repetem as das obras.
const urlsObras = new Set(projetos.map((p) => p.imagem));
const CAMPO = galeria
  .filter((g) => !urlsObras.has(g.url))
  .map((g) => ({ id: `g${g.id}`, url: g.url, titulo: g.title, detalhe: g.desc }));

const FILTROS = ["Todos", "Eólico", "Petróleo e gás", "Siderúrgica"];
const ROTULO = { Siderúrgica: "Siderurgia" };

function Visualizador({ lista, indice, aoFechar, aoMudar }) {
  const item = lista[indice];
  const ir = useCallback((d) => aoMudar((indice + d + lista.length) % lista.length), [indice, lista.length, aoMudar]);

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === "Escape") aoFechar();
      if (e.key === "ArrowRight") ir(1);
      if (e.key === "ArrowLeft") ir(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tecla);
    };
  }, [ir, aoFechar]);

  return (
    <M.div
      role="dialog"
      aria-modal="true"
      aria-label={item.titulo}
      className="fixed inset-0 z-50 flex flex-col bg-aco/96 text-fibra backdrop-blur"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={aoFechar}
    >
      <div className="flex items-center justify-between p-4 sm:p-6">
        <span className="tabular-nums text-fibra/60">
          {indice + 1} / {lista.length}
        </span>
        <button type="button" onClick={aoFechar} className="grid h-11 w-11 place-items-center rounded-full bg-fibra/10" aria-label="Fechar">
          <Fechar />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <M.img
            key={item.id}
            src={cld(item.url, { w: 1600 })}
            alt={item.titulo}
            className="max-h-full max-w-full rounded-xl object-contain"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        </AnimatePresence>
        <button type="button" onClick={() => ir(-1)} aria-label="Foto anterior" className="absolute left-2 grid h-12 w-12 place-items-center rounded-full bg-fibra/10 hover:bg-fibra/20 sm:left-6">
          <Seta className="rotate-180" />
        </button>
        <button type="button" onClick={() => ir(1)} aria-label="Próxima foto" className="absolute right-2 grid h-12 w-12 place-items-center rounded-full bg-fibra/10 hover:bg-fibra/20 sm:right-6">
          <Seta />
        </button>
      </div>
      <div className="p-5 text-center sm:p-8" onClick={(e) => e.stopPropagation()}>
        <p className="titulo-md">{item.titulo}</p>
        <p className="mx-auto mt-1 max-w-xl text-fibra/65">{item.detalhe}</p>
      </div>
    </M.div>
  );
}

const Foto = ({ item, grande, onAbrir }) => (
  <M.button
    layout
    type="button"
    onClick={onAbrir}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    className={`group relative overflow-hidden rounded-[20px] bg-aco-2 text-left ${grande ? "sm:col-span-2 sm:row-span-2" : ""}`}
  >
    <img
      src={cld(item.url, { w: grande ? 900 : 520, h: grande ? 900 : 520 })}
      srcSet={grande ? srcset(item.url, [520, 900], 1) : undefined}
      sizes={grande ? "(min-width: 640px) 50vw, 100vw" : undefined}
      width={grande ? 900 : 520}
      height={grande ? 900 : 520}
      loading="lazy"
      alt={item.titulo}
      className="aspect-square h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-corda)] group-hover:scale-[1.04]"
    />
    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-aco/90 via-aco/40 to-transparent p-4 pt-14 text-fibra">
      <span className="block font-semibold leading-tight" style={{ fontVariationSettings: '"wdth" 112' }}>
        {item.titulo}
      </span>
      <span className="mt-0.5 block text-[0.85rem] text-fibra/70">{item.detalhe}</span>
    </span>
    <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-aco/60 text-fibra opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
      <Ampliar size={16} />
    </span>
  </M.button>
);

const Obras = () => {
  const [filtro, setFiltro] = useState("Todos");
  const [mostrarCampo, setMostrarCampo] = useState(false);
  const [aberto, setAberto] = useState(null); // { lista, indice }

  const obras = filtro === "Todos" ? OBRAS : OBRAS.filter((o) => o.setor === filtro);
  const campo = mostrarCampo ? CAMPO : CAMPO.slice(0, 8);

  return (
    <section id="obras" aria-labelledby="obras-titulo" className="py-24 sm:py-32">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="obras-titulo" className="titulo-lg">
              Obras entregues
            </h2>
            <p className="texto mt-5">Fotos reais da equipe em campo. Toque em uma foto para ampliar.</p>
          </div>
          <div role="group" aria-label="Filtrar por setor" className="flex flex-wrap gap-2">
            {FILTROS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filtro === f}
                onClick={() => setFiltro(f)}
                className={`rounded-full border px-4 py-2 text-[0.92rem] font-semibold transition-colors ${
                  filtro === f ? "border-aco bg-aco text-fibra" : "border-aco/20 hover:border-aco"
                }`}
              >
                {ROTULO[f] || f}
                <span className="ml-1.5 tabular-nums opacity-55">
                  {f === "Todos" ? OBRAS.length : OBRAS.filter((o) => o.setor === f).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <M.div layout className="mt-10 grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {obras.map((o, i) => (
              <Foto key={o.id} item={o} grande={i === 0} onAbrir={() => setAberto({ lista: obras, indice: i })} />
            ))}
          </AnimatePresence>
        </M.div>

        <h3 className="titulo-md mt-20">Mais fotos de campo</h3>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <AnimatePresence initial={false}>
            {campo.map((c, i) => (
              <Foto key={c.id} item={c} onAbrir={() => setAberto({ lista: CAMPO, indice: i })} />
            ))}
          </AnimatePresence>
        </div>
        {!mostrarCampo && CAMPO.length > 8 && (
          <button type="button" onClick={() => setMostrarCampo(true)} className="botao-linha mt-8">
            <Mais size={18} />
            Ver mais {CAMPO.length - 8} fotos
          </button>
        )}
      </div>

      <AnimatePresence>
        {aberto && (
          <Visualizador
            lista={aberto.lista}
            indice={aberto.indice}
            aoFechar={() => setAberto(null)}
            aoMudar={(i) => setAberto((a) => ({ ...a, indice: i }))}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Obras;
