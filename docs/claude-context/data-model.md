# Modelo de datos

No hay base de datos, migraciones ni conexión. Los datos son arrays constantes en memoria en `src/data/mock-data.ts`, expuestos por `src/services/comercios.ts`. **VERIFICADO**.

> Este documento sustituye a `database.md`: no existe BD que documentar.

## Entidades (tipos TypeScript)
| Tipo | Campos | Clave | Registros mock |
|---|---|---|---|
| `Categoria` | `slug`, `nombre`, `icono` (emoji), `descripcion` | `slug` | 8 |
| `Comercio` | `slug`, `nombre`, `categoriaSlug`, `descripcion`, `imagen` (URL), `rating` (number), `ubicacion`, `destacado` (bool) | `slug` | 8 |
| `Oferta` | `id`, `slug`, `comercioSlug`, `titulo`, `precioOriginal`, `descuento` (%), `cuotas?` {`meses`,`monto`}, `entrega`, `entregaDestacada?`, `imagen`, `vigenciaHasta` (`YYYY-MM-DD`) | `id` y `slug` | 5 |
| `Banner` | `id`, `titulo`, `subtitulo`, `cta`, `href`, `imagen` | `id` | 3 |
| `BannerPublicidadComercio` | `id`, `comercioSlug`, `etiqueta`, `titulo`, `subtitulo`, `cta`, `variante` (`"primary"｜"secondary"`), `banerComercio` (URL logo), `imagen` | `id` | 4 |

Fuente: `src/data/mock-data.ts:1-52`. **VERIFICADO**.

## Relaciones (por slug, sin integridad referencial)
```
Categoria 1 ── n Comercio        (Comercio.categoriaSlug → Categoria.slug)
Comercio  1 ── n Oferta          (Oferta.comercioSlug → Comercio.slug)
Comercio  1 ── n BannerPublicidad(BannerPublicidadComercio.comercioSlug → Comercio.slug)
Banner    (independiente; href a ancla)
```
- No hay validación de que los slugs referenciados existan; los componentes toleran comercio ausente (`comercio?.nombre ?? "Comercio"` en `OfertasTrending.tsx:94`). **VERIFICADO**.
- Unicidad de slugs: se cumple en los datos actuales pero no se impone. **VERIFICADO**.

## Consultas disponibles (`src/services/comercios.ts`)
`getBanners`, `getBannerPublicidad`, `getCategorias`, `getComercios`, `getComercioBySlug`, `getComerciosDestacados`, `getComerciosPorCategoria` (sin uso), `getOfertas`, `getOfertaBySlug`, `getOfertasPorComercio`. **VERIFICADO**.

## Observaciones sobre los datos
- Ubicaciones de comercios en Mérida, mientras la marca/textos hablan de Ticul. **VERIFICADO** (inconsistencia de contenido).
- `vigenciaHasta` de todas las ofertas (jun–jul 2026) ya pasó; no hay filtrado por vigencia. **VERIFICADO**.
- `publicidad` premium-3 y premium-4 reutilizan imágenes/logo de Telar Maya (`seed/logo-telarmaya`). **VERIFICADO** (probable placeholder).
- Campo `banerComercio` (sic, "baner") — nombre a respetar mientras exista el contrato. **VERIFICADO**.
- `cuotas.monto` es un dato fijo, no calculado (209.77 = 899 × 0.7 / 3 coincide). **VERIFICADO**.

## Contrato esperado de una futura API
**PENDIENTE**: no hay especificación. Mantener los tipos actuales como contrato hasta que exista una.
