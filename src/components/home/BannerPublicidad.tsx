import Link from "next/link";
import type { BannerPublicidadComercio } from "../../data/mock-data";

type BannerPublicidadProps = {
  publicidad: BannerPublicidadComercio[];
};

const ESTILOS = {
  primary: "bg-primary text-white",
  secondary: "bg-secondary text-white",
} as const;

export default function BannerPublicidad({ publicidad }: BannerPublicidadProps) {
  if (publicidad.length === 0) return null;

  return (
    <section aria-label="Comercios premium" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
      <div className="grid gap-5 md:grid-cols-2">
        {publicidad.map((anuncio) => (
          <Link
            key={anuncio.id}
            href={`/comercio/${anuncio.comercioSlug}`}
            className={`group grid overflow-hidden sm:grid-cols-[1fr_40%] rounded-3xl ${ESTILOS[anuncio.variante]}`}
          >
            <div className="flex flex-col gap-3 p-6">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={anuncio.banerComercio} alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-white/70" />
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{anuncio.etiqueta}</span>
              </div>
              <h3 className="titular text-3xl">{anuncio.titulo}</h3>
              <p className="line-clamp-2 text-sm text-white/80">{anuncio.subtitulo}</p>
              <span className="mt-auto text-sm font-semibold underline-offset-4 group-hover:underline">
                {anuncio.cta}
              </span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={anuncio.imagen} alt="" className="order-first h-40 w-full object-cover sm:order-none sm:h-full sm:min-h-48" />
          </Link>
        ))}
      </div>
    </section>
  );
}
