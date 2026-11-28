// MISION 5 - PIXEL PERFECT / HUGO COBOS GUTIERREZ INSO3ºB

function Juego() {
  return (
    <section id="juego" className="px-6 py-20 dark:bg-zelda-dark-green">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center"> {/* columnas */}

        <div>
          <h2 className="mb-6 text-3xl font-bold text-zelda-green dark:text-zelda-yellow md:-4xl">
            ENTRA EN UN MUNDO DE AVENTURA
          </h2>

          <p className="leading-relaxed">
            Olvida todo lo que sabes sobre los juegos de The Legend of Zelda.
            Entra en un mundo de descubrimientos, exploración y aventura en The Legend of Zelda:
            Breath of the Wild, un nuevo juego de la aclamada serie que rompe con las convenciones.
            Viaja por prados, bosques y cumbres montañosas para descubrir qué ha sido del asolado
            reino de Hyrule en esta maravillosa aventura a cielo abierto.
          </p>
        </div>

        <div className="flex min-h-64 items-center justify-center rounded-lg bg-zelda-beige p-8 text-center dark:bg-zelda-dark">
          {/* centro el contenido horizontal y verticalmente y establezco una altura minima */}
          <p className="text-4xl font-bold text-zelda-green dark:text-zelda-yellow">
              HYRULE
          </p>
        </div>

      </div>
    </section>
  );
}

export default Juego;