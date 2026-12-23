/* Junta los ejemplos de la biblioteca de componentes con su código y con la explicación que cada pieza
   lleva al principio de su archivo. Para añadir una pieza basta con poner su ejemplo en su carpeta. */
import * as trazos from './trazos.js';
import codigoTrazos from './trazos.js?raw';

const nombreDe = archivo => archivo.match(/([^/]+)\.\w+$/)[1];
const porNombre = archivos => Object.fromEntries(Object.entries(archivos).map(([f, v]) => [nombreDe(f), v]));

const PIEZAS = porNombre(import.meta.glob('../../src/componentes/*.vue', { eager: true, import: 'default' }));
const FUENTES = porNombre(
  import.meta.glob('../../src/componentes/*.vue', { eager: true, query: '?raw', import: 'default' }),
);
const EJEMPLOS = porNombre(import.meta.glob('./componentes/*.vue', { eager: true, import: 'default' }));
const CODIGOS = porNombre(import.meta.glob('./componentes/*.vue', { eager: true, query: '?raw', import: 'default' }));
const RETOS = porNombre(import.meta.glob('./talleres/*.js', { eager: true, import: 'default' }));
const CODIGOS_RETOS = porNombre(import.meta.glob('./talleres/*.js', { eager: true, query: '?raw', import: 'default' }));

/* El primer comentario de un archivo, sin las marcas ni los saltos de línea */
const explica = codigo => (codigo.match(/\/\*([^]*?)\*\//)?.[1] ?? '').replace(/\s+/g, ' ').trim();
const datosDe = pieza => Object.keys(pieza.props ?? {}).filter(p => !p.endsWith('Modifiers'));

export const COMPONENTES = Object.keys(EJEMPLOS).map(nombre => ({
  imagen: `componente-${nombre.toLowerCase()}`,
  nombre,
  explica: explica(FUENTES[nombre]),
  datos: datosDe(PIEZAS[nombre]),
  ejemplo: EJEMPLOS[nombre],
  codigo: CODIGOS[nombre],
}));

export const TALLERES = Object.entries(RETOS).map(([tipo, reto]) => ({
  imagen: `actividad-${tipo}`,
  tipo,
  reto,
  codigo: CODIGOS_RETOS[tipo],
}));

/* Cada dibujo de trazos.js, con el comentario que tiene encima y las funciones que usa */
const CON_COMENTARIO = /\/\* ((?:(?!\*\/)[^])*) \*\/\n(?:\/\/ .*\n)?export const (\w+) = \(\) =>\s*([^]*?);\n(?=\n|$)/g;
export const TRAZOS = [...codigoTrazos.matchAll(CON_COMENTARIO)].map(([, explica, nombre, codigo]) => ({
  imagen: `dibujo-${nombre}`,
  nombre,
  explica,
  dibujo: String(trazos[nombre]()),
  codigo: codigo.replace(/\n {2}/g, '\n'),
  funciones: [...new Set([...codigo.matchAll(/(?<![.\w])([a-z]\w*)\(/g)].map(m => m[1]))],
}));
