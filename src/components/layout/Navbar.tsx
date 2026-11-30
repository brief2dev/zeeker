"use client";
import Link from "next/link";
import { useState } from "react";

const ENLACES = [
  { href: "/#ofertas", label: "Ofertas" },
  { href: "/#destacados", label: "Comercios" },
];

function Buscador({ className = "" }: { className?: string }) {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className={className}>
      <label className="flex w-full items-center gap-2 rounded-full bg-background px-4 py-2.5 ring-1 ring-border focus-within:ring-2 focus-within:ring-primary">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-text-muted" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <span className="sr-only">Buscar</span>
        <input
          type="search"
          placeholder="Busca comercios u ofertas en Ticul"
          className="w-full bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
        />
      </label>
    </form>
  );
}

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3 sm:px-6">
        <Link href="/" className="titular shrink-0 text-3xl text-primary">
          Zeekers
        </Link>

        <Buscador className="hidden flex-1 md:block" />

        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
          {ENLACES.map((enlace) => (
            <Link key={enlace.href} href={enlace.href} className="text-text hover:text-primary">
              {enlace.label}
            </Link>
          ))}
          <Link href="#" className="rounded-full bg-accent px-4 py-2 text-text-dark hover:bg-accent-dark">
            Publica tu comercio
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
          className="ml-auto rounded-full p-2 text-text md:hidden"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {menuAbierto ? <path d="M6 6l12 12M18 6l-12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {menuAbierto && (
        <div className="flex flex-col gap-4 border-t border-border px-4 pb-5 pt-4 md:hidden">
          <Buscador />
          {ENLACES.map((enlace) => (
            <Link key={enlace.href} href={enlace.href} onClick={() => setMenuAbierto(false)} className="font-semibold text-text">
              {enlace.label}
            </Link>
          ))}
          <Link
            href="#"
            onClick={() => setMenuAbierto(false)}
            className="rounded-full bg-accent px-4 py-2.5 text-center font-semibold text-text-dark"
          >
            Publica tu comercio
          </Link>
        </div>
      )}
    </header>
  );
}
