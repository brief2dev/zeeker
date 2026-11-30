"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Banner } from "../../data/mock-data";

type PromoBannerProps = {
  banners: Banner[];
};

const INTERVALO_MS = 6000;

export default function PromoBanner({ banners }: PromoBannerProps) {
  const [activo, setActivo] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (banners.length <= 1 || pausado) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const intervalo = setInterval(() => {
      setActivo((actual) => (actual + 1) % banners.length);
    }, INTERVALO_MS);
    return () => clearInterval(intervalo);
  }, [banners.length, pausado]);

  const banner = banners[activo];

  return (
    <section className="bg-primary text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.1fr_1fr] md:py-20">
        <div>
          <h1 className="titular text-[clamp(3.5rem,11vw,7.5rem)]">
            Lo de aquí,
            <br />
            en Ticul.
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/85">
            Comercios del pueblo y sus ofertas de la semana, en un solo lugar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#ofertas"
              className="rounded-full bg-accent px-6 py-3 font-semibold text-text-dark hover:bg-accent-dark"
            >
              Ver ofertas
            </Link>
            <Link
              href="#destacados"
              className="rounded-full px-6 py-3 font-semibold text-white ring-1 ring-white/50 hover:bg-white/10"
            >
              Conocer comercios
            </Link>
          </div>
        </div>

        {banner && (
          <div
            className="relative"
            onMouseEnter={() => setPausado(true)}
            onMouseLeave={() => setPausado(false)}
            onFocus={() => setPausado(true)}
            onBlur={() => setPausado(false)}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-primary-dark">
              {banners.map((b, indice) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={b.id}
                  src={b.imagen}
                  alt=""
                  aria-hidden={indice !== activo}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    indice === activo ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>

            <Link
              href={banner.href}
              aria-live="polite"
              className="relative -mt-14 ml-4 mr-10 block rounded-2xl bg-surface p-5 text-text shadow-xl shadow-text-dark/25 sm:ml-8"
            >
              <p className="titular text-2xl">{banner.titulo}</p>
              <p className="mt-1 text-sm text-text-muted">{banner.subtitulo}</p>
              <p className="mt-3 text-sm font-semibold text-primary">{banner.cta}</p>
            </Link>

            {banners.length > 1 && (
              <div className="mt-5 flex justify-end gap-2 pr-10">
                {banners.map((b, indice) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-label={`Mostrar promoción ${indice + 1} de ${banners.length}`}
                    aria-current={indice === activo}
                    onClick={() => setActivo(indice)}
                    className={`h-2 rounded-full transition-all ${
                      indice === activo ? "w-8 bg-accent" : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
