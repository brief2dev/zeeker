# Zeekeers — directorio/marketplace de comercio local (Ticul, Yucatán)

Frontend Next.js (App Router) sin backend propio: todos los datos vienen de `src/data/mock-data.ts` a través de `src/services/comercios.ts`. No hay base de datos, API, autenticación ni variables de entorno en el código.

<!-- Regla heredada de AGENTS.md (create-next-app). Se conserva literalmente. -->
## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## Stack
- Next.js 16.2.9 (App Router, Turbopack), React 19.2.4, TypeScript 5 (`strict`), Tailwind CSS v4 (`@theme` en CSS, sin `tailwind.config`), ESLint 9 (`eslint-config-next`).
- Dependencias instaladas sin uso actual: `framer-motion`, `react-icons`.
- Node 20 en Docker (`dockerfile`).

## Comandos
- `npm run dev` · `npm run build` · `npm run lint`
- Verificación de tipos: `npx tsc --noEmit`
- No hay tests configurados.

## Estructura
- `src/app/` rutas: `/` (home), `/comercio/[slug]`, `/producto/[slug]`. `layout.tsx` monta `Navbar` + `Footer`.
- `src/components/{home,layout,ui}/` componentes (un componente por archivo, `export default`).
- `src/services/comercios.ts` única capa de acceso a datos — los componentes y páginas NO deben importar `mock-data` salvo para `type`.
- `src/lib/precio.ts` cálculo y formato de precios; `src/lib/fecha.ts` fechas `YYYY-MM-DD` en hora local.
- `src/styles/colors.css` paleta y fuentes (fuente única del tema); `globals.css` define `.titular` y `.cifra`.

## Reglas clave
- Colores: solo tokens de `src/styles/colors.css` (`bg-primary`, `text-text-muted`…). Nada de hex sueltos en componentes.
- Precios: usar `calcularPrecioFinal` / `formatearPrecio` / `formatearPrecioEntero` de `src/lib/precio.ts`; no duplicar la fórmula.
- Server Components por defecto; `"use client"` solo para estado/efectos (carruseles, menú móvil).
- El alias `@/*` apunta a `src/*` (`@/services/comercios`, `@/lib/precio`). El código anterior usa imports relativos; ambos son válidos.
- Textos de UI, nombres de dominio y variables en español (`comercio`, `oferta`, `precioOriginal`).
- Idioma de commits: mensajes cortos en minúsculas, en español, sin convención formal.

## Estado conocido (nov 2026)
- `npx tsc --noEmit`, `npm run lint` y `npm run build` pasan (el build avisa que no hay métricas de respaldo para Atkinson Hyperlegible Next; es inofensivo).
- UI rediseñada con identidad propia (añil/achiote/maíz, Bricolage Grotesque + Atkinson Hyperlegible Next); ver `docs/claude-context/frontend.md`.
- `AGENTS.md` y el `CLAUDE.md` original (`@AGENTS.md`) están borrados en el working tree sin commit; su contenido se conserva arriba.

## Contexto ampliado
- `docs/claude-context/architecture.md` — arquitectura, flujo de datos, despliegue.
- `docs/claude-context/data-model.md` — tipos y relaciones del mock.
- `docs/claude-context/business-rules.md` — reglas de negocio verificadas.
- `docs/claude-context/frontend.md` — sistema visual y componentes.
- `docs/claude-context/integrations.md` — servicios externos e infraestructura.
- `docs/claude-context/technical-debt.md` — riesgos, bugs y pendientes.
- `.claude/rules/` — reglas por tema (Next.js, estilo, datos, seguridad).
