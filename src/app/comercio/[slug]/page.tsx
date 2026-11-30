import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Estrellas from "@/components/comercio/Estrellas";
import ComercioCard from "@/components/home/ComercioCard";
import OfertaCard from "@/components/home/OfertaCard";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  getCategoriaBySlug,
  getComercioBySlug,
  getComercios,
  getComerciosRelacionados,
  getOfertasPorComercio,
  getPublicidadPorComercio,
} from "@/services/comercios";

type ComercioPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getComercios().map((comercio) => ({ slug: comercio.slug }));
}

export async function generateMetadata({ params }: ComercioPageProps): Promise<Metadata> {
  const { slug } = await params;
  const comercio = getComercioBySlug(slug);
  if (!comercio) return {};
  return {
    title: `${comercio.nombre} — Zeekers`,
    description: comercio.descripcion,
  };
}

export default async function ComercioPage({ params }: ComercioPageProps) {
  const { slug } = await params;
  const comercio = getComercioBySlug(slug);

  if (!comercio) {
    notFound();
  }

  const ofertas = getOfertasPorComercio(comercio.slug);
  const categoria = getCategoriaBySlug(comercio.categoriaSlug);
  const anuncio = getPublicidadPorComercio(comercio.slug);
  const relacionados = getComerciosRelacionados(comercio);
  const mismaCategoria = relacionados.some((c) => c.categoriaSlug === comercio.categoriaSlug);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6">
      <nav aria-label="Ruta" className="text-sm text-text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li>
            <Link href="/#destacados" className="font-semibold text-primary hover:text-primary-dark">
              Comercios
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{comercio.nombre}</li>
        </ol>
      </nav>

      {/* Portada con letrero: el nombre pintado como los rótulos de las fachadas */}
      <header className="relative mt-6">
        <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-border sm:aspect-[16/7]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={comercio.imagen} alt={comercio.nombre} className="h-full w-full object-cover" />
        </div>

        <div className="relative mx-3 -mt-16 rounded-[1.75rem] bg-primary px-6 py-6 text-white shadow-xl shadow-text-dark/25 sm:absolute sm:bottom-0 sm:left-8 sm:mx-0 sm:mt-0 sm:max-w-[70%] sm:translate-y-1/3 sm:px-9 sm:py-7">
          {categoria && (
            <p className="text-sm font-semibold text-white/80">
              <span aria-hidden="true">{categoria.icono}</span> {categoria.nombre}
            </p>
          )}
          <h1 className="titular mt-1 text-5xl sm:text-7xl">{comercio.nombre}</h1>
          {comercio.destacado && (
            <p className="mt-3 inline-flex rounded-full bg-accent px-3 py-1 text-sm font-semibold text-text-dark">
              Recomendado en Ticul
            </p>
          )}
        </div>
      </header>

      <div className="mt-10 grid gap-10 sm:mt-24 md:grid-cols-[1.4fr_1fr] md:gap-14">
        <div>
          <p className="max-w-prose text-xl leading-relaxed text-text sm:text-2xl">{comercio.descripcion}</p>

          {anuncio && (
            <aside className="mt-8 flex gap-4 rounded-3xl bg-surface p-4 ring-1 ring-border sm:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={anuncio.imagen} alt="" className="h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-24 sm:w-24" />
              <div>
                <p className="text-sm font-semibold text-secondary">{anuncio.etiqueta}</p>
                <p className="titular mt-1 text-2xl text-text">{anuncio.titulo}</p>
                <p className="mt-1 text-sm text-text-muted">{anuncio.subtitulo}</p>
              </div>
            </aside>
          )}
        </div>

        <dl className="grid content-start gap-5">
          <div className="border-t border-border pt-3">
            <dt className="text-sm text-text-muted">Calificación</dt>
            <dd className="mt-1 flex items-center gap-3">
              <span className="cifra text-4xl font-bold text-text">{comercio.rating.toFixed(1)}</span>
              <Estrellas rating={comercio.rating} />
            </dd>
          </div>
          <div className="border-t border-border pt-3">
            <dt className="text-sm text-text-muted">Dónde está</dt>
            <dd className="mt-0.5 font-semibold text-text">{comercio.ubicacion}</dd>
          </div>
          <div className="border-t border-border pt-3">
            <dt className="text-sm text-text-muted">Ofertas publicadas</dt>
            <dd className="mt-0.5 font-semibold text-text">
              {ofertas.length === 0 ? "Ninguna por ahora" : ofertas.length === 1 ? "1 oferta" : `${ofertas.length} ofertas`}
            </dd>
          </div>
          {ofertas.length > 0 && (
            <a
              href="#ofertas"
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 font-semibold text-text-dark hover:bg-accent-dark"
            >
              Ver sus ofertas
            </a>
          )}
        </dl>
      </div>

      <section className="mt-20">
        <SectionHeader id="ofertas" title={`Ofertas de ${comercio.nombre}`} />
        {ofertas.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {ofertas.map((oferta) => (
              <OfertaCard key={oferta.id} oferta={oferta} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-surface p-8 text-center ring-1 ring-border">
            <p className="titular text-3xl text-text">Sin ofertas por ahora</p>
            <p className="mx-auto mt-2 max-w-md text-text-muted">
              {comercio.nombre} todavía no ha publicado ofertas. Mientras, puedes ver lo que tienen otros comercios.
            </p>
            <Link
              href="/#ofertas"
              className="mt-5 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
            >
              Ver ofertas de la semana
            </Link>
          </div>
        )}
      </section>

      {relacionados.length > 0 && (
        <section className="mt-20">
          <SectionHeader
            title={mismaCategoria && categoria ? `Más en ${categoria.nombre}` : "Otros comercios recomendados"}
            href="/#destacados"
            hrefLabel="Ver todos"
          />
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {relacionados.map((c) => (
              <ComercioCard key={c.slug} comercio={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
