// MISION 5 - PIXEL PERFECT / HUGO COBOS GUTIERREZ INSO3ºB

import Navegador from "./Navegador";
import Inicio from "./Inicio";
import Juego from "./Juego";
import Fotos from "./Fotos";
import { Footer } from "./Footer";

function App() {
  return (
    <div>
      <Navegador />

      <main>
        <Inicio />
        <Juego />
        <Fotos />
      </main>

      <Footer />
    </div>
  );
}

export default App;