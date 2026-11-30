import { useEffect, useState } from "react";
import { AnimatePresence, m as M, useScroll, useSpring, useTransform, useMotionValueEvent } from "motion/react";
import { SECOES } from "../../Data/navegacao";
import { linkWhats } from "../../Data/empresa";
import { Marca, WhatsApp, Menu, Fechar } from "../Icones";

// A corda é a navegação do site: a página é uma descida de 120 m até o solo.
// Cada seção é um nó na corda; o mosquetão acompanha a rolagem.
const ALTURA = 120;
const POS_INICIAIS = SECOES.map((_, i) => i / (SECOES.length - 1));

// Posição de cada seção na corda (0 a 1), igual à fração de rolagem em que ela chega ao topo.
function medirPosicoes() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (max <= 0) return POS_INICIAIS;
  return SECOES.map((s) => {
    const el = document.getElementById(s.id);
    return el ? Math.min(1, Math.max(0, (el.getBoundingClientRect().top + window.scrollY) / max)) : 0;
  });
}

function useSecaoAtual() {
  const [atual, setAtual] = useState(0);
  const [posicoes, setPosicoes] = useState(POS_INICIAIS);

  useEffect(() => {
    let quadro;
    const atualizar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        setPosicoes(medirPosicoes());
        const linha = window.innerHeight * 0.4;
        let i = 0;
        SECOES.forEach((s, j) => {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top <= linha) i = j;
        });
        setAtual(i);
      });
    };
    atualizar();
    const obs = new ResizeObserver(atualizar);
    obs.observe(document.body);
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      cancelAnimationFrame(quadro);
      obs.disconnect();
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  return { atual, posicoes };
}

/* ---------- computador: corda lateral ---------- */
function CordaLateral({ atual, posicoes }) {
  const { scrollYProgress } = useScroll();
  const suave = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const topo = useTransform(suave, [0, 1], ["0%", "100%"]);
  const [metros, setMetros] = useState(ALTURA);
  useMotionValueEvent(suave, "change", (v) => setMetros(Math.max(0, Math.round(ALTURA * (1 - v)))));

  return (
    <nav aria-label="Seções do site" className="group/corda fixed bottom-0 left-0 top-0 z-40 hidden w-[76px] flex-col items-center py-6 lg:flex">
      {/* fundo que aparece com os rótulos, para não brigar com o conteúdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-72 bg-gradient-to-r from-nevoa from-40% via-nevoa/85 to-transparent opacity-0 transition-opacity duration-300 group-has-[:focus-visible]/corda:opacity-100 group-hover/corda:opacity-100"
      />
      <a href="#inicio" aria-label="Axyron Global, voltar ao início" className="shrink-0 rounded-full bg-fibra p-1 shadow-[0_2px_10px_rgba(20,34,44,.15)]">
        <Marca size={38} className="text-aco" />
      </a>

      <div className="relative my-4 w-full flex-1">
        <div className="corda-textura corda-descer absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded-full" />

        <ol className="absolute inset-0">
          {SECOES.map((s, i) => {
            const ativo = i === atual;
            return (
              <li key={s.id} className="absolute left-1/2" style={{ top: `${posicoes[i] * 100}%` }}>
                <a
                  href={`#${s.id}`}
                  aria-current={ativo ? "location" : undefined}
                  className="group/no absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center p-1.5"
                >
                  <span
                    className={`block h-3 w-3 rounded-full border-2 transition-colors ${
                      ativo ? "border-epi bg-epi" : "border-aco bg-fibra group-hover/no:border-epi"
                    }`}
                  />
                  <span
                    className="pointer-events-none absolute left-7 -translate-x-1 whitespace-nowrap rounded-full bg-aco px-3 py-1 text-[0.8rem] font-semibold text-fibra opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-hover/no:bg-epi group-hover/no:text-aco group-hover/corda:pointer-events-auto group-hover/corda:translate-x-0 group-hover/corda:opacity-100 group-has-[:focus-visible]/corda:translate-x-0 group-has-[:focus-visible]/corda:opacity-100"
                    style={{ fontVariationSettings: '"wdth" 110' }}
                  >
                    {s.rotulo}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>

        {/* mosquetão + seção atual + altura */}
        <M.div aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: topo }}>
          <svg width="20" height="30" viewBox="0 0 19 28" className="drop-shadow">
            <rect x="2" y="2" width="15" height="24" rx="7.5" fill="var(--color-nevoa)" stroke="var(--color-aco)" strokeWidth="2.4" />
            <path d="M17 9l-5 8" stroke="var(--color-aco)" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <span
            className="absolute left-8 top-1/2 flex -translate-y-1/2 items-baseline gap-1.5 whitespace-nowrap rounded-full bg-epi px-2.5 py-1 text-[0.75rem] font-bold text-aco transition-opacity group-hover/corda:opacity-0"
            style={{ fontVariationSettings: '"wdth" 110' }}
          >
            {SECOES[atual].rotulo}
            <span className="font-semibold tabular-nums opacity-70">{metros > 0 ? `${metros} m` : "solo"}</span>
          </span>
        </M.div>
      </div>

      <a
        href={linkWhats("Olá, gostaria de solicitar um orçamento.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir orçamento pelo WhatsApp"
        title="Pedir orçamento pelo WhatsApp"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-epi text-aco shadow-lg transition-transform hover:scale-105"
      >
        <WhatsApp size={22} />
      </a>
    </nav>
  );
}

