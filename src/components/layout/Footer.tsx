import Link from "next/link";

const COLUMNAS = [
  {
    titulo: "Explorar",
    enlaces: [
      { href: "/#ofertas", label: "Ofertas de la semana" },
      { href: "/#destacados", label: "Comercios destacados" },
      { href: "/#categorias", label: "Categorías" },
    ],
  },
  {
    titulo: "Para negocios",
    enlaces: [
      { href: "#", label: "Publica tu comercio" },
      { href: "#", label: "Planes y precios" },
    ],
  },
  {
    titulo: "Ayuda",
    enlaces: [
      { href: "#", label: "Centro de ayuda" },
      { href: "#", label: "Contacto" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-text text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <p className="titular text-5xl text-white">Zeekers</p>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Conectamos a los comercios de Ticul con la gente que vive y pasea por aquí.
          </p>
        </div>

        {COLUMNAS.map((columna) => (
          <div key={columna.titulo}>
            <p className="font-semibold">{columna.titulo}</p>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {columna.enlaces.map((enlace) => (
                <li key={enlace.label}>
                  <Link href={enlace.href} className="hover:text-accent">
                    {enlace.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-white/60 sm:px-6">
          © {new Date().getFullYear()} Zeekers. Ticul, Yucatán.
        </p>
      </div>
    </footer>
  );
}
