import { useEffect, useState } from "react";
import { AnimatePresence, m as M } from "motion/react";

const CHAVE = "axyron_cookie_consent";

// Aviso compacto no canto: não cobre o conteúdo no celular.
const AvisoCookies = () => {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(CHAVE)) {
      const t = setTimeout(() => setVisivel(true), 1800);
      return () => clearTimeout(t);
    }
  }, []);

  const decidir = (valor) => {
    localStorage.setItem(CHAVE, valor);
    setVisivel(false);
  };

  return (
    <AnimatePresence>
      {visivel && (
        <M.div
          role="region"
          aria-label="Aviso de cookies"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-[76px] left-3 right-3 z-40 flex flex-col gap-3 rounded-2xl bg-aco p-4 text-[0.9rem] text-fibra shadow-2xl sm:bottom-[84px] sm:left-auto sm:right-5 lg:bottom-5 lg:left-[92px] lg:right-auto sm:max-w-sm sm:p-5"
        >
          <p className="text-fibra/80">
            Usamos cookies de análise para entender como o site é usado, conforme a LGPD.
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => decidir("accepted")} className="rounded-full bg-fibra px-4 py-2 font-semibold text-aco">
              Aceitar
            </button>
            <button type="button" onClick={() => decidir("rejected")} className="rounded-full border border-fibra/25 px-4 py-2 font-semibold hover:border-fibra">
              Recusar
            </button>
          </div>
        </M.div>
      )}
    </AnimatePresence>
  );
};

export default AvisoCookies;
