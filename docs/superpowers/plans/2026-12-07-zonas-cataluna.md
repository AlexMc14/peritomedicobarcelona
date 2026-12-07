# Fichas locales nuevas en Cataluña — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Objetivo:** 6 fichas locales (Girona, Tarragona, Lleida, Santa Coloma, Cerdanyola, Vilanova) con datos propios verificados.
**Arquitectura:** `LocalLayout` sin estructura nueva. Alta en `zonas.ts`. Script de similitud.
**Spec:** `docs/superpowers/specs/2026-12-07-zonas-cataluna-design.md`

## Restricciones globales
- `docs/guia-redaccion-seo-geo.md` §1 y §5. Cada dato local enlazado a una fuente oficial (la lista va en la PR).
- Menos del 30 % de frases compartidas entre fichas locales.

## Riesgos a revisar
1. Un dato que no se puede verificar (hospital o partido judicial): se deja fuera y no se rellena.
2. Afirmaciones de experiencia («trabajamos habitualmente») en las props o en el layout.
3. Una ficha nueva sin 3 enlaces entrantes: el check de enlazado falla.
4. Palabras prohibidas («gratis», «gratuito», «sin coste»): `grep` antes de hacer commit.

### Tarea 1: script de similitud
- `scripts/check-similitud.mjs <fichero…>`: extrae las frases (separadas por `.`, de más de 8 palabras) de las props de texto de cada `src/pages/perito-medico-*.astro`, normalizadas. Para cada ficha indicada calcula el % de sus frases que aparecen en cualquier otra ficha local. Sale con código ≠ 0 si alguna supera el 30 %.
- Self-check: dos fichas existentes, Sabadell frente a Terrassa, dan un % razonable. Commit.

### Tarea 2: layout y hub
- `LocalLayout`: quitar «Trabajamos habitualmente… lo que agiliza el análisis» y sustituirlo por una frase neutra sobre de qué centro sale la historia clínica. Barra lateral: «toda Cataluña».
- `zonas.ts`: tipo `grupo` + `'cataluna'`, con 6 entradas. Hub: quitar «Vilanova i la Geltrú» de `ciudadesSinPagina`.

### Tarea 3: seis fichas
- Una por fichero con `LocalLayout`: `pageTitle` ≤ 65 caracteres, `description` 120-160, `intro` como respuesta directa, y `localContext`, `hospitals`, `courts` y 3-4 FAQ propias con los datos verificados.
- `node scripts/check-similitud.mjs` sobre las 6 en verde, `npm run build` en verde, `grep` de palabras prohibidas vacío. Commit y PR contra `master`.
