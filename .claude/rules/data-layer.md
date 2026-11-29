---
paths:
  - "src/data/**"
  - "src/services/**"
  - "src/lib/**"
  - "src/app/**"
---
# Reglas de la capa de datos

- `src/services/comercios.ts` es la única puerta a los datos. Páginas y componentes llaman funciones `getXxx()`; nunca importan los arrays de `src/data/mock-data.ts` (solo `import type`).
- Al añadir una consulta nueva (como `getOfertaBySlug`), créala en el servicio, tipada con los tipos de `mock-data.ts`.
- Las funciones del servicio hoy son síncronas. Si se migra a una API real, pasarán a `async`; las páginas ya son Server Components y pueden `await`. Cambiar la firma implica actualizar todos los llamadores (`src/app/page.tsx`, rutas `[slug]`).
- Relaciones por slug (`comercioSlug`, `categoriaSlug`), no por id. Mantener los slugs únicos y en kebab-case.
- Lógica de precio solo en `src/lib/precio.ts`. `OfertasTrending.tsx` aún duplica la fórmula: no repliques ese patrón.
- Fechas (`vigenciaHasta`) son strings `YYYY-MM-DD`; `new Date("YYYY-MM-DD")` se interpreta en UTC y puede mostrar el día anterior en México.
