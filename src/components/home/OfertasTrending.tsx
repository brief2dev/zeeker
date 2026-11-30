"use client";

import { useRef } from "react";
import CarouselArrows from "../ui/CarouselArrows";
import SectionHeader from "../ui/SectionHeader";
import OfertaCard from "./OfertaCard";
import type { Comercio, Oferta } from "../../data/mock-data";

type OfertasTrendingProps = {
  ofertas: Oferta[];
  comercios: Comercio[];
};

export default function OfertasTrending({ ofertas, comercios }: OfertasTrendingProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  if (ofertas.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
      <SectionHeader
        id="ofertas"
        title="Ofertas de la semana"
        description="Descuentos que los comercios de Ticul publicaron estos días."
      />

      <div className="relative">
        <div
          ref={scrollRef}
          className="scrollbar-hidden -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 sm:mx-0 sm:px-0"
        >
          {ofertas.map((oferta) => (
            <OfertaCard
              key={oferta.id}
              oferta={oferta}
              comercioNombre={comercios.find((c) => c.slug === oferta.comercioSlug)?.nombre}
              className="w-64 shrink-0 snap-start"
            />
          ))}
        </div>
        <CarouselArrows scrollRef={scrollRef} step={284} />
      </div>
    </section>
  );
}
