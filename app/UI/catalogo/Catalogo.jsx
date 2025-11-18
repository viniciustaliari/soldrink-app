const productos = [
  {
    id: 1,
    imagen: "/img/prod-des-1.png",
    descripcion:
      "ORGÁNICAS PROPIAS DE LOS VINOS TRADICIONALES DE LA ZONA...",
  },
  {
    id: 2,
    imagen: "/img/prod-des-2.png",
    descripcion:
      "CARACTERÍSTICAS ÚNICAS EN COLOR Y AROMA QUE DEFINEN SU PERSONALIDAD.",
  },
  {
    id: 3,
    imagen: "/img/prod-des-2.png",
    descripcion:
      "SABOR EQUILIBRADO Y PERFIL AROMÁTICO SUAVE PROPIO DE LA REGIÓN.",
  },
  {
    id: 4,
    imagen: "/img/prod-des-2.png",
    descripcion:
      "SABOR EQUILIBRADO Y PERFIL AROMÁTICO SUAVE PROPIO DE LA REGIÓN.",
  },
  {
    id: 5,
    imagen: "/img/prod-des-2.png",
    descripcion:
      "SABOR EQUILIBRADO Y PERFIL AROMÁTICO SUAVE PROPIO DE LA REGIÓN.",
  },
  {
    id: 6,
    imagen: "/img/prod-des-2.png",
    descripcion:
      "SABOR EQUILIBRADO Y PERFIL AROMÁTICO SUAVE PROPIO DE LA REGIÓN.",
  },
  {
    id: 7,
    imagen: "/img/prod-des-2.png",
    descripcion:
      "SABOR EQUILIBRADO Y PERFIL AROMÁTICO SUAVE PROPIO DE LA REGIÓN.",
  },
  {
    id: 8,
    imagen: "/img/prod-des-2.png",
    descripcion:
      "SABOR EQUILIBRADO Y PERFIL AROMÁTICO SUAVE PROPIO DE LA REGIÓN.",
  }
];

export default function Catalogo() {
  return (
    <section className="px-20 py-12">
      <h2 className="text-3xl font-semibold text-gray-800 mb-10 text-center">
        Otros Productos
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
        {productos.map((prod) => (
          <div
            key={prod.id}
            className="border border-gray-300 hover:border-gray-500 transition-colors p-6 text-center flex flex-col items-center"
          >
            <img
              src={prod.imagen}
              alt={prod.descripcion}
              className="w-48 h-48 object-contain mb-5"
            />
            <p className="text-sm text-gray-700 leading-relaxed tracking-wide">
              {prod.descripcion}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}