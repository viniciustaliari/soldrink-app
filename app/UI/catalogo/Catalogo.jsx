const productos = [
  {
    id: 1,
    imagen: "/img/mojito_01.png",
    nombre: "Mojito",
    descripcion:
      "EL MOJITO ES UNA MEZCLA REFRESCANTE DE RON, LIMA, AZÚCAR, MENTA Y SODA, RECONOCIDA POR SU SABOR FRESCO Y AROMÁTICO.",
  },
  {
    id: 2,
    imagen: "/img/vino_blanco.png",
    nombre: "Vino blanco",
    descripcion:
      "EL VINO BLANCO ES UNA BEBIDA LIGERA Y AROMÁTICA, CON MATICES FRESCOS Y AFRUTADOS QUE LO HACEN IDEAL PARA MOMENTOS CÁLIDOS Y COMIDAS SUAVES.",
  },
  {
    id: 3,
    imagen: "/img/Vino_Tinto_1.png",
    nombre: "Vino Tinto",
    descripcion:
      "EL VINO TINTO ES UN VINO DE CARÁCTER INTENSO, CON AROMAS PROFUNDOS Y SABORES AFRUTADOS O ESPECIADOS, PERFECTO PARA ACOMPAÑAR COMIDAS SABROSAS Y ENCUENTROS RELAJADOS.",
  },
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
            <h5 className="text-xl text-gray-700 leading-relaxed tracking-wide font-bold">{prod.nombre}</h5>
            <p className="text-sm text-gray-700 leading-relaxed tracking-wide">
              {prod.descripcion}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}