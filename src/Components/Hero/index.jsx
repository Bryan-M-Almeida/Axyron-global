import { cld, srcset } from "../../lib/img";
import { FOTO_HERO, linkWhats } from "../../Data/empresa";
import { WhatsApp, Seta, Logo } from "../Icones";
import { empresa } from "../../Data/empresa";

// Momento de abertura (CSS puro, funciona já no HTML pré-renderizado):
// a corda desce, o título sobe linha a linha e a foto se revela de cima para baixo.
const LINHAS = ["Onde o andaime", "não chega,", "a gente desce", "de corda."];

const CREDENCIAIS = [
  ["IRATA N3", "acesso por cordas"],
  ["GWO", "padrão da indústria eólica"],
  ["20+ anos", "em campo"],
  ["0 acidentes", "com afastamento"],
];

const Hero = () => (
  <section id="inicio" className="relative overflow-hidden pt-6 sm:pt-8">
    {/* topo sem barra fixa: a navegação é a corda */}
    <div className="container-site entrar flex items-center justify-between gap-4" style={{ "--d": "0s" }}>
      <Logo className="lg:[&>svg]:hidden" />
      <p className="hidden text-right text-[0.9rem] text-concreto sm:block">
        {empresa.sede}
        <br />
        Atendimento no Brasil e no exterior
      </p>
    </div>

    <div className="container-site mt-12 grid items-end gap-10 sm:mt-16 md:grid-cols-12 md:gap-8 lg:mt-20">
      <div className="md:col-span-7 lg:pb-10">
        <p className="rotulo entrar mb-6 text-concreto" style={{ "--d": "0.15s" }}>
          Acesso por cordas em torres eólicas, petróleo e gás
        </p>
        <h1 className="titulo-xl">
          {LINHAS.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]">
              <span className="subir block" style={{ "--d": `${0.25 + i * 0.09}s` }}>
                {l}
              </span>
            </span>
          ))}
        </h1>
        <p className="texto entrar mt-7 text-[1.08rem] sm:text-[1.15rem]" style={{ "--d": "0.7s" }}>
          Reparo de pás e torres eólicas, inspeção em plataformas de petróleo e gás e manutenção
          industrial em altura, com técnicos IRATA N3 e GWO. Mais de 20 anos de campo no Brasil, Chile, Argentina, Suécia e Grécia.
        </p>
        <div className="entrar mt-9 flex flex-col gap-3 sm:flex-row md:flex-col md:items-start xl:flex-row" style={{ "--d": "0.8s" }}>
          <a
            href={linkWhats("Olá, gostaria de solicitar um orçamento.")}
            target="_blank"
            rel="noopener noreferrer"
            className="botao-epi"
          >
            <WhatsApp size={20} />
            Orçamento pelo WhatsApp
          </a>
          <a href="#servicos" className="botao-linha">
            Ver serviços
            <Seta size={18} />
          </a>
        </div>
      </div>

      <figure className="relative md:col-span-5">
        <div className="revelar relative aspect-[4/5] overflow-hidden rounded-[28px] bg-aco-2 sm:aspect-[4/3] md:aspect-[4/5.2]">
          <img
            src={cld(FOTO_HERO, { w: 900, h: 1150 })}
            srcSet={srcset(FOTO_HERO, [480, 720, 900, 1200], 1.28)}
            sizes="(min-width: 768px) 40vw, 100vw"
            width="900"
            height="1150"
            alt="Técnico da Axyron suspenso por cordas durante reparo de pá eólica"
            fetchPriority="high"
            className="zoom-lento h-full w-full object-cover"
          />
        </div>
        <figcaption
          className="entrar absolute -bottom-4 left-5 rounded-2xl bg-aco px-4 py-3 text-fibra shadow-xl sm:left-auto sm:right-6"
          style={{ "--d": "1.1s" }}
        >
          <span className="rotulo block text-epi">Blade repair</span>
          <span className="text-[0.92rem] text-fibra/80">Vestas, Chile, 2023</span>
        </figcaption>
      </figure>
    </div>

    <div className="container-site mt-16 lg:mt-20">
      <ul className="entrar grid grid-cols-2 border-t border-linha sm:grid-cols-4" style={{ "--d": "1s" }}>
        {CREDENCIAIS.map(([forte, fraco], i) => (
          <li
            key={forte}
            className={`py-6 pr-4 ${i % 2 ? "pl-5 sm:pl-6" : ""} ${i > 0 ? "sm:border-l sm:border-linha sm:pl-6" : ""} ${
              i % 2 ? "border-l border-linha" : ""
            }`}
          >
            <strong className="titulo block text-[1.3rem] lg:text-[1.6rem]">{forte}</strong>
            <span className="text-[0.93rem] text-concreto">{fraco}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Hero;
