import Link from "next/link";
import { notFound } from "next/navigation";
import OfertaCard from "@/components/home/OfertaCard";
import { getCategorias, getComercioBySlug, getComercios, getOfertasPorComercio } from "@/services/comercios";

type ComercioPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getComercios().map((comercio) => ({ slug: comercio.slug }));
}

export default async function ComercioPage({ params }: ComercioPageProps) {
  const { slug } = await params;
  const comercio = getComercioBySlug(slug);

  if (!comercio) {
    notFound();
  }

  const ofertas = getOfertasPorComercio(comercio.slug);
  const categoria = getCategorias().find((c) => c.slug === comercio.categoriaSlug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link href="/" className="text-sm font-semibold text-primary hover:text-primary-dark">
        Volver al inicio
      </Link>

      <div className="mt-5 grid items-end gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="order-2 md:order-1">
          {categoria && (
            <p className="font-semibold text-secondary">
              <span aria-hidden="true">{categoria.icono}</span> {categoria.nombre}
            </p>
          )}
          <h1 className="titular mt-2 text-6xl text-text sm:text-7xl">{comercio.nombre}</h1>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-text">{comercio.descripcion}</p>

          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <div>
              <dt className="text-sm text-text-muted">Calificación</dt>
              <dd className="cifra text-3xl font-bold text-text">{comercio.rating.toFixed(1)}</dd>
            </div>
            <div>
              <dt className="text-sm text-text-muted">Dónde está</dt>
              <dd className="mt-1.5 font-semibold text-text">{comercio.ubicacion}</dd>
            </div>
          </dl>
        </div>

        <div className="order-1 aspect-[4/3] overflow-hidden rounded-[2rem] bg-border md:order-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={comercio.imagen} alt={comercio.nombre} className="h-full w-full object-cover" />
        </div>
      </div>

      <section className="mt-16">
        <h2 className="titular text-4xl text-text">Ofertas de este comercio</h2>
        {ofertas.length > 0 ? (
          <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {ofertas.map((oferta) => (
              <OfertaCard key={oferta.id} oferta={oferta} />
            ))}
          </div>
        ) : (
          <p className="mt-3 text-text-muted">
            Este comercio no tiene ofertas publicadas por ahora.{" "}
            <Link href="/#ofertas" className="font-semibold text-primary hover:text-primary-dark">
              Ver ofertas de otros comercios
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}
