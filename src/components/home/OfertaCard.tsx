import Link from "next/link";
import type { Oferta } from "../../data/mock-data";
import { formatearFecha } from "../../lib/fecha";
import { calcularPrecioFinal, formatearPrecio, formatearPrecioEntero } from "../../lib/precio";

type OfertaCardProps = {
  oferta: Oferta;
  comercioNombre?: string;
  className?: string;
};

export default function OfertaCard({ oferta, comercioNombre, className = "" }: OfertaCardProps) {
  const precioFinal = calcularPrecioFinal(oferta.precioOriginal, oferta.descuento);
  const gratis = precioFinal <= 0;
  const { enteros, centavos } = formatearPrecio(precioFinal);

  return (
    <Link href={`/producto/${oferta.slug}`} className={`group flex flex-col ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={oferta.imagen} alt="" className="h-full w-full object-cover" />
        {oferta.descuento > 0 && (
          <span className="cifra absolute left-3 top-3 rounded-full bg-danger px-3 py-1 text-lg font-bold leading-none text-white">
            {gratis ? "Gratis" : `-${oferta.descuento}%`}
          </span>
        )}      </div>

      <div className="flex flex-1 flex-col pt-3">
        {comercioNombre && <p className="text-sm font-semibold text-secondary">{comercioNombre}</p>}
        <h3 className="mt-0.5 line-clamp-2 font-semibold leading-snug text-text group-hover:underline">
          {oferta.titulo}
        </h3>

        <div className="mt-2 flex items-baseline gap-2">
          {gratis ? (
            <span className="cifra text-3xl font-bold text-text">Gratis</span>
          ) : (
            <span className="cifra text-3xl font-bold text-text">
              ${enteros}
              <sup className="ml-0.5 text-sm">{centavos}</sup>
            </span>
          )}
          {!gratis && oferta.descuento > 0 && (
            <span className="text-sm text-text-muted line-through">
              ${formatearPrecioEntero(oferta.precioOriginal)}
            </span>
          )}
        </div>

        {oferta.cuotas && (
          <p className="mt-1 text-sm text-success">
            {oferta.cuotas.meses} meses sin intereses de $
            {oferta.cuotas.monto.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
          </p>
        )}

        <p className={`mt-1 text-sm ${oferta.entregaDestacada ? "font-semibold text-success" : "text-text-muted"}`}>
          {oferta.entrega}
        </p>
        <p className="mt-auto pt-2 text-xs text-text-muted">Hasta el {formatearFecha(oferta.vigenciaHasta)}</p>
      </div>
    </Link>
  );
}
