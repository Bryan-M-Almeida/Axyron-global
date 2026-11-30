import { useRef } from "react";
import { useArrastar } from "../../lib/useArrastar";
import { Seta } from "../Icones";

// Faixa horizontal arrastável com barra de progresso laranja (também arrastável) e setas.
const Trilho = ({ children, rotulo }) => {
  const { ref, progresso, visivel, arrastando, irPara, pagina } = useArrastar();
  const trilho = useRef(null);
  const precisa = visivel < 0.999;

  const arrastarBarra = (e) => {
    const t = trilho.current;
    if (!t) return;
    const r = t.getBoundingClientRect();
    const largura = r.width * visivel;
    const mover = (ev) => {
      const x = ev.clientX - r.left - largura / 2;
      const max = r.width - largura;
      const el = ref.current;
      if (el && max > 0) el.scrollLeft = Math.min(1, Math.max(0, x / max)) * (el.scrollWidth - el.clientWidth);
    };
    mover(e);
    const soltar = () => {
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerup", soltar);
    };
    window.addEventListener("pointermove", mover);
    window.addEventListener("pointerup", soltar);
  };

  return (
    <div>
      <div
        ref={ref}
        role="region"
        aria-label={rotulo}
        tabIndex={0}
        className={`sem-barra -mx-1 overflow-x-auto overscroll-x-contain px-1 pb-2 select-none ${
          arrastando ? "cursor-arrastando" : "cursor-arrastar"
        }`}
      >
        {children}
      </div>

      {precisa && (
        <div className="mt-8 flex items-center gap-4">
          <div
            ref={trilho}
            onPointerDown={arrastarBarra}
            className="relative h-2 flex-1 touch-none rounded-full bg-linha/70"
            role="scrollbar"
            aria-controls={undefined}
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progresso * 100)}
            aria-label="Posição na linha do tempo"
          >
            <span
              className="corda-textura absolute top-0 h-full rounded-full"
              style={{ width: `${visivel * 100}%`, left: `${progresso * (1 - visivel) * 100}%` }}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => pagina(-1)}
              disabled={progresso <= 0.001}
              aria-label="Voltar na linha do tempo"
              className="grid h-11 w-11 place-items-center rounded-full border border-aco/20 transition-colors hover:border-epi hover:bg-epi disabled:opacity-30 disabled:hover:border-aco/20 disabled:hover:bg-transparent"
            >
              <Seta size={18} className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => pagina(1)}
              disabled={progresso >= 0.999}
              aria-label="Avançar na linha do tempo"
              className="grid h-11 w-11 place-items-center rounded-full border border-aco/20 transition-colors hover:border-epi hover:bg-epi disabled:opacity-30 disabled:hover:border-aco/20 disabled:hover:bg-transparent"
            >
              <Seta size={18} />
            </button>
            <button type="button" className="sr-only" onClick={() => irPara(0)}>
              Voltar ao início da linha do tempo
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trilho;
