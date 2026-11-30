"use client";

import { useEffect, useState, type RefObject } from "react";

type CarouselArrowsProps = {
  scrollRef: RefObject<HTMLDivElement | null>;
  step?: number;
};

const CLASE_BOTON =
  "hidden sm:flex absolute top-[38%] -translate-y-1/2 z-10 h-12 w-12 items-center justify-center rounded-full bg-surface text-text shadow-lg shadow-text-dark/15 ring-1 ring-border hover:text-primary";

export default function CarouselArrows({ scrollRef, step = 320 }: CarouselArrowsProps) {
  const [puedeIzquierda, setPuedeIzquierda] = useState(false);
  const [puedeDerecha, setPuedeDerecha] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    function actualizar() {
      const current = scrollRef.current;
      if (!current) return;
      setPuedeIzquierda(current.scrollLeft > 4);
      setPuedeDerecha(current.scrollLeft + current.clientWidth < current.scrollWidth - 4);
    }

    actualizar();
    el.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", actualizar);
    return () => {
      el.removeEventListener("scroll", actualizar);
      window.removeEventListener("resize", actualizar);
    };
  }, [scrollRef]);

  function mover(direccion: 1 | -1) {
    scrollRef.current?.scrollBy({ left: step * direccion, behavior: "smooth" });
  }

  return (
    <>
      {puedeIzquierda && (
        <button type="button" aria-label="Anteriores" onClick={() => mover(-1)} className={`${CLASE_BOTON} -left-6`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}
      {puedeDerecha && (
        <button type="button" aria-label="Siguientes" onClick={() => mover(1)} className={`${CLASE_BOTON} -right-6`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      )}
    </>
  );
}
