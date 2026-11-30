# Reglas de negocio

Solo se listan reglas presentes en el código. No hay documentación funcional externa en el repo.

## Precio de oferta — VERIFICADO
- Precio final = `precioOriginal × (1 − descuento/100)` (`src/lib/precio.ts:1-3`; duplicado en `OfertasTrending.tsx:72-73`).
- Si precio final ≤ 0 → se muestra **"Gratis"** y no se muestra el precio tachado (`descuento: 100` en `of-5`).
- Si `descuento > 0` → precio original tachado (redondeado, sin decimales, `es-MX`) y badge rojo `"-{descuento}%"` (`OfertaCard.tsx`, `producto/[slug]/page.tsx`).
- Precio final con 2 decimales: enteros + centavos en superíndice.
- Moneda: símbolo `$` sin código; se asume MXN por locale `es-MX`. **HIPÓTESIS** (no hay campo moneda).

## Meses sin intereses — VERIFICADO
- Si la oferta tiene `cuotas`, se muestra `"{meses} meses sin intereses de ${monto}"`. El monto es dato, no se calcula.

## Entrega — VERIFICADO
- `entrega` es texto libre. Si `entregaDestacada` → badge verde; si no → texto verde con icono de rayo.

## Vigencia — PARCIAL
- `vigenciaHasta` solo se muestra ("Vigente hasta …"). No se ocultan ofertas vencidas ni se valida la fecha. Si la regla de negocio requiere ocultarlas está **PENDIENTE** de definir.

## Comercios — VERIFICADO
- Destacados: `destacado === true` → sección "Comercios destacados" y badge "Destacado" en la tarjeta.
- Rating: número mostrado con 1 decimal; no hay origen ni cálculo (no hay reseñas).
- Conteo por categoría: número de comercios cuya `categoriaSlug` coincide; singular/plural "comercio(s)" (`Categorias.tsx:30,45`).

## Publicidad / Comercio Premium — PARCIAL
- Existen anuncios "Comercio Premium" con variante de color `primary`/`secondary` enlazados a `/comercio/{slug}` (`BannerPublicidad.tsx`).
- Cómo se contrata o asigna "Premium", "Planes y precios" y "Publica tu comercio" no está implementado (enlaces `#`). **PENDIENTE**.

## Banners promocionales — VERIFICADO
- Rotación automática cada 6000 ms con indicadores clicables; se pausa con hover/foco y no rota con `prefers-reduced-motion`. Si no hay banners, la portada muestra solo el titular (`PromoBanner.tsx`).

## Funcionalidades anunciadas sin implementar — VERIFICADO
Búsqueda (formulario sin acción), publicación de comercios, planes y precios, centro de ayuda, contacto, navegación por categoría (los chips de categoría enlazan a `#destacados`, no filtran).

## Roles, permisos, estados y transiciones
No existen en el código. **VERIFICADO**. Cualquier flujo de alta de comercio, moderación o compra es **PENDIENTE**.

## Dependencias con otros módulos de iGrip
Ninguna detectada en código. **PENDIENTE** de confirmar con el equipo.
