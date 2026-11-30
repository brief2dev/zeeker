import Link from "next/link";
import { notFound } from "next/navigation";
import { getComercioBySlug, getOfertaBySlug, getOfertas } from "@/services/comercios";
import { formatearFecha } from "@/lib/fecha";
import { calcularPrecioFinal, formatearPrecio, formatearPrecioEntero } from "@/lib/precio";

type ProductoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getOfertas().map((oferta) => ({ slug: oferta.slug }));
}

export default async function ProductoPage({ params }: ProductoPageProps) {
  const { slug } = await params;
  const oferta = getOfertaBySlug(slug);

  if (!oferta) {
    notFound();
  }

  const comercio = getComercioBySlug(oferta.comercioSlug);
  const precioFinal = calcularPrecioFinal(oferta.precioOriginal, oferta.descuento);
  const gratis = precioFinal <= 0;
  const { enteros, centavos } = formatearPrecio(precioFinal);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link href="/#ofertas" className="text-sm font-semibold text-primary hover:text-primary-dark">
        Volver a las ofertas
      </Link>

      <div className="mt-5 grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={oferta.imagen} alt={oferta.titulo} className="h-full w-full object-cover" />
        </div>

        <div>
          {comercio && (
            <Link href={`/comercio/${comercio.slug}`} className="font-semibold text-secondary hover:text-secondary-dark">
              {comercio.nombre}
            </Link>
          )}
          <h1 className="titular mt-2 text-5xl text-text sm:text-6xl">{oferta.titulo}</h1>

          <div className="mt-8 rounded-3xl bg-surface p-6 ring-1 ring-border">
            <div className="flex flex-wrap items-center gap-3">
              <span className="cifra text-6xl font-bold text-text">
                {gratis ? (
                  "Gratis"
                ) : (
                  <>
                    ${enteros}
                    <sup className="ml-1 text-2xl">{centavos}</sup>
                  </>
                )}
              </span>
              {oferta.descuento > 0 && !gratis && (
                <span className="cifra rounded-full bg-danger px-3 py-1 text-xl font-bold text-white">
                  -{oferta.descuento}%
                </span>
              )}
            </div>
            {!gratis && oferta.descuento > 0 && (
              <p className="mt-1 text-text-muted">
                Antes <span className="line-through">${formatearPrecioEntero(oferta.precioOriginal)}</span>
              </p>
            )}

            {oferta.cuotas && (
              <p className="mt-4 font-semibold text-success">
                {oferta.cuotas.meses} meses sin intereses de $
                {oferta.cuotas.monto.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
              </p>
            )}

            <dl className="mt-5 grid gap-3 border-t border-border pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-text-muted">Entrega</dt>
                <dd className={`text-right font-semibold ${oferta.entregaDestacada ? "text-success" : "text-text"}`}>
                  {oferta.entrega}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-muted">Vigente hasta</dt>
                <dd className="font-semibold text-text">{formatearFecha(oferta.vigenciaHasta, "long")}</dd>
              </div>
            </dl>
          </div>

          {comercio && (
            <Link
              href={`/comercio/${comercio.slug}`}
              className="group mt-6 flex items-center gap-4 rounded-3xl p-3 ring-1 ring-border hover:bg-surface"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={comercio.imagen} alt="" className="h-14 w-14 shrink-0 rounded-2xl object-cover" />
              <div className="flex-1">
                <p className="text-sm text-text-muted">Lo ofrece</p>
                <p className="font-semibold text-text">{comercio.nombre}</p>
              </div>
              <span className="pr-2 text-sm font-semibold text-primary group-hover:underline">Ver comercio</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
