import mapas from '../../../datos/mapas.json';
export const RESTO = mapas.resto,
  VECINOS = mapas.vecinos;
/* Misma proyección que datos/mapas.json */
const C = Math.cos((40 * Math.PI) / 180),
  p = ([lon, lat]) => `${(165 + (lon + 9.6) * 66 * C).toFixed(1)} ${(18 + (44 - lat) * 66).toFixed(1)}`;
const linea = (id, nombre, tipo, info, t) => {
  const l = t.split(' ').map(q => q.split(',').map(Number));
  return { id, nombre, tipo, info, d: 'M' + l.map(p).join('L') };
};
export const RELIEVE = [
  linea(
    'mino',
    'Miño',
    'rio',
    'Desemboca en el Atlántico',
    '-7.3,43.2 -7.55,43 -7.85,42.35 -8.2,42.1 -8.65,42.05 -8.87,41.87',
  ),
  linea(
    'duero',
    'Duero',
    'rio',
    'Desemboca en el Atlántico, en Oporto',
    '-2.85,42 -2.45,41.75 -3.2,41.6 -3.7,41.67 -4.7,41.6 -5.4,41.5 -5.75,41.5 -6.3,41.55 -6.9,41.05 -7.8,41.15 -8.65,41.15',
  ),
  linea(
    'tajo',
    'Tajo',
    'rio',
    'Es el más largo de la península. Desemboca en el Atlántico, en Lisboa',
    '-1.7,40.32 -2.2,40.6 -3.6,40.03 -4.02,39.85 -4.83,39.96 -5.7,39.8 -6.9,39.72 -7.5,39.65 -8.4,39.45 -9.1,38.75',
  ),
  linea(
    'guadiana',
    'Guadiana',
    'rio',
    'Desemboca en el Atlántico',
    '-3,39.1 -3.9,39.05 -4.8,39.1 -5.6,38.95 -6.35,38.9 -6.97,38.88 -7.3,38.5 -7.6,37.9 -7.4,37.2',
  ),
  linea(
    'guadalquivir',
    'Guadalquivir',
    'rio',
    'Pasa por Córdoba y Sevilla. Desemboca en el Atlántico',
    '-2.95,37.85 -3,38.1 -3.7,38 -4.2,38 -4.78,37.88 -5.5,37.6 -6,37.38 -6.35,36.8',
  ),
  linea(
    'ebro',
    'Ebro',
    'rio',
    'Pasa por Zaragoza. Desemboca en el Mediterráneo, en un delta',
    '-4.2,43 -3,42.75 -2.45,42.47 -1.6,42.05 -.88,41.65 0,41.25 .3,41.2 .5,40.85 .85,40.72',
  ),
  linea(
    'jucar',
    'Júcar',
    'rio',
    'Desemboca en el Mediterráneo',
    '-1.9,40.4 -2.15,40.07 -2.1,39.5 -1.9,39.2 -1.1,39.2 -.6,39.1 -.24,39.15',
  ),
  linea(
    'segura',
    'Segura',
    'rio',
    'Desemboca en el Mediterráneo',
    '-2.75,38.1 -1.75,38.35 -1.5,38.2 -1.13,37.98 -.65,38.1',
  ),
  linea(
    'pirineos',
    'Pirineos',
    'monte',
    'Separan España y Francia. Su pico más alto es el Aneto',
    '-1.4,43 -.4,42.8 .65,42.63 1.6,42.5 2.9,42.42',
  ),
  linea(
    'cantabrica',
    'Cordillera Cantábrica',
    'monte',
    'Allí están los Picos de Europa',
    '-6.9,42.95 -5.8,43.03 -4.8,43.15 -3.8,43.08',
  ),
  linea('central', 'Sistema Central', 'monte', 'Parte la Meseta en dos', '-6.7,40.28 -5.3,40.25 -4.1,40.75 -3.2,41.15'),
  linea(
    'iberico',
    'Sistema Ibérico',
    'monte',
    'Separa la Meseta del valle del Ebro',
    '-3.1,42.2 -1.85,41.78 -1.5,41 -.9,40.25',
  ),
  linea(
    'morena',
    'Sierra Morena',
    'monte',
    'Separa la Meseta del valle del Guadalquivir',
    '-6.7,38 -5.5,38.2 -4.2,38.35 -3.2,38.45',
  ),
  linea(
    'beticos',
    'Sistemas Béticos',
    'monte',
    'Allí está el Mulhacén, el pico más alto de la península',
    '-5.3,36.75 -4.2,37 -3.2,37.08 -2.3,37.6 -1.4,38.3',
  ),
];
export const MAPAS = [
  {
    id: 'comunidades',
    nombre: 'Comunidades',
    cosas: mapas.comunidades.map(c => ({
      ...c,
      info: ['18', '19'].includes(c.id) ? 'Es una ciudad autónoma' : 'Es una comunidad autónoma',
    })),
  },
  {
    id: 'provincias',
    nombre: 'Provincias',
    cosas: mapas.provincias.map(c => ({
      ...c,
      info: ['51', '52'].includes(c.id) ? 'Es una ciudad autónoma' : 'Es una provincia',
    })),
  },
  { id: 'relieve', nombre: 'Ríos y montañas', cosas: RELIEVE },
  {
    id: 'europa',
    nombre: 'Europa',
    cosas: mapas.paises.map(c => ({
      ...c,
      info: `Capital: ${c.capital}. ${c.ue ? 'Está en la Unión Europea' : 'No está en la Unión Europea'}`,
    })),
  },
];
export const FONDO = mapas.comunidades.map(c => c.d).join('');
