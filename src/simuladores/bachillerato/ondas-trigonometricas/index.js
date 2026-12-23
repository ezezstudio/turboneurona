import { GRIS, AZUL, VERDE, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const OBJ = [
  [2, 2, 0, 0],
  [1.5, 4, 0, 1],
  [1, 2, 0.5, -1],
  [3, 1, 0.25, 0],
];
const y = (A, T, f, D, x) => A * Math.sin(2 * Math.PI * (x / T - f)) + D;

export default {
  titulo: 'Funciones trigonométricas',
  curso: '1.º',
  texto: 'Ajusta amplitud, periodo y desfase hasta copiar una onda.',
  cursos: {
    1: [
      'Las funciones seno y coseno son periódicas: repiten su dibujo cada 2π. Sirven para describir todo lo que va y viene: mareas, sonido, corriente alterna, horas de luz.',
      'En y = A · sen(2π(x/T − φ)) + D, la amplitud A es la altura de la onda; el periodo T, lo que tarda en repetirse; φ, el desfase, y D, el desplazamiento vertical.',
      'La frecuencia es la inversa del periodo. El coseno es un seno adelantado un cuarto de periodo.',
    ],
    mas1: [
      ['La tangente', 'También es periódica, pero cada π, y tiene asíntotas verticales donde el coseno vale 0.'],
      [
        'Identidades',
        'sen² x + cos² x = 1. sen 2x = 2 sen x cos x. Con ellas se simplifican las ecuaciones trigonométricas.',
      ],
      [
        'Fourier',
        'Cualquier onda periódica se puede escribir como suma de senos y cosenos. De ahí salen el MP3 y el JPG.',
      ],
    ],
  },
  lab: {
    pestana: 'La onda',
    inicio: { q: 0, A: 1, T: 1, f: 0, D: 0 },
    muestra: { q: 1, A: 1.5, T: 3 },
    titular: {
      id: 'q',
      nombre: 'Onda que hay que copiar',
      opciones: [
        [0, '1'],
        [1, '2'],
        [2, '3'],
        [3, '4'],
      ],
    },
    mandos: [
      ['A', 'Amplitud, A', 0.5, 3, 0.5, ''],
      ['T', 'Periodo, T', 0.5, 6, 0.5, 's'],
      ['f', 'Desfase, φ', 0, 0.95, 0.05, 'de periodo'],
      ['D', 'Desplazamiento, D', -2, 2, 0.5, ''],
    ],
    calcula(E) {
      const o = OBJ[E.q];
      let e = 0;
      for (let i = 0; i < 97; i++) {
        const x = (i / 97) * 8;
        e = Math.max(e, Math.abs(y(E.A, E.T, E.f, E.D, x) - y(...o, x)));
      }
      return { e, ok: e < 0.01, fr: 1 / E.T };
    },
    etiqueta: s => (s.ok ? 'Las dos ondas coinciden' : `Las ondas se separan hasta ${numero(s.e, 1)}`),
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      grafica({
        x: 70,
        y: 20,
        w: 860,
        h: 410,
        ejeX: [0, 8, 1, 'segundos'],
        ejeY: [-4, 4, 1, ''],
        curvas: [
          {
            pts: Array.from({ length: 400 }, (_, i) => [(i / 399) * 8, y(...OBJ[s.q], (i / 399) * 8)]),
            color: '#fdba74',
            g: 11,
          },
          {
            pts: Array.from({ length: 400 }, (_, i) => [(i / 399) * 8, y(s.A, s.T, s.f, s.D, (i / 399) * 8)]),
            color: s.ok ? VERDE : AZUL,
            g: 5,
          },
          ...(s.D
            ? [
                {
                  pts: [
                    [0, s.D],
                    [8, s.D],
                  ],
                  color: GRIS,
                  guion: true,
                  g: 2,
                },
              ]
            : []),
        ],
      }) +
      (s.ok ? texto('¡Coinciden!', 910, 60, 30, VERDE, 'end') : ''),
    nota: 'La onda naranja es la que hay que copiar.',
    panel: s => ({
      lema: `y = ${numero(s.A, 1)} · sen(2π(x/${numero(s.T, 1)} − ${numero(s.f, 2)})) ${s.D < 0 ? '−' : '+'} ${numero(Math.abs(s.D), 1)}`,
      datos: [
        ['Máximo', numero(s.D + s.A, 1)],
        ['Mínimo', numero(s.D - s.A, 1)],
        ['Frecuencia', `${numero(s.fr, 2)} Hz`],
      ],
    }),
    misiones: [
      [
        'Copia la onda 1.',
        'Mide su altura y cuánto tarda en repetirse.',
        'Amplitud 2 y periodo 2.',
        s => s.q === 0 && s.ok,
      ],
      [
        'Copia la onda 2: está subida.',
        'El eje de la onda es la media entre el máximo y el mínimo.',
        'D = 1, y la amplitud se mide desde ahí.',
        s => s.q === 1 && s.ok,
      ],
      [
        'Copia la onda 3: empieza bajando.',
        'Desplázala medio periodo.',
        'Un desfase de medio periodo equivale a cambiar el signo.',
        s => s.q === 2 && s.ok,
      ],
      [
        'Copia la onda 4: empieza en su mínimo.',
        'Es un cuarto de periodo.',
        'Es lo mismo que −3 · cos(2πx).',
        s => s.q === 3 && s.ok,
      ],
    ],
  },
};
