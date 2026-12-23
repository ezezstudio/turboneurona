import { rect, poli, linea } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';
import { enMadrid, madrid } from '../../../motor/espana.js';

const rio = (...p) =>
  linea(
    p.map(q => enMadrid(...q)),
    '#0284c7',
    7,
  );
const MAPA = (sierra = true) =>
  rect(0, 0, 960, 480, '#f8fafc') +
  madrid('#fde68a') +
  (sierra
    ? [
        [-3.99, 40.77],
        [-3.93, 40.84],
        [-3.86, 40.9],
        [-3.74, 40.96],
        [-3.62, 41.03],
        [-3.5, 41.08],
        [-4.08, 40.7],
        [-4.14, 40.63],
      ]
        .map(p => {
          const [x, y] = enMadrid(...p);
          return (
            poli(
              [
                [x - 24, y + 14],
                [x, y - 24],
                [x + 24, y + 14],
              ],
              '#a8a29e',
            ) +
            poli(
              [
                [x - 9, y - 10],
                [x, y - 24],
                [x + 9, y - 10],
              ],
              '#fff',
            )
          );
        })
        .join('')
    : '') +
  rio([-3.95, 40.79], [-3.86, 40.7], [-3.8, 40.55], [-3.73, 40.42], [-3.6, 40.32], [-3.53, 40.3]) +
  rio([-3.44, 41.08], [-3.52, 40.85], [-3.56, 40.6], [-3.53, 40.4], [-3.52, 40.2], [-3.6, 40.05]) +
  rio([-3.2, 40.56], [-3.36, 40.49], [-3.5, 40.42]) +
  rio([-3.25, 40.04], [-3.45, 40.03], [-3.6, 40.045], [-3.78, 39.98]);
const en = (nombre, lon, lat, porque) => [nombre, ...enMadrid(lon, lat), porque];

