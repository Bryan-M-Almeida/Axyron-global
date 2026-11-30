import { useCallback, useEffect, useRef, useState } from "react";

// Rolagem horizontal arrastando com o mouse (como no celular), com inércia.
// Devolve a ref do contêiner, o progresso (0–1), a fração visível e funções de navegação.
export function useArrastar() {
  const ref = useRef(null);
  const [estado, setEstado] = useState({ progresso: 0, visivel: 1, arrastando: false });

  const medir = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEstado((s) => ({
      ...s,
      progresso: max > 0 ? el.scrollLeft / max : 0,
      visivel: el.scrollWidth ? el.clientWidth / el.scrollWidth : 1,
    }));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inicioX = 0;
    let inicioScroll = 0;
    let ultimoX = 0;
    let ultimoT = 0;
    let velocidade = 0;
    let moveu = false;
    let inercia;
    let ativo = false;

    const baixo = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return; // no toque o navegador já rola sozinho
      cancelAnimationFrame(inercia);
      ativo = true;
      moveu = false;
      inicioX = ultimoX = e.clientX;
      inicioScroll = el.scrollLeft;
      ultimoT = performance.now();
      velocidade = 0;
    };
    const mover = (e) => {
      if (!ativo) return;
      const dx = e.clientX - inicioX;
      if (!moveu && Math.abs(dx) > 4) {
        moveu = true;
        el.setPointerCapture(e.pointerId);
        setEstado((s) => ({ ...s, arrastando: true }));
      }
      if (!moveu) return;
      el.scrollLeft = inicioScroll - dx;
      const agora = performance.now();
      velocidade = (e.clientX - ultimoX) / Math.max(1, agora - ultimoT);
      ultimoX = e.clientX;
      ultimoT = agora;
    };
    const soltar = (e) => {
      if (!ativo) return;
      ativo = false;
      if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
      setEstado((s) => ({ ...s, arrastando: false }));
      if (!moveu) return;
      // inércia: continua deslizando e desacelera
      let v = velocidade * 16;
      const passo = () => {
        el.scrollLeft -= v;
        v *= 0.94;
        if (Math.abs(v) > 0.4) inercia = requestAnimationFrame(passo);
      };
      inercia = requestAnimationFrame(passo);
    };
    // Depois de arrastar, não deixa o clique abrir links.
    const clique = (e) => {
      if (moveu) {
        e.preventDefault();
        e.stopPropagation();
        moveu = false;
      }
    };

    el.addEventListener("pointerdown", baixo);
    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerup", soltar);
    el.addEventListener("pointercancel", soltar);
    el.addEventListener("click", clique, true);
    el.addEventListener("scroll", medir, { passive: true });
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => {
      cancelAnimationFrame(inercia);
      el.removeEventListener("pointerdown", baixo);
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerup", soltar);
      el.removeEventListener("pointercancel", soltar);
      el.removeEventListener("click", clique, true);
      el.removeEventListener("scroll", medir);
      obs.disconnect();
    };
  }, [medir]);

  const irPara = useCallback((fracao) => {
    const el = ref.current;
    if (el) el.scrollTo({ left: fracao * (el.scrollWidth - el.clientWidth), behavior: "smooth" });
  }, []);

  const pagina = useCallback((direcao) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: direcao * el.clientWidth * 0.8, behavior: "smooth" });
  }, []);

  return { ref, ...estado, irPara, pagina };
}
