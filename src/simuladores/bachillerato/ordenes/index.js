import { circ, TINTA, rect, camino, poli, linea, serie, segmento } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const col = (x, or) => {
  const y0 = 150,
    y1 = 404,
    w = or === 'd' ? 15 : 12;
  return (
    poli(
      [
        [x - w + 2, y0],
        [x + w - 2, y0],
        [x + w, y1],
        [x - w, y1],
      ],
      '#fef9c3',
      { trazo: '#a8a29e' },
    ) +
    serie(4, i =>
      segmento(x - w + 5 + (i * (w * 2 - 10)) / 3, y0 + 3, x - w + 4 + (i * (w * 2 - 8)) / 3, y1 - 3, '#d6d3d1', 1.5),
    ) +
    rect(x - w - 5, 140, 2 * w + 10, 11, '#fde68a', { trazo: '#a8a29e' })
  );
};
const TEM =
  rect(0, 0, 960, 480, '#e0f2fe') +
  rect(0, 440, 960, 40, '#d9f99d') +
  serie(3, i => rect(150 + i * 12, 428 - i * 12, 660 - i * 24, 13, '#e7e5e4', { trazo: '#a8a29e' })) +
  serie(6, i => col(220 + i * 104, 'd')) +
  rect(190, 116, 580, 25, '#fef3c7', { trazo: '#a8a29e' }) +
  rect(190, 78, 580, 38, '#fde68a', { trazo: '#a8a29e' }) +
  serie(
    11,
    i =>
      rect(200 + i * 54, 80, 20, 34, '#d97706') +
      segmento(207 + i * 54, 82, 207 + i * 54, 112, '#fde68a', 2) +
      segmento(213 + i * 54, 82, 213 + i * 54, 112, '#fde68a', 2),
  ) +
  rect(176, 68, 608, 11, '#fef3c7', { trazo: '#a8a29e' }) +
  poli(
    [
      [176, 68],
      [480, 6],
      [784, 68],
    ],
    '#fbbf24',
    { trazo: '#a8a29e', g: 4 },
  );
const CAP = o => {
  const f =
    o === 'd'
      ? camino('M130 190H270L300 150H100Z', '#fde68a', { trazo: TINTA, g: 3 }) +
        rect(90, 122, 220, 28, '#fef3c7', { trazo: TINTA, g: 3 })
      : o === 'j'
        ? rect(100, 122, 200, 16, '#fef3c7', { trazo: TINTA, g: 3 }) +
          rect(110, 138, 180, 34, '#fde68a', { trazo: TINTA, g: 3 }) +
          rect(132, 172, 136, 28, '#fef3c7', { trazo: TINTA, g: 3 }) +
          [
            [112, 1],
            [288, -1],
          ]
            .map(
              ([x, k]) =>
                circ(x, 170, 33, '#fde68a', { trazo: TINTA, g: 3 }) +
                linea(
                  Array.from({ length: 60 }, (_, i) => {
                    const a = (i / 59) * 15 - 1.57,
                      r = 26 * (1 - i / 66);
                    return [x + k * r * Math.cos(a), 170 + r * Math.sin(a)];
                  }),
                  TINTA,
                  3,
                ),
            )
            .join('')
        : rect(96, 96, 208, 16, '#fef3c7', { trazo: TINTA, g: 3 }) +
          camino('M134 200L112 112H288L266 200Z', '#fde68a', { trazo: TINTA, g: 3 }) +
          serie(4, i => camino(`M${138 + i * 34} 200q-10 -30 10 -44q22 14 12 44Z`, '#d97706', { trazo: TINTA })) +
          serie(3, i => camino(`M${152 + i * 36} 160q-8 -26 10 -40q18 14 12 40Z`, '#f59e0b', { trazo: TINTA }));
  return `<g transform="translate(280 -60)">${f}${poli(
    [
      [134, 200],
      [266, 200],
      [272, 410],
      [128, 410],
    ],
    '#fef9c3',
    { trazo: TINTA, g: 3 },
  )}${serie(6, i => segmento(146 + i * 21.5, 206, 144 + i * 22.5, 406, '#a8a29e', 3))}</g>`;
};

