import {
  TINTA,
  GRIS,
  CLARO,
  AZUL,
  VERDE,
  ROJO,
  MORADO,
  rect,
  circ,
  camino,
  texto,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const R = Math.PI / 180,
  ex = {
    0: ['0', '1', '0'],
    30: ['1/2', '√3/2', '√3/3'],
    45: ['√2/2', '√2/2', '1'],
    60: ['√3/2', '1/2', '√3'],
    90: ['1', '0', 'no existe'],
  };

export default {
  titulo: 'Seno, coseno y tangente',
  curso: '4.º',
  texto: 'Gira un radio por la circunferencia y lee sus razones.',
  cursos: {
    4: [
      'En un triángulo rectángulo, el seno de un ángulo es el cateto opuesto entre la hipotenusa; el coseno, el contiguo entre la hipotenusa, y la tangente, el opuesto entre el contiguo.',
      'En la circunferencia de radio 1, el coseno es la coordenada x del punto y el seno, la y. Así valen para cualquier ángulo.',
    ],
    mas4: [
      ['La relación fundamental', 'sen² α + cos² α = 1. Es el teorema de Pitágoras en la circunferencia.'],
      ['Radianes', 'Un radián es el ángulo cuyo arco mide lo mismo que el radio. Una vuelta son 2π radianes.'],
      ['Medir sin llegar', 'Con un ángulo y una distancia se calcula la altura de una montaña: h = d · tan α.'],
    ],
  },
  lab: {
    pestana: 'Las razones',
    inicio: { a: 20 },
    muestra: { a: 40 },
    mandos: [['a', 'Ángulo', 0, 360, 5, '°']],
    calcula: ({ a }) => ({
      s: Math.sin(a * R),
      c: Math.cos(a * R),
      t: Math.abs(Math.cos(a * R)) < 1e-9 ? null : Math.tan(a * R),
      q: a % 90 ? Math.floor(a / 90) + 1 : 0,
    }),
    pulsa(E, x, y) {
      if (x < 540) E.a = (Math.round(Math.atan2(240 - y, x - 270) / R / 5) * 5 + 360) % 360;
    },
    etiqueta: s => `Ángulo de ${s.a} grados: seno ${numero(s.s, 2)}, coseno ${numero(s.c, 2)}`,
    dibuja(s) {
      const X = 270,
        Y = 240,
        r = 170,
        px = X + r * s.c,
        py = Y - r * s.s,
        T = s.t !== null && Math.abs(s.t) < 1.35;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        segmento(60, Y, 490, Y, GRIS, 2.5) +
        segmento(X, 30, X, 450, GRIS, 2.5) +
        circ(X, Y, r, 'none', { trazo: TINTA, g: 4 }) +
        segmento(X + r, 20, X + r, 460, CLARO, 2.5) +
        (s.a
          ? camino(`M${X + 46} ${Y}A46 46 0 ${s.a > 180 ? 1 : 0} 0 ${X + 46 * s.c} ${Y - 46 * s.s}`, 'none', {
              trazo: MORADO,
              g: 5,
            })
          : '') +
        segmento(X, Y, px, py, TINTA, 5) +
        segmento(X, Y, px, Y, AZUL, 8) +
        segmento(px, Y, px, py, ROJO, 8) +
        (T
          ? segmento(X, Y, X + r, Y - r * s.t, CLARO, 2.5, { guion: true }) +
            segmento(X + r, Y, X + r, Y - r * s.t, VERDE, 7)
          : '') +
        circ(px, py, 11, TINTA) +
        [
          ['seno', s.s, ROJO, 0],
          ['coseno', s.c, AZUL, 1],
          ['tangente', s.t, VERDE, 2],
        ]
          .map(
            ([n, v, c, i]) =>
              texto(n, 580, 160 + i * 80, 28, c, 'start') +
              texto(v === null ? 'no existe' : numero(v, 3), 900, 160 + i * 80, 34, c, 'end'),
          )
          .join('') +
        texto(`${s.a}°`, 740, 80, 44, MORADO) +
        texto(`${numero(s.a * R, 2)} rad`, 740, 410, 24, GRIS)
      );
    },
    nota: 'Toca la circunferencia o usa el mando. El radio mide 1.',
    panel: s => ({
      lema: s.q ? `${['Primer', 'Segundo', 'Tercer', 'Cuarto'][s.q - 1]} cuadrante` : 'Sobre un eje',
      datos: [
        ...(ex[s.a]
          ? [
              ['Seno exacto', ex[s.a][0]],
              ['Coseno exacto', ex[s.a][1]],
              ['Tangente exacta', ex[s.a][2]],
            ]
          : []),
        ['sen² + cos²', '1'],
      ],
      texto: `En este ángulo, el seno es ${s.s > 1e-9 ? 'positivo' : s.s < -1e-9 ? 'negativo' : 'cero'} y el coseno, ${s.c > 1e-9 ? 'positivo' : s.c < -1e-9 ? 'negativo' : 'cero'}.`,
    }),
    misiones: [
      [
        'Busca un ángulo con el seno igual a 0,5.',
        'Hay dos: uno en el primer cuadrante y otro en el segundo.',
        '30° y 150° son suplementarios: tienen el mismo seno.',
        s => Math.abs(s.s - 0.5) < 1e-9,
      ],
      [
        'Encuentra un ángulo en el que el seno y el coseno sean iguales y negativos.',
        'Primero busca dónde son iguales en el primer cuadrante.',
        '225°: es 45° más media vuelta.',
        s => Math.abs(s.s - s.c) < 1e-9 && s.s < 0,
      ],
      [
        'Encuentra un ángulo sin tangente.',
        'La tangente es el seno entre el coseno. ¿Cuándo no se puede dividir?',
        'A 90° y a 270° el coseno es cero.',
        s => s.t === null,
      ],
      [
        'Busca el ángulo del cuarto cuadrante con coseno 0,5.',
        'Mira el que tiene ese coseno en el primero y refléjalo.',
        '300°: el coseno es el mismo que el de 60°.',
        s => s.q === 4 && Math.abs(s.c - 0.5) < 1e-9,
      ],
    ],
  },
};
