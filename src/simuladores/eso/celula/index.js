import {
  TINTA,
  VERDE,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  circ,
  elipse,
  camino,
  linea,
  serie,
  gira,
  segmento,
} from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const organ = veg =>
  (veg
    ? rect(150, 40, 660, 400, '#bbf7d0', { trazo: '#15803d', g: 12, r: 24 }) +
      rect(168, 58, 624, 364, '#ecfccb', { trazo: '#65a30d', g: 4, r: 18 })
    : elipse(480, 240, 340, 205, '#fef3c7', { trazo: '#d97706', g: 6 })) +
  (veg ? rect(400, 130, 230, 200, '#bae6fd', { trazo: '#0284c7', g: 4, r: 40 }) : '') +
  circ(veg ? 270 : 420, veg ? 300 : 230, 72, '#ddd6fe', { trazo: MORADO, g: 5 }) +
  circ(veg ? 285 : 440, veg ? 310 : 245, 24, MORADO) +
  [
    [veg ? 700 : 660, veg ? 360 : 170],
    [veg ? 270 : 280, veg ? 130 : 330],
  ]
    .map(([x, y]) =>
      gira(
        -20,
        x,
        y,
        elipse(x, y, 56, 27, '#fca5a5', { trazo: ROJO, g: 4 }) +
          linea(
            [
              [x - 38, y],
              [x - 24, y - 14],
              [x - 10, y + 12],
              [x + 6, y - 14],
              [x + 20, y + 12],
              [x + 36, y - 4],
            ],
            ROJO,
            4,
          ),
      ),
    )
    .join('') +
  (veg
    ? [
        [720, 130],
        [540, 380],
        [715, 245],
      ]
        .map(
          ([x, y]) =>
            elipse(x, y, 50, 27, '#4ade80', { trazo: VERDE, g: 4 }) +
            serie(4, i => segmento(x - 28 + i * 18, y - 12, x - 28 + i * 18, y + 12, VERDE, 5)),
        )
        .join('')
    : serie(4, i => camino(`M560 ${280 + i * 18}q60 ${i % 2 ? 16 : -16} 120 0`, 'none', { trazo: NARANJA, g: 8 }))) +
  serie(14, i => circ((veg ? 370 : 330) + ((i * 83) % 300), 90 + ((i * 47) % 40) + (i % 2 ? 0 : 280), 4, TINTA));
const VEG = rect(0, 0, 960, 480, '#f8fafc') + organ(true),
  ANI = rect(0, 0, 960, 480, '#f8fafc') + organ(false);

export default {
  titulo: 'La célula por dentro',
  curso: '1.º',
  texto: 'Busca los orgánulos y compara la célula animal, la vegetal y la bacteria.',
  cursos: {
    1: [
      'Todos los seres vivos están formados por células. Las hay de dos tipos: procariotas, sin núcleo, como las bacterias, y eucariotas, con núcleo, como las nuestras.',
      'La célula vegetal tiene tres cosas que la animal no tiene: pared celular, cloroplastos y una gran vacuola.',
    ],
    mas1: [
      [
        'Cómo se ven',
        'Una célula animal mide unas 20 milésimas de milímetro. Hace falta un microscopio. Una bacteria es unas diez veces más pequeña.',
      ],
      [
        'La energía',
        'Las mitocondrias sacan energía de los alimentos, también en las plantas. Los cloroplastos fabrican alimento con la luz.',
      ],
    ],
  },
  dibujo: lamina('#ecfccb', d => {
    d.caja(20, 14, 120, 62, '#dcfce7', { trazo: '#15803d', g: 4, r: 6 });
    d.circulo(52, 48, 15, '#c4b5fd', { trazo: '#7c3aed', g: 2 });
    d.circulo(55, 50, 5, '#7c3aed');
    d.caja(76, 28, 30, 34, '#bae6fd', { trazo: '#0284c7', r: 8 });
    for (const [x, y] of [
      [122, 28],
      [124, 60],
      [66, 24],
    ]) {
      d.ctx.beginPath();
      d.ctx.ellipse(x, y, 9, 5, 0, 0, 7);
      d.ctx.fillStyle = '#22c55e';
      d.ctx.fill();
    }
  }),
  taller: {
    pestana: 'Partes',
    retos: [
      {
        nombre: 'Célula animal',
        tipo: 'senala',
        dibujo: ANI,
        texto: 'Esquema: en la realidad hay muchos más orgánulos y no tienen estos colores.',
        ayuda: [
          ['Membrana', 'el límite'],
          ['Núcleo', 'guarda el ADN'],
          ['Mitocondria', 'da energía'],
          ['Retículo', 'láminas plegadas'],
          ['Ribosomas', 'puntitos: hacen proteínas'],
        ],
        puntos: [
          ['Membrana', 480, 38, 'decide qué entra y qué sale.'],
          ['Núcleo', 400, 210, 'guarda el ADN y dirige la célula.'],
          ['Mitocondria', 660, 170, 'obtiene energía de los nutrientes.'],
          ['Retículo', 620, 310, 'fabrica y transporta sustancias.'],
          ['Citoplasma', 230, 220, 'es el medio en el que flota todo.'],
        ],
        mision: [
          'Encuentra las partes de la célula animal.',
          'Lee la pista de cada parte y busca su forma.',
          'Cada orgánulo hace un trabajo distinto.',
        ],
      },
      {
        nombre: 'Célula vegetal',
        tipo: 'senala',
        dibujo: VEG,
        ayuda: [
          ['Pared', 'por fuera, rígida'],
          ['Cloroplasto', 'verde'],
          ['Vacuola', 'un gran depósito'],
          ['Núcleo', 'morado'],
        ],
        puntos: [
          ['Pared celular', 153, 240, 'da forma y sujeta. No la tienen los animales.'],
          ['Cloroplasto', 720, 130, 'hace la fotosíntesis.'],
          ['Vacuola', 515, 230, 'guarda agua y otras sustancias.'],
          ['Núcleo', 260, 285, 'también guarda el ADN.'],
          ['Mitocondria', 700, 360, 'las plantas también respiran.'],
        ],
        mision: [
          'Encuentra las partes de la célula vegetal.',
          'Lo verde capta la luz.',
          'Pared, cloroplastos y gran vacuola la distinguen de la animal.',
        ],
      },
      {
        nombre: '¿De quién es?',
        tipo: 'clasifica',
        cajas: [
          ['b', 'Solo bacteria'],
          ['v', 'Solo vegetal'],
          ['t', 'Todas'],
        ],
        mision: [
          'Di qué células tienen cada parte: bacteria, vegetal o todas.',
          'Todas necesitan un límite, instrucciones y fábricas de proteínas.',
          'Lo que comparten todas apunta a un antepasado común.',
        ],
        cosas: [
          ['Membrana', 't', 'sin ella no hay célula.'],
          ['ADN suelto, en una región sin membrana', 'b', 'es procariota: no tiene núcleo.'],
          ['Cloroplastos', 'v', 'de estas tres, solo la vegetal los tiene.'],
          ['Ribosomas', 't', 'todas fabrican proteínas.'],
          ['Gran vacuola central', 'v', 'ocupa casi toda la célula adulta.'],
          ['Citoplasma', 't', 'es el interior de la célula.'],
          ['Pared de celulosa', 'v', 'la bacteria tiene pared, pero de otro material.'],
        ],
      },
    ],
  },
};
