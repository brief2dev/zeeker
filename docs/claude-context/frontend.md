# Frontend y lineamientos visuales

## Sistema de diseño — VERIFICADO
- Tailwind CSS v4 vía `@tailwindcss/postcss`; sin `tailwind.config`. Tokens en `src/styles/colors.css` (`@theme`), importado desde `src/app/globals.css`.
- Estética tipo marketplace (commits "estilo ML", "tarjetas disenadas ml"): header azul, fondo gris `#ebebeb`, tarjetas blancas, badges verdes de descuento.
- Tema solo claro (`color-scheme: light` en `globals.css`). No hay modo oscuro.

### Paleta (`src/styles/colors.css`)
| Token | Valor | Uso observado |
|---|---|---|
| `primary` / `-dark` / `-light` | `#0066FF` / `#0053CC` / `#e8c7b8` | Navbar, badge "Destacado", publicidad primary |
| `secondary` / `-dark` / `-light` | `#0f7173` / `#0b5456` / `#bfe3e2` | eyebrows, enlaces, publicidad secondary |
| `accent` / `-dark` | `#3483fa` / `#4f90f7` | CTA "Publica tu comercio", flechas, estrellas |
| `background` / `surface` / `border` | `#ebebeb` / `#ffffff` / `#e7e0d4` | fondo, tarjetas, bordes |
| `text` / `-dark` / `-muted` | `#2b2521` / `#000` / `#6b6358` | texto |
| `success` / `warning` / `danger` / `info` | `#00a650` / `#e8a33d` / `#d64545` / `#2d7dd2` | OFF, entrega, descuento en ficha comercio |

Los comentarios del archivo (achiote, cenotes, maíz) no corresponden a los valores actuales (azules). **VERIFICADO**. `primary-light` (#e8c7b8, salmón) no armoniza con `primary` azul — posible resto de la paleta anterior. **HIPÓTESIS**.

### Tipografía — VERIFICADO
Geist y Geist Mono vía `next/font/google`, expuestas como `--font-geist-sans`/`--font-geist-mono` en `<body>` (`layout.tsx:7-15`). No se mapean a `--font-sans` en `@theme`, así que el texto usa la fuente sans por defecto de Tailwind. **PARCIAL** (no verificado en navegador).

## Componentes reutilizables — VERIFICADO
| Componente | Tipo | Propósito |
|---|---|---|
| `ui/SectionHeader` | server | eyebrow + título + descripción + enlace "Ver todo" o `rightSlot`; su `id` sirve de ancla |
| `ui/CarouselArrows` | client | flechas que aparecen según scroll del contenedor (`scrollRef`, `step`) |
| `home/ComercioCard` | server | tarjeta de comercio con imagen 4:3, badge destacado, rating, ubicación |
| `home/PromoBanner` | client | hero de 460/500 px con autoplay e indicadores |
| `home/Categorias` | client | carrusel de categorías superpuesto al hero (`-mt-42`, `z-20`) |
| `home/BannerPublicidad` | server | grid 2 col de anuncios premium |
| `home/OfertasTrending` | client | carrusel de ofertas con 3 puntos de paginación |
| `layout/Navbar` | client | header sticky, buscador (desktop), menú hamburguesa (móvil) |
| `layout/Footer` | server | 4 columnas de enlaces |

## Patrones de layout
- Secciones home: `mx-auto max-w-7.5xl px-12` — `max-w-7.5xl` **no genera CSS** (no aparece en la salida compilada de `.next/dev`; no hay `--container-7.5xl`), por lo que esas secciones ocupan todo el ancho menos el padding. **PARCIAL** (verificado en caché compilada, no en navegador).
- Navbar/Footer usan `max-w-6xl px-4`; páginas de detalle `max-w-4xl`/`max-w-3xl px-4`. Anchos inconsistentes entre secciones. **VERIFICADO**.
- Responsive: breakpoints `sm`/`md`/`lg`; grid de destacados 2→3→4 columnas; buscador oculto en móvil (dentro del menú). `px-12` fijo en home reduce mucho el ancho en móvil. **VERIFICADO**.

## Convenciones de código UI — VERIFICADO
- Un componente por archivo, `export default function`, props tipadas con `type XxxProps`.
- Nombres de funciones/estado en español (`anterior`, `siguiente`, `puntoActivo`, `menuAbierto`).
- `<img>` en lugar de `next/image` con `eslint-disable-next-line`.
- Iconos SVG inline; emojis para categorías y logo (🌿).
- Imports relativos (`../../data/mock-data`), algunos con rutas redundantes (`../../components/ui/...` desde `components/home`).
- Código comentado conservado (flechas de PromoBanner, SectionHeader en Categorias).

## Clases que no producen estilo — PARCIAL
`text-muted` y `text-md` en `Categorias.tsx:47` (no hay token `muted` ni tamaño `md`); `max-w-7.5xl` (arriba).

## Formularios y tablas
No hay formularios funcionales (solo el buscador sin acción) ni tablas. **VERIFICADO**.

## Lineamientos para nuevos desarrollos
1. Colores solo vía tokens; añadir tokens nuevos en `colors.css`.
2. Nuevas secciones del home: reutilizar el contenedor tarjeta + `SectionHeader`.
3. Mantener el estilo de precios/badges existente (ver `business-rules.md`).
4. Componentes cliente pequeños y aislados; datos siempre por props desde la página.
5. Textos en español (es-MX), `aria-label` en botones de icono.
