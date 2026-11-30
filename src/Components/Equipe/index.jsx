import equipe from "../../Data/team.json";
import { cld } from "../../lib/img";
import { linkWhats } from "../../Data/empresa";
import { LinkedIn, WhatsApp } from "../Icones";

const Equipe = () => (
  <section id="equipe" aria-labelledby="equipe-titulo" className="bg-fibra py-24 sm:py-32">
    <div className="container-site">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="equipe-titulo" className="titulo-lg lg:col-span-6">
          Quem lidera a operação
        </h2>
        <p className="texto lg:col-span-6">
          Dois técnicos de blade repair com mais de 20 anos no setor industrial cada, que montam e
          acompanham cada equipe em campo.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {equipe.map((p) => (
          <article key={p.id} className="group grid overflow-hidden rounded-[28px] bg-nevoa sm:grid-cols-[0.9fr_1.1fr] md:grid-cols-1 xl:grid-cols-[0.9fr_1.1fr]">
            <img
              src={cld(p.imagem, { w: 520, h: 640, g: "face" })}
              width="520"
              height="640"
              loading="lazy"
              alt={`${p.nome}, ${p.cargo.toLowerCase()} da Axyron Global`}
              className="aspect-[4/3] h-full w-full object-cover sm:aspect-auto md:aspect-[4/3] xl:aspect-auto"
            />
            <div className="flex flex-col p-7 sm:p-8">
              <p className="rotulo text-concreto">{p.cargo}</p>
              <h3 className="titulo mt-1 text-[1.9rem]">{p.nome}</h3>
              <p className="mt-4 text-[0.98rem] text-concreto">{p.descricao}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Certificações">
                {p.certificacao.map((c) => (
                  <li key={c} className="rounded-full border border-aco/15 px-3 py-1 text-[0.82rem] font-semibold">
                    {c}
                  </li>
                ))}
              </ul>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-7 font-semibold underline decoration-epi decoration-2 underline-offset-4 hover:decoration-aco"
              >
                <LinkedIn size={20} />
                Ver perfil no LinkedIn
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-6 rounded-[28px] bg-aco p-8 text-fibra sm:p-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="titulo-md">Você é técnico IRATA ou GWO?</h3>
          <p className="mt-2 max-w-xl text-fibra/70">
            A equipe cresce a cada temporada. Mande seu currículo e suas certificações pelo WhatsApp.
          </p>
        </div>
        <a
          href={linkWhats("Olá! Sou técnico e gostaria de enviar meu currículo para a Axyron Global.")}
          target="_blank"
          rel="noopener noreferrer"
          className="botao-epi shrink-0"
        >
          <WhatsApp size={20} />
          Enviar currículo
        </a>
      </div>
    </div>
  </section>
);

export default Equipe;
