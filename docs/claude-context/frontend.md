# Frontend y lineamientos visuales

Rediseño "identidad propia" del 2026-11-29 (reemplaza el estilo tipo Mercado Libre). **VERIFICADO** en navegador a 1366 px y 375 px.

## Dirección
Inspirada en las fachadas pintadas de Ticul: añil como color de marca, rojo achiote para descuentos, amarillo maíz para resaltes, sobre un fondo cal frío. Lo único llamativo es la portada (bloque añil con titular tipográfico grande); el resto es sobrio: secciones sin cajas, tarjetas sin borde ni sombra, jerarquía por tipografía.

## Tokens (`src/styles/colors.css`)
| Token | Valor | Uso |
|---|---|---|
| `primary` / `-dark` / `-light` | `#2443d6` / `#1a31a8` / `#e4e8fb` | portada, logo, enlaces, fondo de iconos de categoría |
| `secondary` / `-dark` / `-light` | `#0e6b4f` / `#0a5039` / `#d6efe5` | nombre de comercio, ubicación, publicidad `secondary` |
| `accent` / `-dark` | `#f2b630` / `#d99a0f` | CTA principal, foco de teclado, indicador activo, estrellas |
| `background` / `surface` / `border` | `#f3f4f7` / `#ffffff` / `#e1e4ec` | fondo, tarjetas, anillos |
| `text` / `-dark` / `-muted` | `#151b2e` / `#070b18` / `#5b6378` | texto; `text` también es el fondo del footer |
| `danger` | `#d7263d` | badge de descuento (`-30%`, `Gratis`) |
| `success` / `warning` / `info` | `#138a52` / `#e8a33d` / `#2d7dd2` | MSI, envío destacado |

## Tipografía
- **Bricolage Grotesque** (variable, ejes `wdth` y `opsz`) → `--font-display`. Clases utilitarias en `globals.css`:
  - `.titular`: peso 750, ancho 78 %, `opsz` 96, interlineado 0.95. Logo, h1, h2, nombres de comercio.
  - `.cifra`: ancho 85 %, números tabulares. Precios, badges de descuento, calificación.
- **Atkinson Hyperlegible Next** → `--font-sans` (texto general; elegida por legibilidad para público amplio).
- Las variables de next/font se aplican en `<html>` (no en `<body>`) para que los tokens de `@theme` en `:root` las resuelvan.
- Build muestra el aviso "Failed to find font override values for Atkinson Hyperlegible Next": inofensivo, solo omite la fuente de respaldo con métricas.

## Componentes
| Componente | Tipo | Notas |
|---|---|---|
| `layout/Navbar` | client | blanco translúcido sticky, logo `.titular`, buscador en píldora (sin lógica), menú móvil |
| `layout/Footer` | server | fondo `text`, wordmark grande |
| `home/PromoBanner` | client | portada: titular "Lo de aquí, en Ticul." + tarjeta con fundido entre banners cada 6 s; pausa con hover/foco y con `prefers-reduced-motion` |
| `home/Categorias` | server | chips (emoji + nombre + conteo), scroll horizontal en móvil; `id="categorias"` |
| `comercio/Estrellas` | server | cinco estrellas con relleno proporcional al rating (`role=img` + `aria-label`) |
| `producto/EstadoVigencia` | client | estado de vigencia ("Quedan N días" / "Esta oferta terminó…") calculado en el navegador con `useSyncExternalStore`, para que no quede congelado en la fecha del build |
| `home/OfertaCard` | server | tarjeta de oferta reutilizable; enlaza a `/producto/[slug]`; usa `lib/precio` y `lib/fecha` |
| `home/OfertasTrending` | client | carrusel de `OfertaCard` + `CarouselArrows` |
| `home/BannerPublicidad` | server | anuncios premium; en móvil imagen arriba, en ≥ sm texto + imagen |
| `home/ComercioCard` / `ComerciosDestacados` | server | grid 1/2/3 columnas |
| `ui/SectionHeader` | server | título `.titular` + descripción + `href` o `rightSlot`; ya no tiene `eyebrow` |
| `ui/CarouselArrows` | client | botones circulares que aparecen según scroll |

Orden del home: portada → categorías → ofertas → publicidad → destacados.

## Layout
- Contenedor único: `mx-auto max-w-6xl px-4 sm:px-6` en todas las secciones y páginas.
- Separación vertical entre secciones: `pt-16`. Footer con `mt-20`.
- Radios: `rounded-2xl` imágenes de tarjeta, `rounded-3xl` paneles, `rounded-[2rem]` imágenes grandes, `rounded-full` botones y chips.
- Alineación a la izquierda en todo el sitio.

## Lineamientos para nuevos desarrollos
1. Colores solo con tokens; titulares con `.titular`, cifras con `.cifra`.
2. Nada de etiquetas en mayúsculas sobre los títulos, ni flechas "→" en enlaces, ni sombras genéricas en cada tarjeta.
3. Animaciones solo en respuesta a una acción o en la portada; respetar `prefers-reduced-motion` (regla global en `globals.css`).
4. Foco visible: lo da la regla global `:focus-visible` (anillo `accent`); no quitar `outline`.
5. Botones de icono con `aria-label`; imágenes decorativas con `alt=""`.
6. Fechas con `formatearFecha` de `src/lib/fecha.ts`; precios con `src/lib/precio.ts`.

## Plantilla de detalle de producto (`/producto/[slug]`)
- Ruta de navegación (Ofertas / comercio / oferta) con `aria-current`.
- Imagen 4:3 con calcomanía redonda `bg-danger` girada (-N% o "Gratis").
- Columna fija en escritorio (`md:sticky`): comercio, título `.titular`, **etiqueta de precio** añil con orificio y perforación punteada (elemento protagonista), "Antes" tachado y "Ahorras $X" solo si no es gratis, cuotas y `EstadoVigencia`.
- `dl` de detalles (Entrega, Dónde, Categoría) y botón maíz "Ver el comercio".
- Bloque "Lo ofrece" con datos del comercio y sección de relacionadas (`getOfertasRelacionadas`: primero del mismo comercio, luego de otros).
- `generateMetadata` por oferta. **VERIFICADO** (navegador 1280 y 375 px, build).

## Plantilla de comercio (`/comercio/[slug]`)
- Ruta de navegación (Comercios / nombre).
- **Portada con letrero** (elemento protagonista): imagen 16:7 (4:3 en móvil) y el nombre en un rótulo añil superpuesto, con categoría y pastilla maíz "Recomendado en Ticul" si `destacado`.
- Descripción grande y, si existe, el anuncio del comercio (`getPublicidadPorComercio`) como recuadro sobrio.
- `dl` lateral: calificación con `Estrellas`, ubicación, número de ofertas y botón "Ver sus ofertas" (ancla `#ofertas`).
- Ofertas con `OfertaCard`; estado vacío con enlace a las ofertas de la semana.
- Relacionados con `ComercioCard` (`getComerciosRelacionados`: misma categoría, luego destacados).
- `generateMetadata` por comercio. **VERIFICADO** (navegador 800 y 375 px, build).
