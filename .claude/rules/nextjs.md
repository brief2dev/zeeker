---
paths:
  - "src/app/**"
  - "next.config.ts"
---
# Reglas Next.js 16 (App Router)

- Antes de usar cualquier API de Next, consulta `node_modules/next/dist/docs/` (versión 16.2.9). Cambios relevantes ya confirmados en `02-guides/upgrading/version-16.md`:
  - `params` en páginas dinámicas es una `Promise`: `const { slug } = await params` (patrón ya usado en `src/app/comercio/[slug]/page.tsx`).
  - `middleware` pasa a llamarse `proxy` (runtime nodejs).
  - `images.domains` está deprecado → usar `images.remotePatterns`.
- Rutas dinámicas: exportar `generateStaticParams()` desde el servicio y llamar `notFound()` cuando el slug no exista (patrón existente).
- Server Components por defecto. Añadir `"use client"` solo si el componente usa estado, efectos, refs o eventos.
- Metadatos globales en `src/app/layout.tsx` (`export const metadata`). Si se añade una ruta nueva, considerar `generateMetadata`.
- No crear carpeta `pages/`; todo va en `src/app/`.
- `output: 'standalone'` es requerido por el `dockerfile` pero no está en `next.config.ts`: no lo cambies sin coordinarlo con el despliegue.
