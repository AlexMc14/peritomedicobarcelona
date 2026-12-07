// Uso: node scripts/check-similitud.mjs src/pages/perito-medico-x.astro [...]
// Para cada ficha indicada, % de sus grupos de 5 palabras seguidas que también aparecen en la ficha
// local más parecida (src/pages/perito-medico-*.astro). Falla si supera el 30 % (§5.2 del plan de contenidos).
// Solo cuenta el texto de las props (cadenas largas del frontmatter y atributos), no el layout.
import { readFileSync, readdirSync } from 'node:fs';

const UMBRAL = 30;
const N = 5;
const DIR = 'src/pages/';
const gramas = (ruta) => {
  const palabras = [...readFileSync(ruta, 'utf8').matchAll(/(["'`])((?:(?!\1)[^\n]){40,})\1/g)]
    .map((m) => m[2]).join(' ').toLowerCase()
    .replace(/[^a-záéíóúñüçàèòï·0-9 ]/gi, ' ').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i + N <= palabras.length; i++) set.add(palabras.slice(i, i + N).join(' '));
  return set;
};

const fichas = readdirSync(DIR).filter((f) => /^perito-medico-.*\.astro$/.test(f)).map((f) => DIR + f);
const cache = new Map(fichas.map((f) => [f, gramas(f)]));
let falla = false;
for (const ruta of process.argv.slice(2)) {
  const mios = cache.get(ruta) ?? gramas(ruta);
  let peor = { pct: 0, con: '-' };
  for (const [otra, suyos] of cache) {
    if (otra === ruta) continue;
    const pct = Math.round((100 * [...mios].filter((g) => suyos.has(g)).length) / (mios.size || 1));
    if (pct > peor.pct) peor = { pct, con: otra };
  }
  console.log(`${peor.pct}%\t${ruta}\t(más parecida: ${peor.con})`);
  if (peor.pct > UMBRAL) falla = true;
}
process.exit(falla ? 1 : 0);
