"use client";

import { useEffect, useState } from "react";

const productos = [
  {
    id: 1,
    imagen: "/img/vermouth.png",
    nombre: "After Church",
    graduacion: "11,5% vol",
    descripcion:
      "EL AFTER CHURCH ES UNA BEBIDA AROMÁTICA Y ELEGANTE A BASE DE VINO MACERADO CON HIERBAS Y ESPECIAS, DE SABOR COMPLEJO Y EQUILIBRADO, IDEAL PARA APERITIVOS Y MOMENTOS SOFISTICADOS.",
  },
  {
    id: 2,
    imagen: "/img/vino_blanco.png",
    nombre: "Vino blanco",
    graduacion: "12.5% vol",
    descripcion:
      "EL VINO BLANCO ES UNA BEBIDA LIGERA Y AROMÁTICA, CON MATICES FRESCOS Y AFRUTADOS QUE LO HACEN IDEAL PARA MOMENTOS CÁLIDOS Y COMIDAS SUAVES.",
  },
  {
    id: 3,
    imagen: "/img/Vino_Tinto_1.png",
    nombre: "Vino Tinto",
    graduacion: "11,5% vol",
    descripcion:
      "EL VINO TINTO ES UN VINO DE CARÁCTER INTENSO, CON AROMAS PROFUNDOS Y SABORES AFRUTADOS O ESPECIADOS, PERFECTO PARA ACOMPAÑAR COMIDAS SABROSAS Y ENCUENTROS RELAJADOS.",
  },
];

function Modal({ producto, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalles de ${producto.nombre}`}
    >
      <button
        className="absolute inset-0 bg-black/50 "
        onClick={onClose}
        aria-label="Cerrar modal"
        type="button"
      />

      <div className="relative z-10 w-[92%] max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-gray-300 px-3 py-1 text-sm hover:border-gray-500 text-black cursor-pointer"
          aria-label="Cerrar"
          type="button"
        >
          ✕
        </button>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <img
            src={producto.imagen}
            alt={`Imagen de ${producto.nombre}`}
            className="h-56 w-full max-w-sm self-center object-contain sm:h-64 sm:w-64"
          />

          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-800">
              {producto.nombre}
            </h3>

            {/* Graduación alcohólica */}
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-700">
              <span className="font-semibold">Graduación:</span>
              <span>{producto.graduacion ?? "—"}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed tracking-wide text-gray-700">
              {producto.descripcion}
            </p>

            <div className="mt-6">
              <button
                onClick={onClose}
                className="rounded-xl border border-gray-300 px-4 py-2 text-sm hover:border-gray-500 text-black cursor-pointer"
                type="button"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Catalogo() {
  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <section className="px-20 py-12">
      <h2 className="mb-10 text-center text-3xl font-semibold text-gray-800">
        Otros Productos
      </h2>

      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
        {productos.map((prod) => (
          <button
            key={prod.id}
            type="button"
            onClick={() => setSeleccionado(prod)}
            className="cursor-pointer border border-gray-300 p-6 text-center transition-all hover:-translate-y-1 hover:border-gray-500 hover:shadow-md flex flex-col items-center focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            <img
              src={prod.imagen}
              alt={`Imagen de ${prod.nombre}`}
              className="mb-5 h-48 w-48 object-contain"
            />
            <h5 className="text-xl font-bold leading-relaxed tracking-wide text-gray-700">
              {prod.nombre}
            </h5>

            {/* (Opcional) mostrar graduación también en la card */}
            {/* <p className="mt-1 text-sm text-gray-600">{prod.graduacion}</p> */}

            <p className="text-sm leading-relaxed tracking-wide text-gray-700">
              {prod.descripcion}
            </p>
          </button>
        ))}
      </div>

      {seleccionado && (
        <Modal producto={seleccionado} onClose={() => setSeleccionado(null)} />
      )}
    </section>
  );
}
