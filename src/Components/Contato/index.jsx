import { useState } from "react";
import { AnimatePresence, m as M } from "motion/react";
import { empresa, linkWhats } from "../../Data/empresa";
import { WhatsApp, Telefone, Email, Pin, Check } from "../Icones";

const ASSUNTOS = [
  "Orçamento: setor eólico",
  "Orçamento: petróleo e gás / offshore",
  "Orçamento: siderurgia",
  "Orçamento: serviços industriais",
  "Parceria técnica",
  "Trabalhe conosco",
  "Outro assunto",
];

const VAZIO = { nome: "", email: "", empresa: "", assunto: "", mensagem: "" };

const Campo = ({ id, rotulo, erro, children }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-[0.9rem] font-semibold">
      {rotulo}
    </label>
    {children}
    {erro && (
      <p id={`${id}-erro`} className="mt-1.5 text-[0.85rem] font-semibold text-epi-2">
        {erro}
      </p>
    )}
  </div>
);

const entrada =
  "w-full rounded-xl border border-linha bg-fibra px-4 py-3 outline-none transition-colors placeholder:text-concreto/70 focus:border-aco aria-[invalid=true]:border-epi-2";

const Contato = () => {
  const [dados, setDados] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [mapa, setMapa] = useState(false);

  const mudar = (campo) => (e) => {
    setDados((d) => ({ ...d, [campo]: e.target.value }));
    if (erros[campo]) setErros((x) => ({ ...x, [campo]: undefined }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const novos = {};
    if (!dados.nome.trim()) novos.nome = "Escreva seu nome.";
    if (!/^\S+@\S+\.\S+$/.test(dados.email)) novos.email = "Escreva um e-mail válido, como nome@empresa.com.";
    if (!dados.empresa.trim()) novos.empresa = "Escreva o nome da empresa.";
    if (!dados.assunto) novos.assunto = "Escolha um assunto.";
    if (!dados.mensagem.trim()) novos.mensagem = "Conte rapidamente o que precisa.";
    setErros(novos);
    if (Object.keys(novos).length) {
      document.getElementById(Object.keys(novos)[0])?.focus();
      return;
    }
    const texto = `Olá! Vim pelo site da Axyron Global.

Nome: ${dados.nome}
E-mail: ${dados.email}
Empresa: ${dados.empresa}
Assunto: ${dados.assunto}

${dados.mensagem}`;
    window.open(linkWhats(texto), "_blank", "noopener");
    setDados(VAZIO);
    setEnviado(true);
  };

  const props = (campo) => ({
    id: campo,
    value: dados[campo],
    onChange: mudar(campo),
    "aria-invalid": !!erros[campo],
    "aria-describedby": erros[campo] ? `${campo}-erro` : undefined,
    className: entrada,
  });

  const { endereco: end } = empresa;

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="py-24 sm:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contato-titulo" className="titulo-lg">
            Conte o que precisa de reparo
          </h2>
          <p className="texto mt-5">
            Atendemos em todo o Brasil e no exterior. O orçamento sai depois de uma análise técnica do
            escopo, dos riscos e da logística, sem valor genérico.
          </p>

          <ul className="mt-10 space-y-5">
            <li>
              <a href={linkWhats()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-epi text-aco">
                  <WhatsApp size={22} />
                </span>
                <span>
                  <span className="block text-[0.85rem] text-concreto">WhatsApp, resposta mais rápida</span>
                  <span className="font-semibold group-hover:underline">{empresa.whatsappTexto}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`tel:${empresa.telefone.replace(/\D/g, "")}`} className="group flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-fibra">
                  <Telefone size={20} />
                </span>
                <span>
                  <span className="block text-[0.85rem] text-concreto">Telefone</span>
                  <span className="font-semibold group-hover:underline">{empresa.telefone}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${empresa.email}`} className="group flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-fibra">
                  <Email size={20} />
                </span>
                <span>
                  <span className="block text-[0.85rem] text-concreto">E-mail</span>
                  <span className="font-semibold group-hover:underline">{empresa.email}</span>
                </span>
              </a>
            </li>
            <li className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-fibra">
                <Pin size={20} />
              </span>
              <address className="not-italic">
                <span className="block text-[0.85rem] text-concreto">Sede</span>
                <span className="font-semibold">
                  {end.rua && (
                    <>
                      {end.rua}
                      <br />
                    </>
                  )}
                  {end.bairro}, {end.distrito}
                  <br />
                  {end.cidade} ({end.uf}){end.cep && `, CEP ${end.cep}`}
                </span>
              </address>
            </li>
          </ul>

          <div className="mt-10 overflow-hidden rounded-[22px] bg-fibra">
            {mapa ? (
              <iframe
                src={empresa.mapa}
                title="Mapa da sede da Axyron Global em Unamar, Tamoios (Cabo Frio, RJ)"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setMapa(true)}
                className="flex h-40 w-full items-center justify-center gap-2 font-semibold text-aco/80 hover:text-aco"
              >
                <Pin size={20} />
                Ver a sede no mapa
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <form noValidate onSubmit={enviar} className="rounded-[28px] bg-fibra p-6 sm:p-10">
            <h3 className="titulo-md">Pedido de orçamento</h3>
            <p className="mt-2 text-[0.95rem] text-concreto">
              Ao enviar, o WhatsApp abre com a mensagem pronta. É só confirmar.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Campo id="nome" rotulo="Nome completo" erro={erros.nome}>
                <input {...props("nome")} type="text" autoComplete="name" placeholder="Seu nome" />
              </Campo>
              <Campo id="email" rotulo="E-mail" erro={erros.email}>
                <input {...props("email")} type="email" autoComplete="email" placeholder="nome@empresa.com" />
              </Campo>
              <Campo id="empresa" rotulo="Empresa" erro={erros.empresa}>
                <input {...props("empresa")} type="text" autoComplete="organization" placeholder="Nome da empresa" />
              </Campo>
              <Campo id="assunto" rotulo="Assunto" erro={erros.assunto}>
                <select {...props("assunto")}>
                  <option value="" disabled>
                    Escolha um assunto
                  </option>
                  {ASSUNTOS.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </Campo>
              <div className="sm:col-span-2">
                <Campo id="mensagem" rotulo="O que precisa ser feito?" erro={erros.mensagem}>
                  <textarea
                    {...props("mensagem")}
                    rows={5}
                    placeholder="Ex.: reparo de bordo de ataque em 12 pás, parque em operação no Ceará, previsão para março."
                  />
                </Campo>
              </div>
            </div>
            <button type="submit" className="botao-epi mt-8 w-full sm:w-auto">
              <WhatsApp size={20} />
              Enviar pelo WhatsApp
            </button>
            <AnimatePresence>
              {enviado && (
                <M.p
                  role="status"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-center gap-2 font-semibold"
                >
                  <Check size={18} className="text-epi-2" />
                  Mensagem pronta no WhatsApp. Confirme o envio por lá.
                </M.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contato;
