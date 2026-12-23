import { CLARO, AZUL, VERDE, rect, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';
import { limita } from '../../../motor/usos.js';

const UNO = [
  'cero',
  'uno',
  'dos',
  'tres',
  'cuatro',
  'cinco',
  'seis',
  'siete',
  'ocho',
  'nueve',
  'diez',
  'once',
  'doce',
  'trece',
  'catorce',
  'quince',
  'dieciséis',
  'diecisiete',
  'dieciocho',
  'diecinueve',
  'veinte',
  'veintiuno',
  'veintidós',
  'veintitrés',
  'veinticuatro',
  'veinticinco',
  'veintiséis',
  'veintisiete',
  'veintiocho',
  'veintinueve',
];
const DIEZ = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'],
  CIEN = [
    '',
    'ciento',
    'doscientos',
    'trescientos',
    'cuatrocientos',
    'quinientos',
    'seiscientos',
    'setecientos',
    'ochocientos',
    'novecientos',
  ];
const letras = n =>
  n < 30
    ? UNO[n]
    : n < 100
      ? DIEZ[Math.floor(n / 10)] + (n % 10 ? ` y ${UNO[n % 10]}` : '')
      : n === 100
        ? 'cien'
        : CIEN[Math.floor(n / 100)] + (n % 100 ? ` ${letras(n % 100)}` : '');
const cambia = d => E => {
  E.n = limita(E.n + d, 0, 999);
};
const placa = (x, y) =>
  rect(x, y, 96, 96, '#fdba74', { trazo: '#c2410c', g: 2 }) +
  serie(
    9,
    i =>
      segmento(x + 9.6 * (i + 1), y, x + 9.6 * (i + 1), y + 96, '#c2410c', 1) +
      segmento(x, y + 9.6 * (i + 1), x + 96, y + 9.6 * (i + 1), '#c2410c', 1),
  );
const barra = (x, y) =>
  rect(x, y, 20, 200, '#7dd3fc', { trazo: AZUL, g: 2 }) +
  serie(9, i => segmento(x, y + 20 * (i + 1), x + 20, y + 20 * (i + 1), AZUL, 1));

export default {
  titulo: 'Unidades, decenas y centenas',
  curso: '1.º a 3.º',
  texto: 'Junta cubitos de diez en diez y forma números hasta el 999.',
  cursos: {
    1: [
      'Para contar muchas cosas, haz grupos de diez. Un grupo de diez se llama decena.',
      'En el 23 hay 2 decenas y 3 unidades sueltas.',
    ],
    2: [
      'Diez unidades hacen una decena. Diez decenas hacen una centena, que son cien.',
      'El sitio de cada cifra dice cuánto vale: en el 222, los tres doses valen distinto.',
    ],
    3: [
      'Cada cifra vale diez veces más que la de su derecha. Por eso 305 y 350 no son iguales: el cero guarda el sitio.',
      'Para comparar dos números, mira primero las centenas. Si son iguales, mira las decenas.',
    ],
    mas2: [
      ['Pares e impares', 'Un número es par si acaba en 0, 2, 4, 6 u 8: sus unidades se pueden poner de dos en dos.'],
    ],
    mas3: [['Descomponer', '347 = 300 + 40 + 7. Así es más fácil sumar de cabeza.']],
  },
  lab: {
    pestana: 'El número',
    inicio: { n: 23 },
    muestra: { n: 134 },
    mandos: [
      { boton: 'Añadir 1', icono: 'pi pi-plus', hace: cambia(1) },
      { boton: 'Añadir 10', icono: 'pi pi-plus', hace: cambia(10) },
      { boton: 'Añadir 100', icono: 'pi pi-plus', hace: cambia(100) },
      { boton: 'Quitar 1', icono: 'pi pi-minus', hace: cambia(-1) },
      { boton: 'Quitar 10', icono: 'pi pi-minus', hace: cambia(-10) },
      { boton: 'Quitar 100', icono: 'pi pi-minus', hace: cambia(-100) },
    ],
    calcula: ({ n }) => ({ c: Math.floor(n / 100), d: Math.floor(n / 10) % 10, u: n % 10 }),
    etiqueta: s => `${s.c} placas de cien, ${s.d} barras de diez y ${s.u} cubos sueltos`,
    dibuja: ({ c, d, u }) =>
      rect(0, 0, 960, 480, '#f8fafc') +
      segmento(385, 20, 385, 460, CLARO, 2) +
      segmento(690, 20, 690, 460, CLARO, 2) +
      texto('Centenas', 200, 48, 24, '#c2410c') +
      texto('Decenas', 537, 48, 24, AZUL) +
      texto('Unidades', 825, 48, 24, VERDE) +
      serie(c, i => placa(36 + (i % 3) * 112, 72 + Math.floor(i / 3) * 112)) +
      serie(d, i => barra(412 + i * 29, 90)) +
      serie(u, i => rect(745 + (i % 3) * 56, 90 + Math.floor(i / 3) * 56, 40, 40, '#86efac', { trazo: VERDE, g: 2 })) +
      texto(c, 200, 455, 44, '#c2410c') +
      texto(d, 537, 455, 44, AZUL) +
      texto(u, 825, 455, 44, VERDE),
    nota: 'Cada placa tiene cien cubos y cada barra, diez.',
    panel: s => ({
      cifra: ['Has formado el', numero(s.n)],
      texto: `Se lee «${letras(s.n)}».`,
      datos: [
        ['Centenas', s.c],
        ['Decenas', s.d],
        ['Unidades', s.u],
        ['Es', s.n % 2 ? 'impar' : 'par'],
      ],
    }),
    misiones: [
      [
        'Forma el número 47.',
        'El 47 tiene 4 barras de diez.',
        'Cuatro decenas y siete unidades son 47.',
        s => s.n === 47,
      ],
      [
        'Forma un número con 5 decenas y ninguna unidad suelta.',
        'Quita unidades hasta que no quede ninguna.',
        'Cuando no hay unidades sueltas, se escribe un cero en su sitio.',
        s => s.d === 5 && s.u === 0,
      ],
      [
        'Forma el 305.',
        'No tiene ninguna barra.',
        'El cero del medio dice que no hay decenas. Sin él, sería el 35.',
        s => s.n === 305,
      ],
      [
        'Pon tres cifras iguales, con un número mayor que 500.',
        'Necesitas las mismas placas que barras y que cubos.',
        'Las cifras son iguales, pero cada una vale diez veces más que la siguiente.',
        s => s.n > 500 && s.c === s.d && s.d === s.u,
      ],
    ],
  },
};
