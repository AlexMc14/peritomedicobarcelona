# Fichas locales nuevas en Cataluña — diseño

**Fecha:** 2026-12-07 · **Rama:** `feat/zonas-cataluna` → PR contra `master`

## Por qué
El titular quiere más visitas y contactos de zonas concretas.

## Cambio respecto a la primera idea
Al principio se propusieron fichas por distrito de Barcelona. Se descartaron porque el estudio de keywords (`perito-informes/barcelona-plan-contenidos.md`, §1 y §5.2) no encuentra búsquedas de «perito médico + distrito». Las zonas con búsquedas son Girona, Tarragona y Lleida (ficha #23). El plan las condicionaba a que el perito pudiera ratificar en los juzgados de esas ciudades. **El titular lo ha confirmado (2026-12-07).**

## Objetivo
Seis fichas nuevas:
- **Provincias:** `/perito-medico-girona/`, `/perito-medico-tarragona/`, `/perito-medico-lleida/` (#23).
- **Área metropolitana:** `/perito-medico-santa-coloma-gramenet/` (#20), `/perito-medico-cerdanyola/` (#21), `/perito-medico-vilanova-garraf/` (#22).

**No objetivos:** distritos de Barcelona, landings de «servicio × municipio» o por hospital (§5.2), y reescribir las fichas antiguas.

**Antiobjetivo:** páginas casi iguales cambiando el nombre (*doorway pages*).

## Restricciones
- Se aplica `docs/guia-redaccion-seo-geo.md`: nada inventado ni experiencia que no se pueda demostrar («trabajamos habitualmente con el hospital X»), cada dato local con fuente oficial, sin «gratis» ni sus variantes, y sin datos personales del perito.
- Cada ficha tiene al menos 3 elementos que no sirvan para otra (§5.2.3): el hospital de referencia y por qué importa (ICS o concertado), sus juzgados, un problema típico de la zona (vías o sector) y FAQ propias.
- Ninguna ficha comparte más del 30 % de sus frases con otra ficha local. Se comprueba con `scripts/check-similitud.mjs`.
- Alta en `src/data/zonas.ts`. `npm run build` (que incluye el check de enlazado) en verde.

## Enfoques
1. **Fichas con `LocalLayout` y datos propios verificados (elegido).**
2. Distritos de Barcelona: no tienen búsquedas.
3. Landings «servicio × municipio»: páginas finas, descartadas en §5.2.

## Decisiones mías
- `LocalLayout` hoy dice «Trabajamos habitualmente con documentación… de los centros» (experiencia que no se puede demostrar) y «Atendemos casos de toda el área metropolitana», que no encaja en Girona. Se cambia por una frase neutra y por «toda Cataluña». Afecta a todas las fichas, pero solo para quitar una afirmación que la guía prohíbe.
- Vilanova i la Geltrú sale de la lista «Otras poblaciones» del hub al tener ya ficha propia.
- Las provincias van en `zonas.ts` con `grupo: 'cataluna'`.
