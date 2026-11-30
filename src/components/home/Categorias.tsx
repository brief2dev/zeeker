import type { Categoria, Comercio } from "../../data/mock-data";

type CategoriasProps = {
  categorias: Categoria[];
  comercios: Comercio[];
};

export default function Categorias({ categorias, comercios }: CategoriasProps) {
  return (
    <section id="categorias" aria-labelledby="categorias-titulo" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6">
      <h2 id="categorias-titulo" className="font-semibold text-text-muted">
        ¿Qué buscas hoy?
      </h2>
      <ul className="scrollbar-hidden -mx-4 mt-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {categorias.map((categoria) => {
          const total = comercios.filter((c) => c.categoriaSlug === categoria.slug).length;

          return (
            <li key={categoria.slug} className="shrink-0">
              <a
                href="#destacados"
                title={categoria.descripcion}
                className="flex items-center gap-2.5 rounded-full bg-surface py-2 pl-2 pr-4 ring-1 ring-border hover:ring-primary"
              >
                <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-lg">
                  {categoria.icono}
                </span>
                <span className="font-semibold text-text">{categoria.nombre}</span>
                <span className="text-sm text-text-muted">{total}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
