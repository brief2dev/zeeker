# Riesgos y deuda técnica

Auditoría del 2026-11-29 con `npx tsc --noEmit` y `npx eslint src`. Tras corregir #1 y #2 se verificó también `npm run build` (OK, 17 páginas estáticas).

## Críticos
| # | Hallazgo | Estado | Evidencia |
|---|---|---|---|
| 1 | ~~El build fallaba~~ — **RESUELTO 2026-11-29**: alias `@/*` → `./src/*` en `tsconfig.json`. `tsc` y `npm run build` pasan. | VERIFICADO | `tsconfig.json` `paths` |
| 2 | ~~`getOfertaBySlug` no existía~~ — **RESUELTO 2026-11-29**: añadida en `src/services/comercios.ts`. | VERIFICADO | `services/comercios.ts` |
| 3 | La página `/producto/[slug]` no es enlazada desde ningún lado: `OfertasTrending` enlaza ofertas a `/comercio/{slug}`. | VERIFICADO | `OfertasTrending.tsx:80` |
| 4 | Docker: el `dockerfile` copia `.next/standalone`, pero `next.config.ts` no define `output: 'standalone'`; además copia desde `app/`, que no existe en este repo. | VERIFICADO | `dockerfile`, `next.config.ts` |

## Medios
| # | Hallazgo | Estado | Evidencia |
|---|---|---|---|
| 5 | `images.domains` deprecado en Next 16; además no aplica porque se usa `<img>`. | VERIFICADO | `next.config.ts`; `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` |
| 6 | Fechas `YYYY-MM-DD` con `new Date()` se interpretan en UTC → en México se muestra un día antes. | HIPÓTESIS (comportamiento estándar de JS, no observado en UI) | `comercio/[slug]/page.tsx:64`, `producto/[slug]/page.tsx:98` |
| 7 | Ofertas vencidas siguen mostrándose (todas las del mock vencieron en jun–jul 2026). | VERIFICADO | `mock-data.ts` |
| 8 | Fecha en Footer (`new Date().getFullYear()`) en Server Component estático queda congelada al año del build. | HIPÓTESIS | `Footer.tsx:43` |
| 9 | Lógica de precio duplicada en `OfertasTrending.tsx` en vez de `src/lib/precio.ts`. | VERIFICADO | `OfertasTrending.tsx:72-75` |
| 10 | Clases Tailwind sin efecto: `max-w-7.5xl`, `text-muted`, `text-md`. | PARCIAL | `.next/dev` compilado; `Categorias.tsx:47` |
| 11 | Responsive: `px-12` fijo en secciones del home y `Categorias` con `-mt-42` sobre el hero; probable mala experiencia en móvil. | HIPÓTESIS | componentes home |
| 12 | Inconsistencia de marca/contenido: "ComerciosYuc" (metadata) vs "Zeekers" (UI) vs "zeekeers" (paquete); Ticul vs Mérida en datos. | VERIFICADO | `layout.tsx:18`, `Navbar.tsx:15`, `mock-data.ts` |
| 13 | `tsconfig.json` incluye `src/app/components/Hero.js`, inexistente. | VERIFICADO | `tsconfig.json` |

## Bajos
- Dependencias sin uso: `framer-motion`, `react-icons`. **VERIFICADO**.
- Warnings ESLint: import `SectionHeader` sin uso en `Categorias.tsx:6`; funciones `anterior`/`siguiente` sin uso en `PromoBanner.tsx:23,27`. **VERIFICADO**.
- Código comentado y `\` suelto en comentario de `services/comercios.ts:15`. **VERIFICADO**.
- Sin `not-found.tsx`, `error.tsx`, `loading.tsx`. **VERIFICADO**.
- Sin tests ni CI. **VERIFICADO**.
- `README.md` genérico; `Untitled-1.md` desactualizado. **VERIFICADO**.
- Tokens de `colors.css` con comentarios que no corresponden a los colores; `primary-light` salmón con `primary` azul. **VERIFICADO**.
- Accesibilidad: logos de publicidad con `alt=""` (aceptable si decorativos); emojis sin `aria-hidden`. **PARCIAL**.

## Seguridad
- Sin secretos en el repo; `.env*` ignorado. **VERIFICADO**.
- Sin entradas de usuario procesadas → superficie de ataque mínima. **VERIFICADO**.
- Imágenes de terceros (`picsum.photos`) cargadas directamente: dependencia externa sin control. **VERIFICADO**.

## Pendientes de verificar
- Relación con iGrip y con la infraestructura `infra_net` / multi-municipio.
- Origen de datos real (API, CMS, BD) y su contrato.
- Si `/producto/[slug]` debe sustituir el enlace de ofertas a `/comercio/[slug]`.
- Regla de negocio para ofertas vencidas y para "Comercio Premium".
- Render real en navegador (no se levantó el servidor durante la auditoría).
