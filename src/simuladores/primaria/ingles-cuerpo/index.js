import { lamina } from '../../../motor/dibujo.js';
import { TINTA, camino, circ, elipse, linea, poli, rect, segmento, serie } from '../../../motor/trazos.js';

const PIEL = '#fcd9b6',
  PELO = '#7c2d12';
const cara =
  rect(0, 0, 960, 480, '#e0f2fe') +
  rect(430, 380, 100, 100, PIEL) +
  circ(305, 240, 34, PIEL, { trazo: '#e8b98a' }) +
  circ(655, 240, 34, PIEL, { trazo: '#e8b98a' }) +
  elipse(480, 230, 170, 185, PIEL) +
  camino('M306 200Q300 40 480 30Q660 40 654 200Q610 110 480 108Q350 110 306 200Z', PELO) +
  serie(2, i => elipse(410 + i * 140, 210, 30, 22, '#fff', { trazo: TINTA }) + circ(410 + i * 140, 210, 12, TINTA)) +
  camino('M480 230Q450 285 480 288', 'none', { trazo: '#c98b5b', g: 6 }) +
  camino('M410 330Q480 385 550 330Q480 350 410 330Z', '#dc2626');
const cuerpo =
  rect(0, 0, 960, 480, '#dcfce7') +
  rect(0, 430, 960, 50, '#86efac') +
  segmento(420, 200, 290, 260, PIEL, 34) +
  segmento(540, 200, 670, 130, PIEL, 34) +
  circ(280, 266, 26, PIEL) +
  circ(680, 122, 26, PIEL) +
  segmento(450, 310, 440, 420, PIEL, 38) +
  segmento(510, 310, 520, 420, PIEL, 38) +
  elipse(428, 432, 42, 18, '#1e40af') +
  elipse(532, 432, 42, 18, '#1e40af') +
  rect(415, 165, 130, 130, '#f97316', { r: 24 }) +
  rect(418, 270, 124, 62, '#0369a1', { r: 10 }) +
  circ(480, 95, 68, PIEL) +
  camino('M412 90Q410 20 480 20Q550 20 548 90Q520 56 480 56Q440 56 412 90Z', PELO) +
  circ(458, 100, 6, TINTA) +
  circ(502, 100, 6, TINTA) +
  camino('M455 124Q480 142 505 124', 'none', { trazo: '#dc2626', g: 5 });
const casa =
  rect(0, 0, 960, 480, '#bae6fd') +
  rect(0, 420, 960, 60, '#86efac') +
  poli(
    [
      [120, 120],
      [430, 16],
      [740, 120],
    ],
    '#b91c1c',
  ) +
  rect(150, 120, 560, 300, '#fff7ed', { trazo: '#78350f', g: 6 }) +
  segmento(150, 268, 710, 268, '#78350f', 6) +
  segmento(430, 120, 430, 420, '#78350f', 6) +
  /* Dormitorio */
  rect(190, 215, 180, 34, '#7dd3fc') +
  rect(180, 180, 14, 80, '#92400e') +
  rect(200, 200, 50, 20, '#fff') +
  /* Baño */
  rect(480, 215, 170, 40, '#fff', { trazo: '#64748b', r: 14 }) +
  linea(
    [
      [640, 215],
      [640, 160],
      [600, 160],
      [600, 172],
    ],
    '#64748b',
    7,
  ) +
  serie(3, i => segmento(590 + i * 10, 180, 588 + i * 10, 200, '#38bdf8', 3)) +
  /* Salón */
  rect(190, 340, 150, 40, '#16a34a', { r: 8 }) +
  rect(180, 360, 170, 44, '#15803d', { r: 8 }) +
  rect(365, 330, 50, 40, TINTA, { r: 4 }) +
  /* Cocina */
  rect(480, 300, 60, 112, '#e2e8f0', { trazo: '#64748b' }) +
  segmento(480, 340, 540, 340, '#64748b', 3) +
  rect(590, 340, 90, 72, '#94a3b8') +
  rect(605, 366, 60, 34, TINTA) +
  /* Jardín */
  rect(835, 330, 22, 92, '#92400e') +
  circ(846, 290, 62, '#22c55e') +
  serie(3, i => circ(770 + i * 20, 412, 8, ['#f43f5e', '#facc15', '#a855f7'][i]));

