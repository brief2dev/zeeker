# Integraciones

| Servicio | Uso | Estado | Evidencia |
|---|---|---|---|
| `picsum.photos` | Todas las imágenes del mock (comercios, ofertas, banners, logos) cargadas con `<img>` en el navegador | VERIFICADO | `src/data/mock-data.ts` |
| Google Fonts (vía `next/font/google`) | Geist / Geist Mono, descargadas y auto-hospedadas en build | VERIFICADO | `src/app/layout.tsx:2` |
| `via.placeholder.com` | Permitido en `images.domains`, sin uso en el código | VERIFICADO | `next.config.ts` |
| API backend / BD | No existe | VERIFICADO | — |
| Analítica, pagos, mapas, auth | No existen | VERIFICADO | — |

## Infraestructura de despliegue
- Red Docker externa `infra_net` y variables `PROJECT`, `MUNICIPIO_CODE`, `MUNICIPIO_NAME`, `ENV` en `docker-compose.yml`. Indica que el servicio se despliega dentro de una infraestructura común con instancias por municipio. **HIPÓTESIS** (no hay documentación de esa infraestructura en el repo).
- Logs montados en `./logs/nextjs:/app/logs`, aunque la app no escribe logs a archivo. **VERIFICADO**.

## Integración con otros módulos de iGrip
No se encontró ninguna referencia (URLs, SDKs, tipos compartidos, variables). **PENDIENTE**: confirmar si este frontend consumirá una API de otro módulo y cuál es su contrato. No asumir que sigue la arquitectura de otros módulos.

## Dependencias instaladas
| Paquete | Versión | Uso |
|---|---|---|
| next | 16.2.9 | framework |
| react / react-dom | 19.2.4 | UI |
| framer-motion | ^12.40.0 | **sin uso** |
| react-icons | ^5.6.0 | **sin uso** |
| tailwindcss / @tailwindcss/postcss | ^4 | estilos |
| typescript | ^5 | tipos |
| eslint / eslint-config-next | ^9 / 16.2.9 | lint |
