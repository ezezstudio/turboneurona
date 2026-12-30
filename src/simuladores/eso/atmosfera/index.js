import { TINTA, ROJO, NARANJA, rect, circ, poli, linea, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const T = h =>
  h < 11
    ? 15 - 6.5 * h
    : h < 20
      ? -56.5
      : h < 32
        ? -56.5 + (h - 20)
        : h < 47
          ? -44.5 + 2.8 * (h - 32)
          : h < 51
            ? -2.5
            : h < 71
              ? -2.5 - 2.8 * (h - 51)
              : h < 86
                ? -58.5 - 2 * (h - 71)
                : -88.5 + (h - 86) * 1.3;
const P = h => 1013 * Math.exp(-h / (h < 11 ? 7.9 : 6.9 + 0.012 * h));
const CAPAS = [
  [0, 12, 'Troposfera', '#7dd3fc'],
  [12, 50, 'Estratosfera', '#38bdf8'],
  [50, 85, 'Mesosfera', '#1d4ed8'],
  [85, 120, 'Termosfera', '#1e1b4b'],
];
const capa = h => CAPAS.find(c => h < c[1]) ?? CAPAS[3];

export default {
  titulo: 'Subir por la atmósfera',
  curso: '1.º',
  texto: 'Sube en globo o en cohete y mide presión y temperatura.',
  simulador: true,
  cursos: {
    1: [
      'La atmósfera tiene capas. En la troposfera, la más baja, hay nubes y lluvia. En la estratosfera está el ozono, que nos protege de la radiación ultravioleta. En la mesosfera arden la mayoría de los meteoroides.',
      'Al subir, siempre hay menos aire encima y la presión baja. La temperatura, en cambio, baja y sube según la capa.',
    ],
    mas1: [
      ['Por qué se calienta la estratosfera', 'Porque el ozono absorbe la radiación ultravioleta del Sol.'],
      [
        'Efecto invernadero',
        'El vapor de agua, el dióxido de carbono y otros gases retienen parte del calor. Sin ellos, la Tierra estaría a unos 18 grados bajo cero. El problema es que ahora hay demasiados.',
      ],
    ],
  },
  lab: {
    pestana: 'Medidas',
    inicio: { h: 0, modo: 'globo' },
    muestra: { h: 34 },
    mandos: [['h', 'Altura', 0, 110, 1, 'km']],
    calcula: ({ h }) => ({ t: T(h), p: P(h), c: capa(h)[2] }),
    etiqueta: s => `A ${s.h} kilómetros, en la ${s.c.toLowerCase()}`,
    dibuja(s) {
      const Y = h => 460 - h * 4,
        y = Y(s.h),
        a = 700,
        b = 940,
        TX = t => 590 + (t + 95) * 2.4;
      return (
        CAPAS.map(
          ([m, M, n, c]) =>
            rect(0, Y(Math.min(M, 120)), 960, (Math.min(M, 120) - m) * 4, c) +
            texto(n, 24, Y(m) - 14, 22, m < 12 ? TINTA : '#fff', 'start'),
        ).join('') +
        rect(0, 460, 960, 20, '#65a30d') +
        poli(
          [
            [250, 460],
            [290, 460 - 35],
            [330, 460],
          ],
          '#78716c',
        ) +
        texto('Everest', 290, 420, 18) +
        segmento(430, Y(25), 560, Y(25), '#fde047', 4, { guion: true }) +
        texto('ozono', 495, Y(25) - 8, 18, '#fde047') +
        linea(
          Array.from({ length: 111 }, (_, i) => [TX(T(i)), Y(i)]),
          '#fff',
          5,
        ) +
        circ(TX(s.t), y, 11, ROJO, { trazo: '#fff', g: 3 }) +
        texto(
          `${numero(s.t, 0)} °C`,
          Math.min(TX(s.t) + 26, 860),
          y > 430 ? y - 16 : y + 34,
          24,
          s.h < 10 ? TINTA : '#fff',
          'start',
        ) +
        (s.h <= 40
          ? circ(390, y - 40, 24, '#fecaca', { trazo: ROJO, g: 3 }) + rect(383, y - 10, 14, 10, '#78350f')
          : poli(
              [
                [380, y],
                [380, y - 40],
                [390, y - 58],
                [400, y - 40],
                [400, y],
              ],
              '#e2e8f0',
              { trazo: TINTA },
            ) +
            poli(
              [
                [384, y],
                [390, y + 20],
                [396, y],
              ],
              NARANJA,
            )) +
        (a + b ? '' : '')
      );
    },
    nota: 'La línea blanca es la temperatura a cada altura. Son valores medios; las capas cambian algo con el lugar y la estación.',
    dice: s =>
      s.h <= 12
        ? 'Aquí están las nubes y casi todo el aire.'
        : s.h <= 40
          ? 'Hasta aquí llegan los globos sonda.'
          : s.h < 85
            ? 'Demasiado alto para un globo y demasiado bajo para un satélite.'
            : 'A 100 km se suele poner el límite del espacio.',
    panel: s => ({
      lema: s.c,
      datos: [
        ['Altura', `${s.h} km`],
        ['Temperatura', `${numero(s.t, 0)} °C`],
        ['Presión', `${s.p >= 1 ? numero(s.p, 0) : numero(s.p, 4)} hPa`],
        ['Aire que queda encima', `${numero(s.p / 10.13, s.p < 10 ? 3 : 0)} %`],
      ],
    }),
    misiones: [
      [
        'Sube hasta la cima del Everest, a unos 9 km, y lee la presión.',
        'Mueve la altura.',
        'Hay menos de un tercio del aire que a nivel del mar.',
        s => s.h === 9,
      ],
      [
        'Busca una altura con solo el 1 % del aire por encima.',
        'Está en la estratosfera.',
        'Casi todo el aire está en los primeros 30 kilómetros.',
        s => Math.abs(s.p / 10.13 - 1) < 0.15,
      ],
      [
        'Encuentra, por encima de los 40 km, un sitio con cerca de 0 °C.',
        'El ozono calienta la parte alta de la estratosfera.',
        'La estratosfera se calienta al subir, al revés que la troposfera.',
        s => s.h > 40 && s.t > -5,
      ],
      [
        'Busca el punto más frío de la atmósfera.',
        'Mira dónde la línea blanca va más a la izquierda.',
        'Está al final de la mesosfera, cerca de los 90 grados bajo cero.',
        s => s.t < -85,
      ],
    ],
  },
};
