import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, circ, texto, serie } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const mete = d => `<g transform="translate(255 0)">${d}</g>`;
const red = [0, 1, 2]
  .flatMap(i =>
    [0, 1, 2, 3].map(j =>
      (i + j) % 2
        ? circ(120 + j * 70, 130 + i * 70, 34, '#86efac', { trazo: VERDE }) + texto('−', 120 + j * 70, 141 + i * 70, 30)
        : circ(120 + j * 70, 130 + i * 70, 22, '#fdba74', { trazo: NARANJA }) +
          texto('+', 120 + j * 70, 140 + i * 70, 28),
    ),
  )
  .join('');
const ION = rect(0, 0, 960, 360, '#f8fafc') + mete(red),
  MET =
    rect(0, 0, 960, 360, '#f8fafc') +
    mete(
      serie(
        12,
        i =>
          circ(120 + (i % 4) * 70, 110 + Math.floor(i / 4) * 75, 26, '#cbd5e1', { trazo: GRIS }) +
          texto('+', 120 + (i % 4) * 70, 120 + Math.floor(i / 4) * 75, 28),
      ) + serie(18, i => circ(80 + ((i * 83) % 290), 74 + ((i * 47) % 220), 7, AZUL)),
    ),
  COV =
    rect(0, 0, 960, 360, '#f8fafc') +
    mete(
      [
        [140, 110],
        [320, 210],
        [130, 270],
      ]
        .map(
          ([x, y]) =>
            circ(x, y, 34, '#fca5a5', { trazo: ROJO }) +
            circ(x - 34, y + 26, 20, '#fff', { trazo: GRIS }) +
            circ(x + 34, y + 26, 20, '#fff', { trazo: GRIS }),
        )
        .join(''),
    );

export default {
  titulo: 'Tipos de enlace',
  curso: '4.º',
  texto: 'Relaciona el enlace con lo que se nota de cada sustancia.',
  cursos: {
    4: [
      'Los átomos se unen para tener la última capa completa. En el enlace iónico, un metal cede electrones a un no metal y los iones se atraen. En el covalente, dos no metales comparten electrones. En el metálico, los átomos de un metal comparten una nube de electrones.',
      'El tipo de enlace explica las propiedades: la sal es dura y frágil, el cobre conduce, y el agua funde a baja temperatura.',
    ],
    mas4: [
      [
        'Redes covalentes',
        'En el diamante o en el cuarzo todos los átomos están unidos por enlaces covalentes. Son muy duros y funden a temperaturas altísimas.',
      ],
      [
        'Entre moléculas',
        'Lo que se rompe al hervir el agua no son los enlaces entre H y O, sino las fuerzas entre moléculas, que son mucho más débiles.',
      ],
    ],
  },
  dibujo: lamina('#f0fdf4', d => {
    d.circulo(36, 45, 14, '#fdba74', { trazo: '#d97706', g: 2 });
    d.texto('+', 36, 46, 18);
    d.circulo(66, 45, 18, '#86efac', { trazo: '#15803d', g: 2 });
    d.texto('−', 66, 46, 18);
    d.circulo(112, 45, 17, '#7dd3fc', { trazo: '#0369a1', g: 2 });
    d.circulo(134, 45, 17, '#7dd3fc', { trazo: '#0369a1', g: 2 });
    d.circulo(123, 41, 2.6, '#1e293b');
    d.circulo(123, 50, 2.6, '#1e293b');
  }),
  taller: {
    pestana: 'Los tres tipos',
    retos: [
      {
        nombre: '¿Qué dibujo es?',
        tipo: 'responde',
        alto: 360,
        mision: [
          'Reconoce cada enlace por su dibujo.',
          'Fíjate en si hay iones de dos clases, moléculas sueltas o una nube de electrones.',
          'La forma de la red ya anuncia las propiedades.',
        ],
        preguntas: [
          {
            dibujo: ION,
            p: '¿Qué enlace tiene esta red?',
            ops: ['Iónico', 'Covalente', 'Metálico'],
            explica: 'Se alternan iones positivos y negativos.',
          },
          {
            dibujo: MET,
            p: '¿Y esta?',
            ops: ['Metálico', 'Iónico', 'Covalente'],
            explica: 'Los puntos azules son electrones que se mueven por toda la red.',
          },
          {
            dibujo: COV,
            p: '¿Y estas partículas?',
            ops: ['Covalente', 'Metálico', 'Iónico'],
            explica: 'Son moléculas separadas: agua.',
          },
        ],
      },
      {
        nombre: 'Mira quién se une',
        tipo: 'clasifica',
        ayuda: [
          ['Metal + no metal', 'iónico'],
          ['No metal + no metal', 'covalente'],
          ['Metal + metal', 'metálico'],
        ],
        cajas: [
          ['i', 'Iónico'],
          ['c', 'Covalente'],
          ['m', 'Metálico'],
        ],
        mision: [
          'Predice el enlace de cada sustancia.',
          'Busca cada elemento en la tabla: ¿metal o no metal?',
          'Con saber quién se une, casi siempre aciertas.',
        ],
        cosas: [
          ['NaCl, sal', 'i', 'el sodio cede un electrón al cloro.'],
          ['O₂', 'c', 'dos no metales iguales comparten.'],
          ['Cobre', 'm', 'todos son metales.'],
          ['CaF₂', 'i', 'calcio y flúor: metal y no metal.'],
          ['CH₄, metano', 'c', 'carbono e hidrógeno son no metales.'],
          ['Hierro', 'm', 'es un metal.'],
          ['KBr', 'i', 'potasio y bromo.'],
          ['CO₂', 'c', 'carbono y oxígeno comparten.'],
        ],
      },
      {
        nombre: 'Por sus propiedades',
        tipo: 'clasifica',
        cajas: [
          ['i', 'Iónica'],
          ['c', 'Covalente molecular'],
          ['m', 'Metálica'],
          ['r', 'Red covalente'],
        ],
        mision: [
          'Identifica sustancias por cómo se comportan.',
          'Lo que conduce siempre, lo que conduce solo disuelto y lo que no conduce nunca.',
          'Así trabaja un laboratorio con una muestra desconocida.',
        ],
        cosas: [
          ['Funde a 801 °C, frágil, conduce disuelta', 'i', 'es la sal común.'],
          ['Conduce en sólido y se puede hacer hilos', 'm', 'es el cobre.'],
          ['Es un gas a temperatura ambiente', 'c', 'las fuerzas entre moléculas son débiles.'],
          ['Durísimo, funde a miles de grados, no conduce', 'r', 'es el diamante.'],
          ['Brilla y se deforma sin romperse', 'm', 'las capas de átomos resbalan.'],
          ['Líquido, no conduce si es puro', 'c', 'como el alcohol.'],
          [
            'Cristales que se parten con un golpe',
            'i',
            'al moverse una capa, quedan juntos iones iguales y se repelen.',
          ],
        ],
      },
    ],
  },
};
