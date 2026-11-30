"use client";

import { useSyncExternalStore } from "react";
import { diasRestantes, formatearFecha } from "../../lib/fecha";

type EstadoVigenciaProps = {
  vigenciaHasta: string;
};

const sinSuscripcion = () => () => {};

/**
 * La página es estática: el estado se calcula en el navegador para que
 * "Quedan N días" no quede congelado en la fecha del build.
 */
export default function EstadoVigencia({ vigenciaHasta }: EstadoVigenciaProps) {
  const dias = useSyncExternalStore(
    sinSuscripcion,
    () => diasRestantes(vigenciaHasta),
    () => null,
  );
  const fecha = formatearFecha(vigenciaHasta, "long");

  let texto = `Vigente hasta el ${fecha}`;
  let terminada = false;
  if (dias !== null) {
    if (dias < 0) {
      texto = `Esta oferta terminó el ${fecha}`;
      terminada = true;
    } else if (dias === 0) {
      texto = "Hoy es el último día";
    } else {
      texto = `${dias === 1 ? "Queda 1 día" : `Quedan ${dias} días`}, hasta el ${fecha}`;
    }
  }

  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${
        terminada ? "bg-white/10 text-white/80" : "bg-accent text-text-dark"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${terminada ? "bg-white/50" : "bg-text-dark"}`}
      />
      {texto}
    </p>
  );
}
