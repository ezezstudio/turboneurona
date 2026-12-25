/* Mapas de España para los dibujos en SVG. sitio(longitud, latitud) da el punto en el mapa de src/datos/mapas.json, de 960 × 640. */
import MAPAS from '../datos/mapas.json';
const K = 66,
  C = Math.cos((40 * Math.PI) / 180);
export const sitio = (lon, lat) =>
  lat < 30 ? [16 + (lon + 18.4) * K * C, 630 + (27.5 - lat) * K] : [165 + (lon + 9.6) * K * C, 18 + (44 - lat) * K];
/* Todas las comunidades; color(nombre) => relleno */
export const espana = color =>
  MAPAS.comunidades.map(c => `<path d="${c.d}" fill="${color(c.nombre)}" stroke="#fff" stroke-width="1.5"/>`).join('');
