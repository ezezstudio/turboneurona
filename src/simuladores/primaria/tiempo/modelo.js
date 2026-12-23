export const HOY = new Date().getFullYear();
/* Años negativos = antes de Cristo. Los más antiguos son aproximados (c: true). */
export const ETAPAS = [
  {
    id: 'prehistoria',
    nombre: 'Prehistoria',
    ini: -2500000,
    fin: -3200,
    color: '#8a5a2b',
    texto: 'Desde los primeros seres humanos hasta que se inventa la escritura.',
  },
  {
    id: 'antigua',
    nombre: 'Edad Antigua',
    ini: -3200,
    fin: 476,
    color: '#b4232a',
    texto: 'Desde la escritura hasta la caída del Imperio romano de Occidente.',
  },
  {
    id: 'media',
    nombre: 'Edad Media',
    ini: 476,
    fin: 1492,
    color: '#4d6b1f',
    texto: 'Castillos, monasterios y Al-Ándalus. Termina con la llegada de Colón a América.',
  },
  {
    id: 'moderna',
    nombre: 'Edad Moderna',
    ini: 1492,
    fin: 1789,
    color: '#6b3fa0',
    texto: 'Grandes viajes, el Renacimiento y reyes con mucho poder. Termina con la Revolución francesa.',
  },
  {
    id: 'contemporanea',
    nombre: 'Edad Contemporánea',
    ini: 1789,
    fin: HOY,
    color: '#0369a1',
    texto: 'Máquinas, fábricas, democracia e internet. Es la etapa en la que vives.',
  },
];
/* clave: separa dos etapas, y tiene preferencia cuando no caben todos los nombres */
export const HECHOS = [
  {
    id: 'humanos',
    a: -2500000,
    c: true,
    nombre: 'Primeros humanos',
    texto: 'En África, empiezan a fabricar herramientas de piedra.',
  },
  {
    id: 'atapuerca',
    a: -850000,
    c: true,
    nombre: 'Atapuerca',
    texto: 'Viven en Burgos los humanos llamados «Homo antecessor».',
  },
  {
    id: 'fuego',
    a: -400000,
    c: true,
    nombre: 'Uso del fuego',
    texto: 'Muchos grupos humanos ya lo usan de forma habitual.',
  },
  {
    id: 'altamira',
    a: -13000,
    c: true,
    nombre: 'Bisontes de Altamira',
    texto: 'Se pintan los bisontes de la cueva de Altamira, en Cantabria.',
  },
  {
    id: 'agricultura',
    a: -9000,
    c: true,
    nombre: 'Agricultura',
    texto: 'Empiezan a cultivar y a criar animales. Aparecen las aldeas.',
  },
  {
    id: 'escritura',
    clave: true,
    a: -3200,
    c: true,
    nombre: 'Escritura',
    texto: 'Se inventa en Mesopotamia. Con ella acaba la Prehistoria.',
  },
  {
    id: 'piramide',
    a: -2560,
    c: true,
    nombre: 'Gran Pirámide',
    texto: 'Se construye en Guiza, Egipto, para el faraón Keops.',
  },
  { id: 'roma', a: -753, nombre: 'Fundación de Roma', texto: 'Es la fecha que cuenta la tradición.' },
  {
    id: 'cleopatra',
    a: -30,
    nombre: 'Muerte de Cleopatra',
    texto: 'La última reina de Egipto vivió más cerca de nosotros que de la Gran Pirámide.',
  },
  {
    id: 'caida',
    clave: true,
    a: 476,
    nombre: 'Cae Roma',
    texto: 'Acaba el Imperio romano de Occidente y empieza la Edad Media.',
  },
  { id: 'andalus', a: 711, nombre: 'Al-Ándalus', texto: 'Los musulmanes llegan a la península ibérica.' },
  {
    id: 'imprenta',
    a: 1450,
    c: true,
    nombre: 'Imprenta',
    texto: 'Gutenberg imprime libros en Europa. Dejan de copiarse a mano.',
  },
  {
    id: 'america',
    clave: true,
    a: 1492,
    nombre: 'Colón llega a América',
    texto: 'También acaba la guerra de Granada. Empieza la Edad Moderna.',
  },
  {
    id: 'elcano',
    a: 1522,
    nombre: 'Primera vuelta al mundo',
    texto: 'Elcano termina el viaje que empezó Magallanes en 1519.',
  },
  { id: 'quijote', a: 1605, nombre: 'El Quijote', texto: 'Miguel de Cervantes publica la primera parte.' },
  {
    id: 'francesa',
    clave: true,
    a: 1789,
    nombre: 'Revolución francesa',
    texto: 'El pueblo se levanta contra el rey. Empieza la Edad Contemporánea.',
  },
  {
    id: 'cadiz',
    a: 1812,
    nombre: 'Constitución de Cádiz',
    texto: 'La primera Constitución aprobada en unas Cortes españolas.',
  },
  { id: 'tren', a: 1848, nombre: 'Primer tren peninsular', texto: 'Une Barcelona y Mataró.' },
  { id: 'luna', a: 1969, nombre: 'Llegada a la Luna', texto: 'Neil Armstrong pisa la Luna.' },
  { id: 'constitucion', a: 1978, nombre: 'Constitución española', texto: 'Es la que sigue en vigor.' },
];
/* Años hasta el hecho más cercano: los que están más solos se rotulan antes */
HECHOS.forEach((h, i) => {
  h.solo = Math.min(h.a - (HECHOS[i - 1]?.a ?? -Infinity), (HECHOS[i + 1]?.a ?? Infinity) - h.a);
});
const n = x =>
  Math.abs(Math.round(x)).toLocaleString('es-ES', { useGrouping: Math.abs(x) >= 10000 ? 'always' : false });
export const ano = a => (a < 0 ? `${n(a)} a. C.` : n(a));
export const hace = a => {
  const d = HOY - a;
  return d > 20000
    ? `hace unos ${n(Math.round(d / 1000) * 1000)} años`
    : d > 4000
      ? `hace unos ${n(Math.round(d / 100) * 100)} años`
      : `hace ${n(d)} años`;
};
export const dura = d => `${n(d)} años`;
/* Marcas redondas para el eje */
export function marcas(ini, fin, cuantas) {
  const b = (fin - ini) / cuantas,
    p = 10 ** Math.floor(Math.log10(b)),
    salto = Math.max(1, [1, 2, 5, 10].find(k => k * p >= b) * p),
    o = [];
  for (let a = Math.ceil(ini / salto) * salto; a <= fin; a += salto) o.push(a === 0 ? 1 : a);
  return o;
}
