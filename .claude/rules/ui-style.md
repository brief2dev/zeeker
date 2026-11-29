---
paths:
  - "src/components/**"
  - "src/app/**"
  - "src/styles/**"
---
# Reglas de UI y estilo

- Tailwind v4: los colores se definen como `--color-*` en `src/styles/colors.css` dentro de `@theme`; cada uno genera utilidades (`bg-primary`, `text-text-muted`, `border-border`). Para cambiar el tema, edita solo ese archivo.
- Tokens disponibles: `primary(-dark|-light)`, `secondary(-dark|-light)`, `accent(-dark)`, `background`, `surface`, `border`, `text(-dark|-muted)`, `success`, `warning`, `danger`, `info`. No existen `muted` ni `text-md` (clases usadas por error en `Categorias.tsx`).
- `max-w-7.5xl` no es una utilidad de Tailwind v4 ni está definida en `@theme` (`--container-7.5xl`); no la reutilices hasta definirla.
- Patrón de sección del home: `<section className="mx-auto max-w-7.5xl px-12 py-10">` + tarjeta `rounded-xl bg-surface border border-border p-8` + `SectionHeader` (eyebrow/título/descripción/`rightSlot`).
- Tarjetas: `bg-surface border border-border rounded-lg`, hover con `hover:shadow-md`; imágenes con `object-cover` y `group-hover:scale-105`.
- Precios estilo marketplace: precio tachado (`line-through text-text-muted`), entero grande + centavos en `<sup>`, badge `bg-success` "N% OFF", "Gratis" si el precio final ≤ 0.
- Carruseles horizontales: `overflow-x-auto scrollbar-hidden` + `CarouselArrows` (recibe `scrollRef`).
- Imágenes: se usa `<img>` con `eslint-disable-next-line @next/next/no-img-element` (fuentes externas). Siempre con `alt` descriptivo (vacío solo si es decorativa).
- Iconos: SVG inline o emoji (no se usa `react-icons` todavía).
- Accesibilidad: botones solo-icono con `aria-label`; `type="button"` explícito.
- Copy en español de México; formatos con `toLocaleString("es-MX")`.