/* ---------- celular e tablet: barra flutuante + menu em corda ---------- */
function CordaCelular({ atual }) {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <div className="lg:hidden">
      <AnimatePresence>
        {aberto && (
          <M.nav
            id="menu-celular"
            aria-label="Seções do site"
            className="fixed inset-0 z-40 overflow-y-auto bg-aco px-6 pb-32 pt-10 text-fibra"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-fibra p-1">
                <Marca size={32} className="text-aco" />
              </span>
              <span className="titulo text-lg">Axyron Global</span>
            </div>
            <ol className="relative mt-8 pl-8">
              <span aria-hidden="true" className="corda-textura absolute bottom-4 left-[7px] top-4 w-[3px] rounded-full" />
              {SECOES.map((s, i) => (
                <M.li key={s.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.035 }}>
                  <a href={`#${s.id}`} onClick={() => setAberto(false)} className="relative flex items-center py-3">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-8 h-[17px] w-[17px] rounded-full border-[3px] border-epi ${i === atual ? "bg-epi" : "bg-aco"}`}
                    />
                    <span className={`titulo text-[1.6rem] sm:text-[2rem] ${i === atual ? "text-epi" : ""}`}>{s.rotulo}</span>
                  </a>
                </M.li>
              ))}
            </ol>
          </M.nav>
        )}
      </AnimatePresence>

      {/* barra flutuante */}
      <div className="fixed inset-x-3 bottom-3 z-50 flex items-center gap-2 rounded-full bg-aco p-1.5 pl-2 text-fibra shadow-[0_10px_30px_rgba(20,34,44,.35)] sm:inset-x-auto sm:left-1/2 sm:w-[420px] sm:-translate-x-1/2">
        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-controls="menu-celular"
          aria-label={aberto ? "Fechar menu" : "Abrir menu de seções"}
          className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full px-3 text-left font-semibold"
          style={{ fontVariationSettings: '"wdth" 108' }}
        >
          {aberto ? <Fechar size={20} /> : <Menu size={20} />}
          <span className="truncate">{aberto ? "Fechar" : SECOES[atual].rotulo}</span>
        </button>
        <a
          href={linkWhats("Olá, gostaria de solicitar um orçamento.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-epi px-4 font-semibold text-aco"
          style={{ fontVariationSettings: '"wdth" 108' }}
        >
          <WhatsApp size={19} />
          Orçamento
        </a>
      </div>
    </div>
  );
}

const Corda = () => {
  const { atual, posicoes } = useSecaoAtual();
  return (
    <>
      <CordaLateral atual={atual} posicoes={posicoes} />
      <CordaCelular atual={atual} />
    </>
  );
};

export default Corda;
