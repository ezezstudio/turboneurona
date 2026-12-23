import { cartel } from '../../../motor/dibujo.js';

export default {
  titulo: 'España en el siglo XX',
  curso: '4.º',
  texto: 'Ordena de Alfonso XIII a la entrada en Europa.',
  cursos: {
    4: [
      'España empezó el siglo XX con Alfonso XIII y pasó por dos dictaduras, una república, una guerra civil y una transición a la democracia.',
      'La Segunda República (1931 a 1939) aprobó el voto de las mujeres. El golpe de Estado de julio de 1936 llevó a la Guerra Civil. La dictadura de Franco duró hasta 1975. La Constitución es de 1978.',
    ],
    mas4: [
      [
        'Clara Campoamor',
        'Defendió en las Cortes el voto femenino, contra parte de su propio partido. Se aprobó el 1 de octubre de 1931.',
      ],
      ['El exilio', 'Al acabar la guerra, cerca de medio millón de personas cruzaron a Francia. Muchos no volvieron.'],
      [
        'El desarrollo',
        'Desde 1959, el Plan de Estabilización abrió la economía. Llegaron el turismo y el dinero de los emigrantes.',
      ],
    ],
  },
  dibujo: cartel('#e0f2fe', [
    ['1931', '#7c3aed'],
    ['1936', '#b91c1c'],
    ['1978', '#15803d'],
    ['1986', '#0369a1'],
  ]),
  taller: {
    pestana: 'Claves',
    retos: [
      {
        nombre: 'De 1902 a 1939',
        tipo: 'ordena',
        mision: [
          'Ordena el primer tercio del siglo.',
          'Dictadura, república y guerra, por ese orden.',
          'En ocho años se pasó de la ilusión de la República a la guerra.',
        ],
        cosas: [
          ['Alfonso XIII empieza a reinar', '1902.'],
          ['Semana Trágica de Barcelona', '1909, contra el envío de soldados a Marruecos.'],
          ['Dictadura de Primo de Rivera', '1923 a 1930.'],
          ['Segunda República', '14 de abril de 1931.'],
          ['Las mujeres votan en unas generales', 'Noviembre de 1933.'],
          ['Golpe de Estado y Guerra Civil', 'Julio de 1936.'],
          ['Termina la guerra', '1 de abril de 1939.'],
        ],
      },
      {
        nombre: 'De 1939 a 1992',
        tipo: 'ordena',
        mision: [
          'Ordena la dictadura y la democracia.',
          'La Constitución se votó tres años después de morir Franco.',
          'La Transición se hizo con acuerdos, pero también con mucha tensión en la calle.',
        ],
        cosas: [
          ['Cartillas de racionamiento', '1939 a 1952.'],
          ['Entrada en la ONU', '1955.'],
          ['Plan de Estabilización', '1959.'],
          ['Muere Franco', '20 de noviembre de 1975.'],
          ['Primeras elecciones democráticas', '15 de junio de 1977.'],
          ['Constitución', '6 de diciembre de 1978.'],
          ['Intento de golpe de Estado del 23-F', '1981.'],
          ['Entrada en la Comunidad Europea', '1 de enero de 1986.'],
          ['Juegos de Barcelona y Expo de Sevilla', '1992.'],
        ],
      },
      {
        nombre: '¿De qué época es?',
        tipo: 'clasifica',
        cajas: [
          ['r', 'Segunda República'],
          ['f', 'Dictadura de Franco'],
          ['d', 'Democracia'],
        ],
        mision: [
          'Pon cada hecho en su régimen.',
          'Fíjate en si hay libertades y partidos.',
          'Los derechos se ganan, y también se pierden.',
        ],
        cosas: [
          ['Se aprueba el divorcio por primera vez', 'r', 'ley de 1932. Franco la anuló y volvió en 1981.'],
          ['Censura de libros y películas', 'f', 'todo pasaba por un censor.'],
          ['Estado de las autonomías', 'd', 'lo creó la Constitución de 1978.'],
          ['Un solo partido permitido', 'f', 'los demás estaban prohibidos.'],
          ['Misiones Pedagógicas', 'r', 'llevaban libros, cine y teatro a los pueblos.'],
          [
            'La mujer casada necesita permiso del marido para trabajar',
            'f',
            'esa norma duró hasta 1975, según el caso.',
          ],
          ['Ley del matrimonio entre personas del mismo sexo', 'd', 'es de 2005.'],
          ['Estatuto de Cataluña de 1932', 'r', 'fue el primero de la República.'],
        ],
      },
    ],
  },
};
