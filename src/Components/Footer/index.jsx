import { lazy, Suspense, useState } from "react";
import { empresa, linkWhats } from "../../Data/empresa";
import { LINKS } from "../../Data/navegacao";
import { Logo, WhatsApp, LinkedIn, Instagram, Facebook, YouTube } from "../Icones";

// Os textos legais só carregam quando alguém abre.
const MODAIS = {
  termos: lazy(() => import("../TermModal")),
  privacidade: lazy(() => import("../PrivacyModal")),
  hse: lazy(() => import("../HSEModal")),
  certificacoes: lazy(() => import("../CertificationsModal")),
  cookies: lazy(() => import("../CookiesPolicyModal")),
};

const REDES = [
  ["linkedin", LinkedIn, "LinkedIn"],
  ["instagram", Instagram, "Instagram"],
  ["facebook", Facebook, "Facebook"],
  ["youtube", YouTube, "YouTube"],
];

const Footer = () => {
  const [modal, setModal] = useState(null);
  const Modal = modal ? MODAIS[modal] : null;
  const botao = (id, texto) => (
    <button type="button" onClick={() => setModal(id)} className="text-left text-fibra/70 hover:text-fibra">
      {texto}
    </button>
  );
  const redes = REDES.filter(([k]) => empresa.redes[k]);

  return (
    <footer className="relative bg-aco text-fibra">
      <div className="container-site grid gap-12 pb-12 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo claro />
          <p className="mt-6 max-w-sm text-fibra/65">
            Reparo de pás eólicas, acesso por cordas e manutenção industrial em altura, no Brasil e no
            exterior.
          </p>
          <a
            href={linkWhats("Olá, gostaria de solicitar um orçamento.")}
            target="_blank"
            rel="noopener noreferrer"
            className="botao-epi mt-8"
          >
            <WhatsApp size={20} />
            Pedir orçamento
          </a>
          {redes.length > 0 && (
            <div className="mt-8 flex gap-3">
              {redes.map((rede) => {
                const [k, Icone, nome] = rede;
                return (
                  <a
                    key={k}
                    href={empresa.redes[k]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={nome}
                    className="grid h-11 w-11 place-items-center rounded-full border border-fibra/20 hover:border-fibra"
                  >
                    <Icone size={20} />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <nav aria-label="Rodapé" className="grid grid-cols-2 gap-8 sm:grid-cols-[1fr_1fr_1.35fr] lg:col-span-7">
          <div>
            <h2 className="rotulo text-fibra/45">Site</h2>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-fibra/70 hover:text-fibra">
                    {l.rotulo}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="text-fibra/70 hover:text-fibra">
                  Perguntas frequentes
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="rotulo text-fibra/45">Documentos</h2>
            <ul className="mt-4 space-y-2.5">
              <li>{botao("certificacoes", "Certificações")}</li>
              <li>{botao("hse", "Compromisso de HSE")}</li>
              <li>{botao("privacidade", "Política de privacidade")}</li>
              <li>{botao("termos", "Termos de uso")}</li>
              <li>{botao("cookies", "Política de cookies")}</li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="rotulo text-fibra/45">Contato</h2>
            <ul className="mt-4 space-y-2.5 text-fibra/70">
              <li>
                <a href={linkWhats()} target="_blank" rel="noopener noreferrer" className="hover:text-fibra">
                  {empresa.whatsappTexto}
                </a>
              </li>
              <li>
                <a href={`mailto:${empresa.email}`} className="hover:text-fibra">
                  {empresa.email}
                </a>
              </li>
              <li>
                {empresa.sede}
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="container-site flex flex-col gap-2 border-t border-fibra/10 pb-28 pt-6 lg:pb-6 text-[0.85rem] text-fibra/50 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {empresa.nome}. CNPJ {empresa.cnpj}.
        </p>
        <p>Desenvolvido por Axyron Tech</p>
      </div>

      {Modal && (
        <Suspense fallback={null}>
          <Modal isOpen onClose={() => setModal(null)} />
        </Suspense>
      )}
    </footer>
  );
};

export default Footer;
