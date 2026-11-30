# Riesgos y deuda técnica

Auditoría del 2026-11-29 con `npx tsc --noEmit` y `npx eslint src`. Tras corregir #1 y #2 se verificó también `npm run build` (OK, 17 páginas estáticas).

## Críticos
| # | Hallazgo | Estado | Evidencia |
|---|---|---|---|
| 1 | ~~El build fallaba~~ — **RESUELTO 2026-11-29**: alias `@/*` → `./src/*` en `tsconfig.json`. `tsc` y `npm run build` pasan. | VERIFICADO | `tsconfig.json` `paths` |
| 2 | ~~`getOfertaBySlug` no existía~~ — **RESUELTO 2026-11-29**: añadida en `src/services/comercios.ts`. | VERIFICADO | `services/comercios.ts` |
| 3 | ~~`/producto/[slug]` sin enlaces~~ — **RESUELTO 2026-11-29**: `OfertaCard` enlaza a `/producto/{slug}`. | VERIFICADO | `components/home/OfertaCard.tsx` |
| 4 | Docker: el `dockerfile` copia `.next/standalone`, pero `next.config.ts` no define `output: 'standalone'`; además copia desde `app/`, que no existe en este repo. | VERIFICADO | `dockerfile`, `next.config.ts` |

## Medios
| # | Hallazgo | Estado | Evidencia |
|---|---|---|---|
| 5 | `images.domains` deprecado en Next 16; además no aplica porque se usa `<img>`. | VERIFICADO | `next.config.ts`; `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` |
| 6 | ~~Fechas en UTC mostraban el día anterior~~ — **RESUELTO 2026-11-29**: `src/lib/fecha.ts` (`formatearFecha`); verificado en navegador. | VERIFICADO | `lib/fecha.ts` |
| 7 | Ofertas vencidas siguen mostrándose (todas las del mock vencieron en jun–jul 2026). | VERIFICADO | `mock-data.ts` |
| 8 | Fecha en Footer (`new Date().getFullYear()`) en Server Component estático queda congelada al año del build. | HIPÓTESIS | `Footer.tsx:43` |
| 9 | ~~Lógica de precio duplicada~~ — **RESUELTO 2026-11-29**: `OfertaCard` usa `src/lib/precio.ts`. | VERIFICADO | `components/home/OfertaCard.tsx` |
| 10 | ~~Clases Tailwind sin efecto~~ — **RESUELTO 2026-11-29**: eliminadas en el rediseño. | VERIFICADO | búsqueda sin coincidencias |
| 11 | ~~Responsive con `px-12` fijo~~ — **RESUELTO 2026-11-29**: contenedor `px-4 sm:px-6`; sin scroll horizontal a 375 px. | VERIFICADO | navegador |
| 12 | Marca unificada como "Zeekers" en metadata y UI (2026-11-29). Sigue la inconsistencia Ticul (textos) vs Mérida (datos del mock) y el paquete `zeekeers`. | VERIFICADO | `mock-data.ts`, `package.json` |
| 13 | `tsconfig.json` incluye `src/app/components/Hero.js`, inexistente. | VERIFICADO | `tsconfig.json` |

## Bajos
- Dependencias sin uso: `framer-motion`, `react-icons`. **VERIFICADO**.
- ~~Warnings ESLint~~ — resueltos en el rediseño; `eslint src` sin avisos. **VERIFICADO**.
- Código comentado y `\` suelto en comentario de `services/comercios.ts:15`. **VERIFICADO**.
- Sin `not-found.tsx`, `error.tsx`, `loading.tsx`. **VERIFICADO**.
- Sin tests ni CI. **VERIFICADO**.
- `README.md` genérico; `Untitled-1.md` desactualizado. **VERIFICADO**.
- ~~Paleta incoherente~~ — rehecha en el rediseño (ver `frontend.md`). **VERIFICADO**.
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
