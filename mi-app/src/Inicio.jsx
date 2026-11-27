// MISION 5 - PIXEL PERFECT / HUGO COBOS GUTIERREZ INSO3ºB

function Inicio() {
  return (
    <section
      id="inicio"
      className="flex items-center bg-zelda-green px-6 py-20 text-white"
    >
      <div className="mx-auto w-full animate-entrada max-w-7xl"> {/* Contenido centrado horzontalmente y intentando todo el ancho pero con un maximo de 7xl*/}
 
        <h1 className="max-w-3xl text-4xl font-bold md:text-6xl  text-zelda-yellow">  {/* md:text-6xl aumenta el tamaño de tetxo en pantallas grandes */}
          The Legend of Zelda: Breath of the Wild
        </h1>

        <p className="mt-6 max-w-xl leading-relaxed"> {/* mt = margin top */}
          Sin reino. Sin recuerdos. Tras un sueño de 100 años, lo único que le quedaba era... la esperanza.
        </p>

        <a
          href="#juego"
          className="mt-8 inline-block rounded-lg bg-zelda-yellow px-6 py-3 font-semibold text-zelda-dark-green hover:bg-white"
        >
          El juego
        </a>
      </div>

    </section>
  );
}

export default Inicio;