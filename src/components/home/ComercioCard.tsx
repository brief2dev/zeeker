import Link from "next/link";
import type { Comercio } from "../../data/mock-data";

type ComercioCardProps = {
  comercio: Comercio;
};

export default function ComercioCard({ comercio }: ComercioCardProps) {
  return (
    <Link href={`/comercio/${comercio.slug}`} className="group block">
      <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={comercio.imagen} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="flex items-start justify-between gap-3 pt-3">
        <h3 className="titular text-2xl text-text group-hover:underline">{comercio.nombre}</h3>
        <span className="mt-0.5 flex shrink-0 items-center gap-1 text-sm font-semibold text-text" aria-label={`Calificación ${comercio.rating.toFixed(1)} de 5`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-accent-dark" aria-hidden="true">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          {comercio.rating.toFixed(1)}
        </span>
      </div>
      <p className="mt-1 line-clamp-2 text-sm text-text-muted">{comercio.descripcion}</p>
      <p className="mt-2 text-sm font-semibold text-secondary">{comercio.ubicacion}</p>
    </Link>
  );
}
