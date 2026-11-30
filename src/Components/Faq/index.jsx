import { useState } from "react";
import { AnimatePresence, m as M } from "motion/react";
import faq from "../../Data/faq.json";
import { Mais } from "../Icones";
import { linkWhats } from "../../Data/empresa";

const Faq = () => {
  const [aberto, setAberto] = useState(faq[0].id);

  return (
    <section id="faq" aria-labelledby="faq-titulo" className="bg-fibra py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="faq-titulo" className="titulo-lg">
              Perguntas frequentes
            </h2>
            <p className="texto mt-5">
              Certificações, normas, segurança e como funciona o orçamento. Não achou a sua?
            </p>
            <a
              href={linkWhats("Olá, tenho uma dúvida sobre os serviços da Axyron Global.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex font-semibold underline decoration-epi decoration-2 underline-offset-4"
            >
              Pergunte no WhatsApp
            </a>
          </div>
        </div>

        <div className="divide-y divide-linha border-y border-linha lg:col-span-8">
          {faq.map((f) => {
            const sel = aberto === f.id;
            return (
              <div key={f.id}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${f.id}`}
                    aria-expanded={sel}
                    aria-controls={`faq-r-${f.id}`}
                    onClick={() => setAberto(sel ? null : f.id)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left text-[1.08rem] font-semibold leading-snug"
                    style={{ fontVariationSettings: '"wdth" 106' }}
                  >
                    {f.pergunta}
                    <M.span
                      animate={{ rotate: sel ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${sel ? "bg-epi" : "bg-nevoa"}`}
                    >
                      <Mais size={17} />
                    </M.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {sel && (
                    <M.div
                      id={`faq-r-${f.id}`}
                      role="region"
                      aria-labelledby={`faq-q-${f.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[64ch] pb-6 pr-12 text-concreto">{f.resposta}</p>
                    </M.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
