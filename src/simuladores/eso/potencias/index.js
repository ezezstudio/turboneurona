import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  poli,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const C = [
  [-15, 'un protón', '1,7 × 10⁻¹⁵ m'],
  [-14, 'un núcleo de uranio', '1,5 × 10⁻¹⁴ m'],
  [-10, 'un átomo', '10⁻¹⁰ m'],
  [-9, 'el grosor del ADN: 2 nm', '2 × 10⁻⁹ m'],
  [-7, 'un virus', '10⁻⁷ m'],
  [-6, 'una bacteria', '2 × 10⁻⁶ m'],
  [-5, 'un glóbulo rojo', '8 × 10⁻⁶ m'],
  [-4, 'el grosor de un pelo', '8 × 10⁻⁵ m'],
  [-3, 'una pulga', '2 × 10⁻³ m'],
  [-2, 'una uña', '10⁻² m'],
  [-1, 'una mano', '1,8 × 10⁻¹ m'],
  [0, 'una niña', '1,5 × 10⁰ m'],
  [1, 'un autobús', '1,2 × 10¹ m'],
  [2, 'un campo de fútbol', '10² m'],
  [3, 'el Teide', '3,7 × 10³ m'],
  [4, 'el Everest', '8,8 × 10³ m'],
  [6, 'España, de lado a lado', '10⁶ m'],
  [7, 'la Tierra', '1,3 × 10⁷ m'],
  [8, 'Júpiter', '1,4 × 10⁸ m'],
  [9, 'el Sol', '1,4 × 10⁹ m'],
  [11, 'de la Tierra al Sol', '1,5 × 10¹¹ m'],
  [13, 'el sistema solar hasta Neptuno', '9 × 10¹² m'],
  [16, 'un año luz', '9,5 × 10¹⁵ m'],
  [17, 'hasta la estrella más cercana', '4 × 10¹⁶ m'],
  [21, 'la Vía Láctea', '10²¹ m'],
  [22, 'hasta Andrómeda', '2,4 × 10²² m'],
  [26, 'el universo observable', '8,8 × 10²⁶ m'],
];
const SUP = n => String(n).replace(/[-\d]/g, d => (d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]));

export default {
  titulo: 'Potencias y notación científica',
  curso: '1.º a 3.º',
  texto: 'Viaja del átomo a la galaxia subiendo exponentes.',
  cursos: {
    1: [
      'Una potencia es una multiplicación repetida: 10³ = 10 × 10 × 10 = 1.000. En las potencias de diez, el exponente dice cuántos ceros hay.',
      'Para multiplicar potencias de la misma base, se suman los exponentes: 10² × 10³ = 10⁵.',
    ],
    2: [
      'Un exponente negativo es una división: 10⁻³ = 1 : 1.000 = 0,001. Y 10⁰ = 1.',
      'Para dividir, se restan los exponentes. Para una potencia de otra potencia, se multiplican.',
    ],
    3: [
      'La notación científica escribe un número como una cifra entre 1 y 10 por una potencia de 10. La distancia al Sol es de 1,5 × 10¹¹ metros.',
      'Para multiplicar en notación científica, se multiplican los números de delante y se suman los exponentes.',
    ],
    mas3: [
      [
        'Orden de magnitud',
        'Es la potencia de diez más cercana. Un átomo y un protón se diferencian en cinco órdenes: el átomo es cien mil veces más grande.',
      ],
    ],
  },
  lab: {
    pestana: 'La escala',
    inicio: { e: 0, r: 0 },
    muestra: { e: 7 },
    mandos: [
      ['e', 'Exponente', -15, 26, 1, v => `10${SUP(v)}`],
      ['r', 'Marca de comparación', -15, 26, 1, v => `10${SUP(v)}`],
    ],
    calcula: E => ({ x: C.reduce((m, c) => (Math.abs(c[0] - E.e) < Math.abs(m[0] - E.e) ? c : m)), dif: E.e - E.r }),
    etiqueta: s => `10 elevado a ${s.e} metros: ${s.x[1]}`,
    dibuja(s) {
      const X = e => 60 + (e + 15) * 20.5,
        h = 200 - s.e * 6;
      return (
        rect(0, 0, 960, 480, `hsl(${h} 60% 95%)`) +
        texto(`10${SUP(s.e)} m`, 480, 90, 64, AZUL) +
        texto(s.x[0] === s.e ? s.x[1] : `cerca de ${s.x[1]}`, 480, 150, 32) +
        texto(s.x[2], 480, 190, 24, GRIS) +
        (Math.abs(s.e) <= 9
          ? texto(s.e >= 0 ? numero(10 ** s.e, 0) + ' metros' : `0,${'0'.repeat(-s.e - 1)}1 metros`, 480, 245, 26)
          : texto(s.e > 0 ? `un 1 y ${s.e} ceros` : `${-s.e - 1} ceros tras la coma y un 1`, 480, 245, 26)) +
        segmento(60, 350, 910, 350, TINTA, 4) +
        serie(
          42,
          i =>
            segmento(X(i - 15), 350 - (i % 5 ? 8 : 14), X(i - 15), 350 + (i % 5 ? 8 : 14), TINTA, 2.5) +
            (i % 5 ? '' : texto(i - 15 < 0 ? `−${15 - i}` : i - 15, X(i - 15), 390, 20)),
        ) +
        C.map(c => circ(X(c[0]), 350, 6, NARANJA)).join('') +
        (s.dif
          ? segmento(X(s.r), 318, X(s.e), 318, VERDE, 5) +
            texto(`× 10${SUP(s.dif)}`, (X(s.r) + X(s.e)) / 2, 306, 24, VERDE)
          : '') +
        poli(
          [
            [X(s.r), 364],
            [X(s.r) - 10, 412],
            [X(s.r) + 10, 412],
          ],
          VERDE,
        ) +
        circ(X(s.e), 350, 13, ROJO, { trazo: '#fff', g: 3 })
      );
    },
    nota: 'La marca verde sirve para comparar dos tamaños: arriba sale cuántas veces es mayor uno que otro.',
    panel: s => ({
      lema: s.x[1][0].toUpperCase() + s.x[1].slice(1),
      datos: [
        ['Medida real', s.x[2]],
        ['Respecto a la marca', s.dif ? `10${SUP(s.dif)} veces` : 'igual'],
      ],
    }),
    misiones: [
      [
        'Viaja hasta el tamaño de un átomo.',
        'Los tamaños pequeños tienen exponente negativo.',
        '10⁻¹⁰ metros: en un milímetro caben diez millones en fila.',
        s => s.e === -10,
      ],
      [
        'Llega al tamaño de la Vía Láctea.',
        'Es un 1 con más de veinte ceros.',
        'Cruzarla a la velocidad de la luz llevaría unos 100.000 años.',
        s => s.e === 21,
      ],
      [
        'Compara un átomo con el núcleo de un protón: pon uno en cada marca.',
        'El protón está en 10⁻¹⁵.',
        'Cien mil veces: restas los exponentes, −10 − (−15) = 5.',
        s => [s.e, s.r].sort((a, b) => a - b).join() === '-15,-10',
      ],
      [
        'Encuentra dos tamaños que se diferencien en un millón de veces, uno mayor que un metro y otro menor.',
        'Un millón es 10⁶.',
        'La diferencia de los exponentes es 6.',
        s => Math.abs(s.dif) === 6 && s.e * s.r < 0,
      ],
    ],
  },
};
