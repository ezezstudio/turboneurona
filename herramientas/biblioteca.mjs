/* Escribe docs/COMPONENTES.md: npm run biblioteca
   El texto sale de los comentarios de cada pieza; el código, de docs/ejemplos/; y las imágenes, de verlos en un navegador.
   Con --texto no rehace las imágenes. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const RAIZ = fileURLToPath(new URL('../', import.meta.url));

/* El comentario del principio de un archivo, tal como está escrito */
const comentarioDe = archivo =>
  readFileSync(join(RAIZ, archivo), 'utf8')
    .match(/\/\*([^]*?)\*\//)[1]
    .trim()
    .replace(/^ {3}/gm, '');
/* Las rutas de los ejemplos, vistas desde la carpeta de un simulador */
const desdeSimulador = codigo => codigo.trim().replaceAll("'../../../src/", "'../../../");
const bloque = (lenguaje, codigo) => `\`\`\`${lenguaje}\n${codigo}\n\`\`\``;
const imagen = (nombre, texto) => `![${texto}](imagenes/${nombre}.png)`;
const enlaces = lista => lista.map(([texto, titulo]) => `[\`${texto}\`](#${ancla(titulo)})`).join(' · ');
/* La dirección que GitHub da a cada título */
const ancla = titulo =>
  titulo
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');

export function escribe({ COMPONENTES, TALLERES, TRAZOS }) {
  const funciones = new Map(TRAZOS.flatMap(t => t.funciones.map(f => [f, t.explica])).reverse());
  const deTrazos = [...new Set(TRAZOS.flatMap(t => t.funciones))].map(f => [f, funciones.get(f)]);
  return `<!-- Este archivo lo escribe «npm run biblioteca». Para cambiarlo, cambia los comentarios de las piezas o docs/ejemplos/. -->

# Biblioteca de componentes

Las piezas con las que se hacen las actividades, con su código para copiar. Los pasos para crear una están en [CONTRIBUTING.md](../CONTRIBUTING.md), y el aspecto que tiene que tener, en la [guía de estilo](../GUIA-DE-ESTILO.md).

Para tocarlas en vez de verlas, ejecuta \`npm run dev\` y abre \`/docs/ejemplos/galeria.html\`.

- **[Un \`lab\`](#un-lab):** un dibujo con mandos. Funciones para dibujar: ${enlaces(deTrazos)}
- **[Un \`taller\`](#un-taller):** varias actividades. Tipos: ${enlaces(TALLERES.map(t => [t.tipo, `Actividad ${t.tipo}`]))}
- **[Componentes](#componentes)** para páginas propias: ${enlaces(COMPONENTES.map(c => [c.nombre, c.nombre]))}

## Un \`lab\`

Es la forma normal de hacer una actividad. \`npm run nuevo\` crea una completa, con cada parte explicada.

${bloque('text', comentarioDe('src/componentes/Laboratorio.vue'))}

Las funciones para dibujar se importan de \`src/motor/trazos.js\`. Cada una devuelve un trozo de SVG, y se suman.

${TRAZOS.map(t => `### ${t.explica}\n\n${imagen(t.imagen, t.explica)}\n\n${bloque('js', t.codigo)}`).join('\n\n')}

## Un \`taller\`

${bloque('text', comentarioDe('src/componentes/Taller.vue'))}

Cada actividad es un objeto de la lista \`retos\`. Se pueden mezclar tipos.

${TALLERES.map(t => `### Actividad ${t.tipo}\n\n${imagen(t.imagen, `Actividad de tipo ${t.tipo}`)}\n\n${bloque('js', desdeSimulador(t.codigo))}`).join('\n\n')}

## Componentes

Para las páginas propias, las que no caben en un \`lab\` ni en un \`taller\`. Los que no se importan en el ejemplo están disponibles en todas partes.

${COMPONENTES.map(
  c =>
    `### ${c.nombre}\n\n${bloque('text', comentarioDe(`src/componentes/${c.nombre}.vue`))}\n\nDatos que recibe: ${c.datos.map(d => `\`${d}\``).join(', ')}.\n\n${imagen(c.imagen, `Ejemplo de ${c.nombre}`)}\n\n${bloque('vue', desdeSimulador(c.codigo))}`,
).join('\n\n')}
`;
}

/* Una foto de cada ejemplo */
async function fotografia(vite, nombres) {
  const { abreNavegador, espera } = await import('../tests/ayuda.mjs');
  const navegador = await abreNavegador(820, 900);
  try {
    await navegador.ve(`${vite.resolvedUrls.local[0]}docs/ejemplos/galeria.html?fijo`);
    while (!(await navegador.js(`!!document.querySelector('main section')`))) await espera(100);
    await navegador.js('document.fonts.ready.then(() => true)');
    await espera(1000);
    const carpeta = join(RAIZ, 'docs/imagenes');
    rmSync(carpeta, { recursive: true, force: true });
    mkdirSync(carpeta, { recursive: true });
    for (const nombre of nombres) {
      const caja = await navegador.js(`(() => {
        const { x, y, width, height } = document.getElementById('${nombre}').getBoundingClientRect();
        return { x: x + scrollX, y: y + scrollY, width, height };
      })()`);
      const { data } = await navegador.cdp('Page.captureScreenshot', {
        captureBeyondViewport: true,
        clip: { ...caja, scale: 1.5 },
      });
      writeFileSync(join(carpeta, `${nombre}.png`), Buffer.from(data, 'base64'));
    }
    const errores = navegador.errores();
    if (errores.length) throw new Error(`Hay ejemplos que fallan:\n${errores.join('\n')}`);
  } finally {
    await navegador.cierra();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const vite = await createServer({ root: RAIZ, logLevel: 'error', server: { port: 5180 } });
  await vite.listen();
  try {
    const ejemplos = await vite.ssrLoadModule('/docs/ejemplos/index.js');
    const { COMPONENTES, TALLERES, TRAZOS } = ejemplos;
    if (!process.argv.includes('--texto'))
      await fotografia(
        vite,
        [...TRAZOS, ...TALLERES, ...COMPONENTES].map(e => e.imagen),
      );
    writeFileSync(join(RAIZ, 'docs/COMPONENTES.md'), escribe(ejemplos));
    console.log(`${TRAZOS.length + TALLERES.length + COMPONENTES.length} ejemplos`);
  } finally {
    await vite.close();
  }
  process.exit();
}
