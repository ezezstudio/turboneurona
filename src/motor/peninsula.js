/* La península ibérica entre los años 720 y 1492: qué parte era de Al-Ándalus y cuál de los reinos cristianos.
   Las fronteras son aproximadas. Cada una va de oeste a este, en [longitud, latitud]; al norte están los reinos cristianos. */
import MAPAS from '../datos/mapas.json';
import { sitio } from './espana.js';
import { TINTA, circ, rotulo } from './trazos.js';

const TODA = [
  [-12, 34],
  [6, 34],
];
// prettier-ignore
export const FRONTERAS = {
  720: [[-12, 45], [-7.1, 45], [-6.9, 43.3], [-5.5, 43], [-4.2, 43.05], [-3.4, 43.1], [-2.2, 42.95], [-1.2, 42.9], [0.7, 42.75], [6, 42.75]],
  900: [[-12, 41.1], [-8.6, 41.1], [-5.7, 41.5], [-3.7, 42.2], [-2.3, 42.5], [-1.6, 42.4], [-0.5, 42.45], [0.8, 42], [1.6, 41.5], [2.1, 41.15], [6, 41.1]],
  1000: [[-12, 41.1], [-8.6, 41.1], [-5.7, 41.45], [-3.7, 41.75], [-2.4, 42.2], [-1.6, 42.2], [-0.4, 42.35], [0.8, 41.95], [1.6, 41.5], [2.1, 41.15], [6, 41.1]],
  1086: [[-12, 40.05], [-8.9, 40.05], [-6.5, 40.1], [-5, 39.75], [-3.9, 39.6], [-2.9, 40.2], [-2.3, 41.2], [-1.7, 42], [-0.5, 42.25], [0.6, 41.95], [1.2, 41.4], [1.6, 41.1], [6, 41.05]],
  1120: [[-12, 40.05], [-8.9, 40.05], [-6.5, 40.1], [-5, 39.75], [-3.9, 39.6], [-2.7, 40.2], [-1.6, 40.9], [-0.9, 41.2], [0.1, 41.75], [0.8, 41.45], [1.2, 41], [6, 40.95]],
  1180: [[-12, 38.6], [-9, 38.6], [-7.3, 39.1], [-5.5, 39.4], [-4, 38.9], [-2.9, 39], [-1.9, 39.75], [-1, 40], [0, 40.5], [0.7, 40.55], [1, 40.5], [6, 40.5]],
  1250: [[-12, 35], [-5.9, 35.9], [-5.6, 36.6], [-4.9, 37.1], [-4.2, 37.4], [-3.5, 37.75], [-2.8, 37.75], [-2, 37.5], [-1.75, 37.2], [-1.6, 36], [6, 35]],
  1492: TODA,
};
/* [nombre, longitud, latitud, año en que pasó a un reino cristiano, a qué lado va el rótulo] */
export const CIUDADES = [
  ['Santiago', -8.54, 42.88, 740, 1],
  ['Barcelona', 2.17, 41.39, 801, -1],
  ['León', -5.57, 42.6, 856, 1],
  ['Toledo', -4.02, 39.86, 1085, 1],
  ['Zaragoza', -0.88, 41.65, 1118, 1],
  ['Lisboa', -9.14, 38.72, 1147, 1],
  ['Córdoba', -4.78, 37.89, 1236, 1],
  ['Valencia', -0.38, 39.47, 1238, -1],
  ['Sevilla', -5.98, 37.39, 1248, -1],
  ['Granada', -3.6, 37.18, 1492, 1],
];

/* Contorno muy simplificado, solo para calcular qué parte ocupa cada uno */
// prettier-ignore
const CONTORNO = [[-9.2, 43.1], [-8, 43.75], [-5.8, 43.6], [-3.8, 43.45], [-1.8, 43.35], [0.7, 42.75], [3.2, 42.4], [2.1, 41.3], [0.9, 41], [-0.3, 39.6], [0.1, 38.75], [-0.7, 37.9], [-2.1, 36.75], [-4.4, 36.7], [-5.5, 36], [-6.4, 36.8], [-8.9, 37], [-9.4, 38.7], [-8.8, 40.2], [-8.7, 41.9]];
function dentro([x, y]) {
  let si = false;
  CONTORNO.forEach(([ax, ay], i) => {
    const [bx, by] = CONTORNO[(i + 1) % CONTORNO.length];
    if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) si = !si;
  });
  return si;
}
export function altura(linea, x) {
  const i = Math.max(
      1,
      linea.findIndex(p => p[0] >= x),
    ),
    [ax, ay] = linea[i - 1],
    [bx, by] = linea[i];
  return ay + ((x - ax) / (bx - ax)) * (by - ay);
}
/* Tanto por ciento de la península en manos de Al-Ándalus, de cinco en cinco porque la frontera es aproximada */
export const PARTE = Object.fromEntries(
  Object.entries(FRONTERAS).map(([ano, linea]) => {
    let todo = 0,
      sur = 0;
    for (let x = -9.5; x < 3.4; x += 0.1)
      for (let y = 36; y < 43.9; y += 0.1)
        if (dentro([x, y])) {
          todo++;
          if (y < altura(linea, x)) sur += 1;
        }
    return [ano, Math.round((sur / todo) * 20) * 5];
  }),
);

const K = 0.82,
  X0 = 60,
  Y0 = 6;
const lugar = (lon, lat) => {
  const [x, y] = sitio(lon, lat);
  return [X0 + x * K, Y0 + y * K];
};
export const SUR = '#86c79a';
export const NORTE = '#f4c27a';
const FUERA = ['Canarias', 'Ceuta', 'Melilla'];
const ESPANA = MAPAS.comunidades
  .filter(c => !FUERA.includes(c.nombre))
  .map(c => `<path d="${c.d}"/>`)
  .join('');

/* Mapa de 960 × 480. `rotulos`: [[texto, longitud, latitud], …] */
export function peninsula(ano, rotulos = []) {
  const [x1, y1] = sitio(-10, 42.3),
    [x2, y2] = sitio(-6.15, 36.8),
    norte = [...FRONTERAS[ano].map(p => sitio(...p)), sitio(6, 46), sitio(-12, 46)];
  return (
    '<rect width="960" height="480" fill="#dbeafe"/>' +
    `<g transform="translate(${X0} ${Y0}) scale(${K})"><defs>` +
    `<clipPath id="portugal"><rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}"/></clipPath>` +
    `<clipPath id="norte"><path d="M${norte.map(p => p.map(Math.round).join(' ')).join('L')}Z"/></clipPath>` +
    `<g id="iberia" stroke-width="2">${ESPANA}<path clip-path="url(#portugal)" d="${MAPAS.vecinos}"/></g></defs>` +
    `<path d="${MAPAS.vecinos}" fill="#e2e8f0"/>` +
    `<use href="#iberia" fill="${SUR}" stroke="${SUR}"/>` +
    `<g clip-path="url(#norte)"><use href="#iberia" fill="${NORTE}" stroke="${NORTE}"/></g></g>` +
    CIUDADES.map(([nombre, lon, lat, pasa, lado]) => {
      const [x, y] = lugar(lon, lat);
      return (
        circ(x, y, 7, ano >= pasa ? '#b45309' : '#166534', { trazo: '#fff', g: 2 }) +
        rotulo(nombre, x + 12 * lado, y + 6, 18, TINTA, lado > 0 ? 'start' : 'end')
      );
    }).join('') +
    rotulos.map(([t, lon, lat]) => rotulo(t, ...lugar(lon, lat), 21, '#7c2d12')).join('')
  );
}