export default {
  titulo: 'Los órdenes griegos',
  curso: '2.º',
  texto: 'Busca las partes de un templo y distingue los tres órdenes.',
  cursos: {
    2: [
      'El templo griego era la casa del dios, no un lugar para reunir a los fieles: por eso importa más por fuera. Se construye con dinteles, es decir, con columnas y piezas horizontales, sin arcos.',
      'El orden dórico es el más sobrio: sin basa, capitel liso y friso con triglifos y metopas. El jónico lleva basa, volutas y friso corrido. El corintio, hojas de acanto.',
      'Los griegos corregían los efectos de la vista: en el Partenón, el suelo se curva hacia arriba en el centro, las columnas se inclinan un poco hacia dentro y su fuste se ensancha. Es el éntasis.',
    ],
    mas2: [
      [
        'La proporción',
        'La altura de la columna se mide en veces su diámetro: el dórico clásico ronda las 5 o 6; el jónico, 8 o 9; el corintio, 10.',
      ],
      ['No eran blancos', 'Estaban pintados de azul, rojo y dorado.'],
      [
        'Los romanos',
        'Añadieron el toscano y el compuesto, y usaron los órdenes también como adorno: en el Coliseo están superpuestos.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Las partes del templo',
        tipo: 'senala',
        dibujo: TEM,
        puntos: [
          ['Frontón', 480, 42, 'El triángulo de arriba. Su interior es el tímpano, con esculturas.'],
          ['Triglifo', 372, 97, 'La pieza con tres bandas verticales.'],
          ['Metopa', 453, 97, 'El hueco cuadrado entre dos triglifos, muchas veces con relieves.'],
          ['Arquitrabe', 700, 128, 'La viga de piedra que se apoya en las columnas.'],
          ['Capitel', 220, 145, 'Une el fuste con el arquitrabe. Es lo que más distingue los órdenes.'],
          ['Fuste', 636, 270, 'El cuerpo de la columna, con estrías.'],
          ['Estilóbato', 292, 410, 'El escalón de arriba, donde se apoyan las columnas.'],
          ['Cornisa', 250, 73, 'Sobresale y protege de la lluvia.'],
        ],
        mision: [
          'Señala las ocho partes.',
          'De arriba abajo: frontón, entablamento (cornisa, friso y arquitrabe), columna y escalones.',
          'Es un templo hexástilo: seis columnas en la fachada.',
        ],
      },
      {
        nombre: '¿Qué orden es?',
        tipo: 'responde',
        alto: 360,
        preguntas: [
          {
            p: '¿Qué orden es este?',
            dibujo: rect(0, 0, 960, 360, '#f8fafc') + CAP('j'),
            ops: ['Jónico', 'Dórico', 'Corintio'],
            explica: 'Las dos volutas, como un pergamino enrollado.',
          },
          {
            p: '¿Y este?',
            dibujo: rect(0, 0, 960, 360, '#f8fafc') + CAP('d'),
            ops: ['Dórico', 'Jónico', 'Corintio'],
            explica: 'Un capitel liso: el equino, curvo, y el ábaco, cuadrado.',
          },
          {
            p: '¿Y este otro?',
            dibujo: rect(0, 0, 960, 360, '#f8fafc') + CAP('c'),
            ops: ['Corintio', 'Dórico', 'Jónico'],
            explica: 'Hojas de acanto en dos filas.',
          },
        ],
        mision: [
          'Reconoce los tres órdenes.',
          'Mira solo el capitel.',
          'Cuentan que el corintio nació al ver un cesto rodeado de hojas de acanto.',
        ],
      },
      {
        nombre: 'Rasgos y ejemplos',
        tipo: 'clasifica',
        cajas: [
          ['d', 'Dórico'],
          ['j', 'Jónico'],
          ['c', 'Corintio'],
        ],
        cosas: [
          ['La columna se apoya directamente en el suelo, sin basa', 'd', 'Solo el dórico griego.'],
          ['El Partenón, por fuera', 'd', 'De 447 a 432 a. C.'],
          ['Friso corrido con relieves', 'j', 'Sin triglifos ni metopas.'],
          ['Templo de Atenea Niké', 'j', 'Pequeño y elegante, a la entrada de la Acrópolis.'],
          ['El Erecteion, el de las cariátides', 'j', 'Las figuras de mujer hacen de columnas.'],
          ['Templo de Zeus Olímpico, en Atenas', 'c', 'Lo terminó el emperador Adriano.'],
          ['El preferido de los romanos para sus templos', 'c', 'Como en la Maison Carrée, de Nimes, o en el Panteón.'],
          ['Triglifos y metopas', 'd', 'Recuerdan las vigas de los templos de madera.'],
        ],
        mision: [
          'Clasifica los ocho.',
          'El más antiguo es el más sobrio.',
          'Un mismo edificio puede mezclarlos: el Partenón tiene un friso jónico por dentro.',
        ],
      },
      {
        nombre: 'Escultura griega',
        tipo: 'ordena',
        pide: 'Ordénalas de la más antigua a la más moderna.',
        cosas: [
          ['Kuros y koré', 'Época arcaica, siglo VI a. C.: rígidos y sonrientes'],
          ['Auriga de Delfos', 'Estilo severo, hacia 475 a. C.'],
          ['Doríforo, de Policleto', 'Clasicismo, hacia 440 a. C.: siete cabezas y contraposto'],
          ['Hermes con el niño Dioniso, atribuido a Praxíteles', 'Siglo IV a. C.: curva suave'],
          ['Laocoonte y sus hijos', 'Helenismo: movimiento y dolor'],
        ],
        mision: [
          'Ordena las cinco.',
          'De la rigidez al movimiento y a la emoción.',
          'Muchas solo las conocemos por copias romanas en mármol.',
        ],
      },
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.figura(
      [
        [18, 34],
        [80, 8],
        [142, 34],
      ],
      '#fbbf24',
    );
    d.caja(22, 34, 116, 9, '#fde68a');
    for (let i = 0; i < 5; i++) d.caja(28 + i * 24, 43, 9, 35, '#fef9c3');
    d.caja(16, 78, 128, 6, '#d6d3d1');
  }),
};
