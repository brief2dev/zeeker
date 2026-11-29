# Reglas de seguridad y operación

- No hay secretos en el repo; `.env*` está en `.gitignore`. El despliegue lee `./app/.env.${ENV}` (fuera del repo). Nunca leer, imprimir ni commitear esos archivos.
- Variables expuestas al navegador deben llevar prefijo `NEXT_PUBLIC_`; nada sensible con ese prefijo.
- Si se añade una API real, el acceso va en `src/services/` y se ejecuta en servidor (Server Components / Route Handlers); no exponer tokens al cliente.
- Al permitir nuevos dominios de imágenes, usar `images.remotePatterns` con protocolo y hostname explícitos.
- `dockerfile` y `docker-compose.yml` forman parte de una infraestructura externa (`infra_net`, variables `PROJECT`, `MUNICIPIO_CODE`, `ENV`). No modificarlos sin autorización.
- No hacer commits ni push sin pedirlo el usuario. No restaurar ni borrar `AGENTS.md`/`CLAUDE.md` sin confirmación.
