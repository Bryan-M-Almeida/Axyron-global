import { LazyMotion } from "motion/react";
import Corda from "./Components/Corda";
import Hero from "./Components/Hero";
import Rota from "./Components/Rota";
import Servicos from "./Components/Servicos";
import Seguranca from "./Components/Seguranca";
import Obras from "./Components/Obras";
import Equipe from "./Components/Equipe";
import Diario from "./Components/Diario";
import Faq from "./Components/Faq";
import Contato from "./Components/Contato";
import Footer from "./Components/Footer";
import AvisoCookies from "./Components/AvisoCookies";

const recursos = () => import("./lib/animacao.js").then((r) => r.default);

const App = () => (
  <LazyMotion features={recursos} strict>
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-aco focus:px-4 focus:py-2 focus:text-fibra"
    >
      Pular para o conteúdo
    </a>
    <Corda />
    <main id="conteudo">
      <Hero />
      <Rota />
      <Servicos />
      <Seguranca />
      <Obras />
      <Equipe />
      <Diario />
      <Faq />
      <Contato />
    </main>
    <Footer />
    <AvisoCookies />
  </LazyMotion>
);

export default App;
