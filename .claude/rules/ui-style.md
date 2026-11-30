---
paths:
  - "src/components/**"
  - "src/app/**"
  - "src/styles/**"
---
# Reglas de UI y estilo

Detalle completo en `docs/claude-context/frontend.md`.

- Colores: solo tokens `--color-*` de `src/styles/colors.css` (`bg-primary`, `text-text-muted`, `bg-danger`…). Para sombras con color usar tokens con opacidad (`shadow-text-dark/25`), no `rgba()`.
- Tipografía: `.titular` (Bricolage condensada) para logo y títulos; `.cifra` para precios y números; el resto hereda Atkinson Hyperlegible Next (`font-sans`).
- Contenedor: `mx-auto max-w-6xl px-4 sm:px-6`; secciones del home con `pt-16`.
- Encabezados de sección con `SectionHeader` (`title`, `description`, `href`/`rightSlot`).
- Ofertas siempre con `OfertaCard` (enlaza a `/producto/[slug]`); comercios con `ComercioCard`.
- Evitar: etiquetas en MAYÚSCULAS sobre títulos, "→" al final de enlaces, cajas con borde+sombra alrededor de secciones, hover animado en todas las tarjetas (el hover es subrayar el título).
- Precios: grande con centavos en `<sup>`, original tachado al lado, badge `bg-danger` "-N%" o "Gratis".
- Imágenes: `<img>` con `eslint-disable-next-line @next/next/no-img-element`; `alt=""` si es decorativa o el texto ya la describe.
- Accesibilidad: no quitar el `:focus-visible` global; `aria-label` en botones de icono; `type="button"` explícito; animaciones automáticas respetan `prefers-reduced-motion`.
- Copy en español de México, en tono directo; formatos con `toLocaleString("es-MX")`.