export default {
  titulo: 'La Comunidad de Madrid',
  curso: '3.º y 4.º',
  texto: 'Sitúa la sierra, los ríos y las ciudades de Madrid.',
  cursos: {
    3: [
      'La Comunidad de Madrid está en el centro de España. En el noroeste hay montañas: es la sierra de Guadarrama. En el sur y en el este, el terreno es más llano.',
      'La capital es la ciudad de Madrid, que también es la capital de España.',
    ],
    4: [
      'La Comunidad tiene 179 municipios. Su pico más alto es Peñalara, con 2.428 metros.',
      'Los ríos bajan desde la sierra hacia el sur: el Manzanares y el Henares llegan al Jarama, y el Jarama, al Tajo.',
    ],
    mas4: [
      [
        'Quién gobierna',
        'La Asamblea de Madrid hace las leyes de la Comunidad, y el Gobierno regional las aplica. La fiesta de la Comunidad es el 2 de mayo.',
      ],
      [
        'Cuatro tesoros',
        'Son Patrimonio de la Humanidad el Monasterio de El Escorial, la Universidad y el centro histórico de Alcalá, el Paisaje Cultural de Aranjuez, y el Prado y el Retiro.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.figura(
      [
        [18, 72],
        [52, 26],
        [70, 48],
        [92, 18],
        [140, 72],
      ],
      '#a8a29e',
    );
    d.figura(
      [
        [84, 29],
        [92, 18],
        [102, 29],
      ],
      '#fff',
    );
    d.linea(
      [
        [92, 40],
        [84, 54],
        [96, 66],
        [90, 84],
      ],
      '#0284c7',
      5,
    );
    d.circulo(118, 74, 6, '#dc2626');
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'Ciudades',
        tipo: 'senala',
        dibujo: MAPA(),
        texto: 'El norte está arriba. El recorrido de los ríos está simplificado.',
        ayuda: [
          ['Alcalá de Henares', 'al este'],
          ['Aranjuez', 'al sur, junto al Tajo'],
          ['El Escorial', 'al oeste, en la sierra'],
          ['Móstoles', 'al suroeste de Madrid'],
        ],
        puntos: [
          en('Madrid', -3.7, 40.42, 'es la capital y la ciudad más grande.'),
          en('Alcalá de Henares', -3.36, 40.48, 'allí nació Cervantes.'),
          en('Aranjuez', -3.6, 40.03, 'tiene un palacio y jardines junto al Tajo.'),
          en('El Escorial', -4.14, 40.59, 'Felipe II mandó construir su monasterio.'),
          en('Móstoles', -3.86, 40.32, 'es el segundo municipio con más gente.'),
        ],
        mision: [
          'Sitúa las cinco ciudades.',
          'Las pistas dicen si están al norte, al sur, al este o al oeste.',
          'La mayoría de la gente vive en Madrid y en los municipios de alrededor.',
        ],
      },
      {
        nombre: 'Montes y ríos',
        tipo: 'senala',
        dibujo: MAPA(),
        ayuda: [
          ['Manzanares', 'pasa por Madrid'],
          ['Henares', 'viene del este'],
          ['Jarama', 'baja de norte a sur'],
          ['Tajo', 'pasa por el sur'],
        ],
        puntos: [
          en('Peñalara', -3.95, 40.85, 'con 2.428 metros, es el pico más alto.'),
          en('Río Manzanares', -3.8, 40.55, 'nace en la sierra y cruza la capital.'),
          en('Río Jarama', -3.55, 40.66, 'recoge el agua del Manzanares y del Henares.'),
          en('Río Henares', -3.24, 40.54, 'pasa por Alcalá.'),
          en('Río Tajo', -3.36, 40.035, 'es el río más largo de la península.'),
        ],
        mision: [
          'Encuentra la montaña y los cuatro ríos.',
          'Sigue cada línea azul desde la sierra hacia abajo.',
          'Los ríos bajan de la montaña y se van juntando.',
        ],
      },
      {
        nombre: 'Montaña o llano',
        tipo: 'clasifica',
        cajas: [
          ['m', 'Sierra'],
          ['l', 'Llano y vega'],
          ['c', 'Gran ciudad'],
        ],
        mision: [
          'Pon cada cosa en su paisaje.',
          'Piensa en qué hay en cada sitio y a qué se dedica la gente.',
          'En la misma comunidad hay paisajes muy distintos.',
        ],
        cosas: [
          ['Pinares', 'm', 'crecen bien donde hace más frío.'],
          ['Estación de esquí', 'm', 'hace falta altura y nieve.'],
          ['Huertas junto al Tajo', 'l', 'el río riega la vega.'],
          ['Viñas', 'l', 'crecen en el sureste, seco y soleado.'],
          ['Metro', 'c', 'mueve a mucha gente a la vez.'],
          ['Rascacielos', 'c', 'hay muchas personas en poco espacio.'],
          ['Vacas en prados de altura', 'm', 'allí hay hierba fresca.'],
        ],
      },
      {
        nombre: 'Lo que sé de Madrid',
        tipo: 'responde',
        ayuda: [
          ['Municipios', '179'],
          ['Fiesta', '2 de mayo'],
          ['Bandera', 'roja con 7 estrellas'],
          ['Alrededor', 'Castilla y León y Castilla-La Mancha'],
        ],
        mision: [
          'Contesta cuatro preguntas sobre la Comunidad.',
          'Todo está en los datos.',
          'Ya conoces un poco mejor tu comunidad.',
        ],
        preguntas: [
          {
            p: '¿Cuántas estrellas tiene la bandera?',
            ops: ['7', '5', '12'],
            explica: 'Recuerdan a una constelación, la Osa Menor.',
          },
          {
            p: '¿Qué día es la fiesta de la Comunidad?',
            ops: ['El 2 de mayo', 'El 12 de octubre', 'El 6 de enero'],
            explica: 'Recuerda el levantamiento de 1808 contra el ejército francés.',
          },
          {
            p: '¿Tiene mar?',
            ops: ['No, está en el centro', 'Sí, al sur', 'Sí, al este'],
            explica: 'Está rodeada por Castilla y León y por Castilla-La Mancha.',
          },
          {
            p: '¿Cuántos municipios tiene?',
            ops: ['179', '17', '1.790'],
            explica: 'Van desde la capital hasta pueblos con menos de cien vecinos.',
          },
        ],
      },
    ],
  },
};
