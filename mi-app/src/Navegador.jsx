// MISION 5 - PIXEL PERFECT / HUGO COBOS GUTIERREZ INSO3ºB

import { useState } from "react";

function Navegador() {

// Funcion que cambia a modo dark (oscuro)
  const [oscuro, setOscuro] = useState(false);

  function cambiarTema() {
    const nuevoTema = !oscuro;
    setOscuro(nuevoTema);
    document.documentElement.classList.toggle("dark", nuevoTema);
  }

  return (
    <header className="bg-zelda-beige shadow-sm dark:bg-zelda-dark">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        {/* mx-auto centra horizonalmente */}
        {/* justify-between deja espacio entre los elementos */}

        <a href="#inicio" className="text-xl font-bold text-zelda-green dark:text-zelda-yellow"> 
          BOTW
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {/* hidden para ocultar los enlaces en movil */}
          {/* md:flex los muestra en pantallas grandes */}
          <a href="#inicio" className="hover:text-zelda-green dark:hover:text-zelda-yellow">
            Inicio
          </a>

          <a href="#juego" className="hover:text-zelda-green dark:hover:text-zelda-yellow">
            El juego
          </a>

          <a href="#experiencia" className="hover:text-zelda-green dark:hover:text-zelda-yellow">
            Experiencia
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={cambiarTema}
            className="hidden rounded-lg bg-zelda-green px-4 py-2 text-sm text-white hover:bg-zelda-dark md:flex"
          >
            {oscuro ? "Modo claro" : "Modo oscuro"}
          </button>

          <a
            href="#descubrir"
            className="hidden rounded-lg bg-zelda-green px-4 py-2 text-sm text-white hover:bg-zelda-dark md:flex"
          >
            Descubrir
          </a>
        </div>

      </nav>
    </header>
  );
}

export default Navegador;