import { G2R } from '../../../motor/globo.js';

export const DOSPI = 2 * Math.PI,
  EJE_REAL = 23.4;
export const mod = (a, b) => ((a % b) + b) % b;
export const limita = (x, a, b) => Math.max(a, Math.min(b, x));

export const LUGARES = [
  { id: 'espana', boton: 'Madrid (España)', en: 'España', ciudad: 'Madrid', lat: 40.4, lon: -3.7 },
  {
    id: 'argentina',
    boton: 'Buenos Aires (Argentina)',
    en: 'Argentina',
    ciudad: 'Buenos Aires',
    lat: -34.6,
    lon: -58.4,
  },
  { id: 'quito', boton: 'Quito (Ecuador)', en: 'Quito', ciudad: 'Quito', lat: -0.2, lon: -78.5 },
  { id: 'polo', boton: 'Polo Norte', en: 'el Polo Norte', ciudad: 'el Polo Norte', lat: 89.9, lon: 0 },
];
export const ESTACIONES = ['Primavera', 'Verano', 'Otoño', 'Invierno'];
export const COLORES = ['#9be28a', '#ffd95e', '#ffa766', '#a9d4ff'];
const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];
const LARGOS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/* Longitud del Sol: 0° equinoccio de marzo, 90° solsticio de junio. Tiene en
   cuenta que la órbita es una elipse suave (perihelio hacia el 3 de enero). */
const PERI = 283 * G2R,
  EXC = 0.0334;
export function lambdaDe(dia) {
  const M = (DOSPI * (dia - 3)) / 365;
  return mod(M + EXC * Math.sin(M) + PERI, DOSPI);
}
export function diaDe(lambda) {
  const nu = lambda - PERI;
  return mod(((nu - EXC * Math.sin(nu)) / DOSPI) * 365 + 3, 365);
}
const declinacion = (lambda, eje) => Math.asin(Math.sin(eje * G2R) * Math.sin(lambda));

export function calcula(E) {
  const lugar = E.lugar;
  const lambda = lambdaDe(E.dia),
    dec = declinacion(lambda, E.eje);
  const lat = lugar.lat * G2R;
  const c = limita(-Math.tan(lat) * Math.tan(dec), -1, 1);
  const horasLuz = (Math.acos(c) / Math.PI) * 24;
  const hora = mod(E.ut + lugar.lon / 15, 24);
  const H = (hora - 12) * 15 * G2R;
  const seno = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H);
  /* Un pequeño adelanto para que la estación empiece ya el día señalado */
  const fase = mod(((lambda + 1.5 * G2R) / DOSPI) * 4 + (lugar.lat < 0 ? 2 : 0), 4);
  return {
    lambda,
    dec,
    lat,
    horasLuz,
    hora,
    H,
    altura: Math.asin(seno),
    mediodia: 90 - Math.abs(lat - dec) / G2R,
    fase,
    estacion: Math.floor(fase),
  };
}

export const conEstaciones = l => l.id === 'espana' || l.id === 'argentina';
export function fecha(dia) {
  let d = Math.floor(mod(dia, 365)),
    m = 0;
  while (d >= LARGOS[m]) d -= LARGOS[m++];
  return `${d + 1} de ${MESES[m]}`;
}
export const reloj = h => {
  const t = Math.floor(mod(h, 24) * 60);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

/* Título y explicación de lo que se ve */
export function explica(E, c) {
  const L = E.lugar,
    dec = c.dec / G2R;
  if (E.eje < 3)
    return [
      'Sin estaciones',
      'Con el eje recto, el Sol hace el mismo camino por el cielo todos los días del año. No hay verano ni invierno.',
    ];
  if (L.id === 'quito')
    return [
      'Aquí no hay cuatro estaciones',
      'Quito está casi en el ecuador, en la mitad de la Tierra. El Sol sube mucho todo el año y los días duran siempre unas 12 horas.',
    ];
  if (L.id === 'polo') {
    if (dec > 0.3)
      return [
        'De día las 24 horas',
        'El Polo Norte está inclinado hacia el Sol. Aunque la Tierra gire, aquí el Sol no se pone.',
      ];
    if (dec < -0.3)
      return [
        'De noche las 24 horas',
        'El Polo Norte está inclinado hacia el lado contrario al Sol. Aunque la Tierra gire, aquí no sale el Sol.',
      ];
    return [
      'El Sol está en el horizonte',
      'Aquí solo hay un amanecer y un atardecer en todo el año, y uno de ellos es ahora.',
    ];
  }
  const mitad = L.lat > 0 ? 'norte' : 'sur';
  return [
    `${ESTACIONES[c.estacion]} en ${L.en}`,
    [
      'Cada día el Sol sube un poco más y hay más horas de luz. Empieza a hacer calor.',
      `La mitad ${mitad} de la Tierra está inclinada hacia el Sol. El Sol sube mucho y los días son largos: hace calor.`,
      'Cada día el Sol sube un poco menos y hay menos horas de luz. Empieza a refrescar.',
      `La mitad ${mitad} de la Tierra está inclinada hacia el lado contrario al Sol. El Sol sube poco y los días son cortos: hace frío.`,
    ][c.estacion],
  ];
}
