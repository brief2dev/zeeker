# Arquitectura — Zeekeers

Clasificación: **VERIFICADO** (código/config), **PARCIAL**, **PENDIENTE**, **HIPÓTESIS**.

## Identificación
| Aspecto | Valor | Estado | Evidencia |
|---|---|---|---|
| Nombre | `zeekeers` (paquete); marca y metadata "Zeekers" (antes la metadata decía "ComerciosYuc") | VERIFICADO | `package.json`, `src/components/layout/Navbar.tsx:15`, `src/app/layout.tsx:18` |
| Propósito | Directorio/marketplace de comercios locales y sus ofertas en Ticul, Yucatán | VERIFICADO | `src/app/layout.tsx:19`, `Footer.tsx:12` |
| Tipo | Frontend web, sin backend propio | VERIFICADO | no existen `route.ts`, `api/`, ORM ni drivers de BD |
| Framework | Next.js 16.2.9 App Router, React 19.2.4 | VERIFICADO | `package.json`, `node_modules/next/package.json` |
| Lenguaje | TypeScript (strict), CSS (Tailwind v4) | VERIFICADO | `tsconfig.json`, `postcss.config.mjs` |
| Punto de entrada | `src/app/layout.tsx` (layout raíz) → `src/app/page.tsx` | VERIFICADO | — |
| Relación con iGrip | No hay referencias a iGrip en el código | PENDIENTE | búsqueda sin coincidencias |

## Capas
```
src/app/            Rutas (Server Components)  ──┐
src/components/     Presentación (server/client)  │ props
src/services/       Acceso a datos (getXxx)   <──┘
src/data/           Mock en memoria + tipos
src/lib/            Utilidades puras (precio)
src/styles/         Tokens de diseño (Tailwind @theme)
```
- Las páginas llaman al servicio y pasan datos por props; los componentes no consultan datos por sí mismos. **VERIFICADO** (`src/app/page.tsx:16-29`).
- El servicio es una fachada intencional para sustituir el mock por una API sin tocar componentes. **VERIFICADO** (comentario en `src/services/comercios.ts:14-15`).
- Las funciones del servicio son síncronas; no hay `fetch`, caché ni revalidación. **VERIFICADO**.

## Rutas
| Ruta | Archivo | Render | Estado |
|---|---|---|---|
| `/` | `src/app/page.tsx` | Server Component estático; secciones: PromoBanner, Categorias, BannerPublicidad, OfertasTrending, ComerciosDestacados | VERIFICADO |
| `/comercio/[slug]` | `src/app/comercio/[slug]/page.tsx` | SSG vía `generateStaticParams` + `generateMetadata`, `notFound()` si no existe; plantilla descrita en `frontend.md` | VERIFICADO |
| `/producto/[slug]` | `src/app/producto/[slug]/page.tsx` | SSG vía `generateStaticParams` + `generateMetadata`; enlazada desde `OfertaCard`; plantilla descrita en `frontend.md` | VERIFICADO |

Navegación interna adicional por anclas `#destacados`, `#ofertas` (ids en `SectionHeader`). Enlaces `href="#"` = funcionalidades no implementadas (publicar comercio, planes, ayuda, contacto). **VERIFICADO**.

## Componentes cliente
`Navbar` (menú móvil), `PromoBanner` (autoplay 5 s), `Categorias` y `OfertasTrending` (carruseles), `CarouselArrows`. El resto son Server Components. **VERIFICADO**.

## Autenticación, autorización, sesiones
No existen. No hay roles ni usuarios. **VERIFICADO**.

## Validación y errores
- Única validación: slug inexistente → `notFound()` (404 por defecto de Next; no hay `not-found.tsx` ni `error.tsx`). **VERIFICADO**.
- Búsqueda del Navbar: `onSubmit` hace `preventDefault()` sin lógica. **VERIFICADO** (`Navbar.tsx:23`).

## Configuración y entorno
- Sin variables de entorno leídas en el código. **VERIFICADO**.
- `next.config.ts`: solo `images.domains: ['via.placeholder.com']` (deprecado, y las imágenes reales vienen de `picsum.photos` vía `<img>`, por lo que no aplica). **VERIFICADO**.
- `tsconfig.json`: alias `@/*` → `./src/*` (corregido el 2026-11-29; antes apuntaba a la raíz); `include` contiene `src/app/components/Hero.js`, inexistente. **VERIFICADO**.

## Despliegue
- `dockerfile` multi-etapa (node:20-alpine) que copia desde `app/` y ejecuta `.next/standalone/server.js`. **VERIFICADO**.
- El repo no tiene carpeta `app/` en la raíz → el Dockerfile espera que este repo esté clonado como `app/` dentro de otro directorio de infraestructura. **HIPÓTESIS** (coherente con `docker-compose.yml`: `env_file: ./app/.env.${ENV}`).
- `next.config.ts` no define `output: 'standalone'` → la etapa runner fallaría al copiar `.next/standalone`. **VERIFICADO** (config) / build no ejecutado.
- `docker-compose.yml`: servicio `nextjs`, red externa `infra_net`, etiquetas `project`, `municipio`, `env` → despliegue multi-municipio en infraestructura compartida. **HIPÓTESIS** sobre el modelo multi-tenant.
- `README.md` es el genérico de create-next-app (menciona Vercel). **VERIFICADO**.

## Git
- Rama única `main` (local y `origin/main`). **VERIFICADO**.
- Commits cortos en español, minúsculas, sin prefijos convencionales (`add baner publicitario`, `new cards`). **VERIFICADO**.
- `.gitattributes` fuerza LF. `Untitled-1.md` es un árbol de archivos desactualizado generado por extensión. **VERIFICADO**.
- `AGENTS.md`/`CLAUDE.md` originales borrados en el working tree sin commit; su regla se preservó en el nuevo `CLAUDE.md`. **VERIFICADO**.
