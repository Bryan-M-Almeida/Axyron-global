import projetos from "../../Data/projects.json";
import Trilho from "./Trilho";

// Linha do tempo real, montada a partir das obras.
// Obras seguidas no mesmo lugar viram um período só (ex.: 2015–2018, Rio de Janeiro).
const nomeEmpresa = (e) => (e === "Empresa local" ? null : e);
const minuscula = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const EXTENSO = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];

function paradas() {
  const lista = [];
  for (const p of [...projetos].sort((a, b) => a.ano - b.ano)) {
    const local = p.local.replace(", Brasil", "");
    const ultima = lista[lista.length - 1];
    if (ultima && ultima.local === local) {
      ultima.fim = p.ano;
      if (!ultima.atividades.includes(p.titulo)) ultima.atividades.push(p.titulo);
      ultima.empresa ||= nomeEmpresa(p.empresa);
      continue;
    }
    lista.push({ inicio: p.ano, fim: p.ano, local, atividades: [p.titulo], empresa: nomeEmpresa(p.empresa) });
  }
  return lista.map((x) => ({
    ...x,
    ano: x.fim > x.inicio ? `${x.inicio}–${String(x.fim).slice(2)}` : String(x.inicio),
    atividade: x.atividades.map((t, i) => (i ? minuscula(t) : t)).join(", "),
  }));
}

const Rota = () => {
  const lista = paradas();
  const paises = new Set(projetos.map((p) => p.local.split(", ").pop())).size;
  return (
    <section id="trajetoria" aria-labelledby="rota-titulo" className="py-20 sm:py-28 lg:py-32">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="rota-titulo" className="titulo-lg lg:col-span-7">
            Dez anos de obras, em {EXTENSO[paises] || paises} países
          </h2>
          <p className="texto lg:col-span-5">
            Do primeiro acesso por cordas em plataformas de petróleo e gás no Rio de Janeiro às torres
            eólicas da Suécia e da Grécia, contratados por empresas como Muehlhan e Vestas. Arraste
            para ver a trajetória.
          </p>
        </div>

        <div className="mt-12 sm:mt-14">
          <Trilho rotulo="Linha do tempo das obras">
        <ol className="relative flex min-w-max">
          {lista.map((p, i) => (
            <li key={`${p.inicio}-${p.local}`} className="relative w-[220px] shrink-0 pr-6 sm:w-[260px]">
              {/* trecho da corda horizontal */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-[11px] h-[3px] ${i === lista.length - 1 ? "w-6" : "w-full"} corda-textura`}
              />
              <span aria-hidden="true" className="relative block h-[25px] w-[25px] rounded-full border-[3px] border-epi bg-nevoa" />
              <p className="titulo mt-5 text-[2rem] tabular-nums">{p.ano}</p>
              <p className="mt-1 font-semibold">{p.local}</p>
              <p className="mt-1 text-[0.95rem] text-concreto">
                {p.atividade}
                {p.empresa && <> para a {p.empresa}</>}
              </p>
            </li>
          ))}
        </ol>
          </Trilho>
        </div>
      </div>
    </section>
  );
};

export default Rota;
