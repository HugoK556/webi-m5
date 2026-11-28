// MISION 5 - PIXEL PERFECT / HUGO COBOS GUTIERREZ INSO3ºB

const fotos = [
  {
    numero: "1",
    titulo: "Exploración",
    descripcion:
      "Explora un mundo abierto lleno de paisajes, secretos y lugares.",
    imagen: "/exploracion.jpg",
  },
  {
    numero: "2",
    titulo: "Aventura",
    descripcion:
      "Enfrentate a enemigos, salva el reino y resulve acertijos en los satuarios.",
    imagen: "/aventura.jpg",
  },
  {
    numero: "3",
    titulo: "Libertad",
    descripcion:
      "Elige tu camino y vive la aventura de la manera que quieras.",
    imagen: "/libertad.jpg",
  },
];

function Fotos() {
  return (
    <section
      id="experiencia"
      className="bg-zelda-beige px-6 py-20 dark:bg-zelda-dark"
    >
      <div className="mx-auto max-w-7xl"> {/* Contenido centrado y no crecera mas de 7xl */}
        <div>
          <h2 className="mb-6 text-3xl font-bold text-zelda-green dark:text-zelda-yellow md:text-4xl">
            VIVE LA EXPERIENCIA
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"> {/* Cuadricula que organiza los elementos en filas y columnas, adaptandose al tamaño de la pantalla */}

          {fotos.map((experiencia) => (
            <article
              key={experiencia.numero}
              className="rounded-lg bg-white shadow-sm dark:bg-zelda-dark-green"
            > {/* Redondea la tarjeta y ligera sombra */}
              <img
                src={experiencia.imagen}
                alt={experiencia.titulo}
                className="h-52 w-full object-cover"
              /> {/* Establece la altura, ocupa el 100% de ancho y adapta la imagen sin deformarla */}

              <div className="p-6">
                <h3 className="text-xl font-bold">
                  {experiencia.titulo}
                </h3>

                <p className="leading-relaxed"> {/* Aumenta el espacio entre lineas */}
                  {experiencia.descripcion}
                </p>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Fotos;