export default {
  titulo: 'My body, my house',
  curso: '1.º a 3.º',
  texto: 'Escucha o lee una palabra en inglés y búscala en el dibujo.',
  cursos: {
    1: [
      'En inglés, cada parte de la cara tiene su nombre: eye es ojo, nose es nariz, mouth es boca y ear es oreja.',
      'Si tu aparato puede hablar inglés, sale el botón «Escuchar». Repite la palabra en voz alta.',
    ],
    2: [
      'Cuando hay más de uno, casi siempre se añade una «s»: one hand, two hands; one leg, two legs.',
      'Pero hay palabras que cambian por dentro: one foot, two feet; one tooth, two teeth.',
    ],
    3: [
      'Para decir qué hay en una habitación se usa «There is» si hay una cosa y «There are» si hay varias: There is a bed. There are two chairs.',
      'Para decir en qué habitación está algo se usa «in»: The fridge is in the kitchen.',
    ],
    mas3: [
      [
        'My, your, his, her',
        'En inglés se dice de quién es cada parte: «I wash my hands», me lavo «mis» manos. En español decimos «las manos».',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.circulo(80, 46, 32, PIEL);
    d.traza('M48 42Q48 10 80 10Q112 10 112 42Q100 26 80 26Q60 26 48 42Z', PELO);
    d.circulo(69, 46, 4, TINTA);
    d.circulo(91, 46, 4, TINTA);
    d.traza('M68 60Q80 70 92 60', null, '#dc2626', 3);
  }),
  taller: {
    pestana: 'Words',
    retos: [
      {
        nombre: 'My face',
        tipo: 'senala',
        pide: 'Busca la palabra en la cara y toca su número.',
        oye: true,
        dibujo: cara,
        ayuda: [
          ['hair', 'pelo'],
          ['eye', 'ojo'],
          ['ear', 'oreja'],
          ['nose', 'nariz'],
          ['mouth', 'boca'],
        ],
        puntos: [
          ['hair', 480, 70, 'el pelo. I have got brown hair.'],
          ['eye', 350, 175, 'el ojo. I see with my eyes.'],
          ['ear', 655, 240, 'la oreja. I hear with my ears.'],
          ['nose', 520, 265, 'la nariz. I smell with my nose.'],
          ['mouth', 480, 380, 'la boca. I eat with my mouth.'],
        ],
        mision: [
          'Encuentra las cinco partes de la cara.',
          'Si dudas, mira la lista de palabras.',
          'Ya sabes decir cinco partes de la cara en inglés.',
        ],
      },
      {
        nombre: 'My body',
        tipo: 'senala',
        pide: 'Busca la palabra en el cuerpo y toca su número.',
        oye: true,
        dibujo: cuerpo,
        ayuda: [
          ['head', 'cabeza'],
          ['arm', 'brazo'],
          ['hand', 'mano'],
          ['tummy', 'barriga'],
          ['leg', 'pierna'],
          ['foot', 'pie'],
        ],
        puntos: [
          ['head', 480, 42, 'la cabeza.'],
          ['arm', 345, 235, 'el brazo.'],
          ['hand', 684, 118, 'la mano. Con dos, hands.'],
          ['tummy', 480, 230, 'la barriga. En el médico oirás también «stomach».'],
          ['leg', 446, 368, 'la pierna. Con dos, legs.'],
          ['foot', 548, 432, 'el pie. Con dos, feet.'],
        ],
        mision: [
          'Encuentra las seis partes del cuerpo.',
          '«Hand» y «arm» están juntas: la mano está al final del brazo.',
          'Head, arm, hand, tummy, leg y foot. ¡Tócatelas mientras las dices!',
        ],
      },
      {
        nombre: 'My house',
        tipo: 'senala',
        pide: 'Busca la habitación y toca su número.',
        oye: true,
        dibujo: casa,
        ayuda: [
          ['kitchen', 'cocina'],
          ['bathroom', 'baño'],
          ['bedroom', 'dormitorio'],
          ['living room', 'salón'],
          ['garden', 'jardín'],
          ['roof', 'tejado'],
        ],
        puntos: [
          ['bedroom', 290, 160, 'el dormitorio. There is a bed.'],
          ['bathroom', 530, 175, 'el baño. There is a bath and a shower.'],
          ['living room', 260, 312, 'el salón. There is a sofa and a TV.'],
          ['kitchen', 566, 312, 'la cocina. There is a fridge.'],
          ['garden', 846, 290, 'el jardín. There is a tree.'],
          ['roof', 430, 74, 'el tejado, encima de la casa.'],
        ],
        mision: [
          'Encuentra las seis partes de la casa.',
          'Fíjate en los muebles: ¿dónde está la cama?',
          '«Bed» es cama y «room» es habitación: bedroom.',
        ],
      },
      {
        nombre: 'Where is it?',
        tipo: 'clasifica',
        pide: 'Lleva cada cosa a su habitación.',
        cajas: [
          ['k', 'kitchen'],
          ['b', 'bathroom'],
          ['r', 'bedroom'],
        ],
        ayuda: [
          ['kitchen', 'cocina'],
          ['bathroom', 'baño'],
          ['bedroom', 'dormitorio'],
        ],
        cosas: [
          ['fridge', 'k', 'es la nevera. The fridge is in the kitchen.', 'Guarda la comida fría.'],
          ['cooker', 'k', 'sirve para cocinar.', 'Está caliente cuando se usa.'],
          ['bed', 'r', 'es la cama.', 'Se parece mucho al nombre de su habitación.'],
          ['pillow', 'r', 'es la almohada.', 'Apoyas en ella la cabeza.'],
          ['shower', 'b', 'es la ducha.', 'Echa agua.'],
          ['toothbrush', 'b', 'es el cepillo de dientes: «tooth» es diente.', 'Se usa después de comer.'],
          ['toilet', 'b', 'es el váter.', 'Tiene una cisterna con agua.'],
        ],
        mision: [
          'Lleva cada objeto a su habitación.',
          'Hay dos cosas de la cocina y dos del dormitorio.',
          'The bed is in the bedroom. ¡Muy bien!',
        ],
      },
    ],
  },
};
