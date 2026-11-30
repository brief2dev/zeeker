import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import OfertaCard from "@/components/home/OfertaCard";
import EstadoVigencia from "@/components/producto/EstadoVigencia";
import SectionHeader from "@/components/ui/SectionHeader";
import { calcularPrecioFinal, formatearPrecio, formatearPrecioEntero } from "@/lib/precio";
import {
  getCategoriaBySlug,
  getComercioBySlug,
  getOfertaBySlug,
  getOfertas,
  getOfertasRelacionadas,
} from "@/services/comercios";

type ProductoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getOfertas().map((oferta) => ({ slug: oferta.slug }));
}

export async function generateMetadata({ params }: ProductoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const oferta = getOfertaBySlug(slug);
  if (!oferta) return {};
  const comercio = getComercioBySlug(oferta.comercioSlug);
  return {
    title: comercio ? `${oferta.titulo} en ${comercio.nombre} — Zeekers` : `${oferta.titulo} — Zeekers`,
    description: comercio?.descripcion,
  };
}

export default async function ProductoPage({ params }: ProductoPageProps) {
  const { slug } = await params;
  const oferta = getOfertaBySlug(slug);

  if (!oferta) {
    notFound();
  }

  const comercio = getComercioBySlug(oferta.comercioSlug);
  const categoria = comercio ? getCategoriaBySlug(comercio.categoriaSlug) : undefined;
  const relacionadas = getOfertasRelacionadas(oferta);
  const relacionadasDelComercio = relacionadas.some((o) => o.comercioSlug === oferta.comercioSlug);

  const precioFinal = calcularPrecioFinal(oferta.precioOriginal, oferta.descuento);
  const gratis = precioFinal <= 0;
  const conDescuento = oferta.descuento > 0;
  const { enteros, centavos } = formatearPrecio(precioFinal);
  const ahorro = oferta.precioOriginal - precioFinal;

  const detalles = [
    { termino: "Entrega", valor: oferta.entrega, resaltado: oferta.entregaDestacada },
    comercio && { termino: "Dónde", valor: comercio.ubicacion },
    categoria && { termino: "Categoría", valor: `${categoria.icono} ${categoria.nombre}` },
  ].filter((d) => !!d);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6">
      <nav aria-label="Ruta" className="text-sm text-text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li>
            <Link href="/#ofertas" className="font-semibold text-primary hover:text-primary-dark">
              Ofertas
            </Link>
          </li>
          {comercio && (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/comercio/${comercio.slug}`} className="font-semibold text-primary hover:text-primary-dark">
                  {comercio.nombre}
                </Link>
              </li>
            </>
          )}
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="line-clamp-1">
            {oferta.titulo}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-[1.15fr_1fr] md:gap-12">
        {/* Imagen con la calcomanía del descuento */}
        <div className="relative md:self-start">
          <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={oferta.imagen} alt={oferta.titulo} className="h-full w-full object-cover" />
          </div>
          {conDescuento && (
            <span
              className="titular absolute right-3 -top-4 grid h-24 w-24 rotate-[-10deg] place-items-center rounded-full bg-danger text-center text-white shadow-lg shadow-text-dark/25 ring-4 ring-background sm:-right-5 sm:-top-6 sm:h-32 sm:w-32"
              aria-label={gratis ? "Gratis" : `${oferta.descuento} por ciento de descuento`}
            >
              <span className={gratis ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"}>
                {gratis ? "Gratis" : `-${oferta.descuento}%`}
              </span>
            </span>
          )}
        </div>

        <div className="md:sticky md:top-24 md:self-start">
          {comercio && (
            <Link
              href={`/comercio/${comercio.slug}`}
              className="font-semibold text-secondary hover:text-secondary-dark"
            >
              {comercio.nombre}
            </Link>
          )}
          <h1 className="titular mt-2 text-5xl text-text sm:text-6xl">{oferta.titulo}</h1>

          {/* Etiqueta de precio: perforación y orificio como las de mercado */}
          <div className="relative mt-8 overflow-hidden rounded-[2rem] bg-primary text-white">
            <span
              aria-hidden="true"
              className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-background ring-4 ring-primary-dark"
            />
            <div className="ml-14 border-l-2 border-dashed border-white/25 p-6 sm:p-8">
              <p className="text-sm text-white/75">{!gratis && conDescuento ? "Precio con descuento" : "Precio"}</p>
              <p className="cifra mt-1 text-7xl font-bold leading-none sm:text-8xl">
                {gratis ? (
                  "Gratis"
                ) : (
                  <>
                    ${enteros}
                    <sup className="ml-1 text-3xl">{centavos}</sup>
                  </>
                )}
              </p>

              {conDescuento && !gratis && (
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-white/75">
                  <span>
                    Antes <span className="line-through">${formatearPrecioEntero(oferta.precioOriginal)}</span>
                  </span>
                  <span className="cifra rounded-full bg-white/15 px-2.5 py-0.5 text-sm font-semibold text-white">
                    Ahorras ${formatearPrecioEntero(ahorro)}
                  </span>
                </p>
              )}

              {oferta.cuotas && (
                <p className="mt-4 font-semibold">
                  {oferta.cuotas.meses} meses sin intereses de $
                  {oferta.cuotas.monto.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                </p>
              )}

              <div className="mt-6">
                <EstadoVigencia vigenciaHasta={oferta.vigenciaHasta} />
              </div>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {detalles.map((d) => (
              <div key={d.termino} className="border-t border-border pt-3">
                <dt className="text-sm text-text-muted">{d.termino}</dt>
                <dd className={`mt-0.5 font-semibold ${"resaltado" in d && d.resaltado ? "text-success" : "text-text"}`}>
                  {d.valor}
                </dd>
              </div>
            ))}
          </dl>

          {comercio && (
            <Link
              href={`/comercio/${comercio.slug}`}
              className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3.5 font-semibold text-text-dark hover:bg-accent-dark sm:w-auto"
            >
              Ver el comercio
            </Link>
          )}
        </div>
      </div>

      {comercio && (
        <section aria-labelledby="sobre-comercio" className="mt-20 grid gap-8 rounded-[2rem] bg-surface p-6 ring-1 ring-border sm:p-8 md:grid-cols-[1fr_1.5fr] md:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={comercio.imagen} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <div>
            <p className="text-sm text-text-muted">Lo ofrece</p>
            <h2 id="sobre-comercio" className="titular mt-1 text-4xl text-text sm:text-5xl">
              {comercio.nombre}
            </h2>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="flex items-center gap-1 font-semibold text-text" aria-label={`Calificación ${comercio.rating.toFixed(1)} de 5`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-accent-dark" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                {comercio.rating.toFixed(1)}
              </span>
              <span className="font-semibold text-secondary">{comercio.ubicacion}</span>
            </p>
            <p className="mt-4 max-w-prose text-text-muted">{comercio.descripcion}</p>
            <Link
              href={`/comercio/${comercio.slug}`}
              className="mt-5 inline-block font-semibold text-primary hover:text-primary-dark hover:underline"
            >
              Ver todas sus ofertas
            </Link>
          </div>
        </section>
      )}

      {relacionadas.length > 0 && (
        <section className="mt-20">
          <SectionHeader
            title={relacionadasDelComercio && comercio ? `Más de ${comercio.nombre}` : "Otras ofertas en Ticul"}
            href="/#ofertas"
            hrefLabel="Ver todas"
          />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {relacionadas.map((o) => (
              <OfertaCard key={o.id} oferta={o} comercioNombre={getComercioBySlug(o.comercioSlug)?.nombre} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
