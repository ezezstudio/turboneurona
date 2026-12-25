import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El ciclo de Wilson',
  curso: '1.º y 2.º',
  texto: 'Abre y cierra un océano en el orden en que ocurre.',
  cursos: {
    1: [
      'Los océanos nacen, crecen y se cierran en unos 400 o 500 millones de años. Esa sucesión de etapas se llama ciclo de Wilson, por el geólogo John Tuzo Wilson.',
      'Lo mueve el calor interno: el peso de la placa que se hunde tira del resto, y hay corrientes en el manto. La litosfera oceánica se crea en las dorsales y se destruye en las zonas de subducción; la continental, menos densa, no se hunde.',
    ],
    2: [
      'Las pruebas están en las rocas: las ofiolitas, restos de fondo oceánico en lo alto de una cordillera, señalan un océano que ya no existe.',
      'La Península tiene restos de dos ciclos: el hercínico (o varisco), que formó Pangea, y el alpino, que levantó los Pirineos y las Béticas al cerrarse el Tetis.',
    ],
    mas1: [
      [
        'La prueba magnética',
        'Las rocas del fondo del Atlántico guardan bandas simétricas de magnetismo a los dos lados de la dorsal. Son la prueba de que se abre, a unos 2 cm al año.',
      ],
    ],
    mas2: [
      [
        'El próximo supercontinente',
        'Dentro de unos 250 millones de años, los continentes podrían volver a juntarse. Uno de los nombres propuestos es Pangea Última.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'De continente a cordillera',
        tipo: 'ordena',
        pide: 'Ordena las etapas de un ciclo completo.',
        cosas: [
          ['Un punto caliente abomba el continente', 'La litosfera se calienta y se adelgaza'],
          ['Se abre un rift', 'Fallas normales, un valle alargado y volcanes'],
          ['Entra el mar: océano estrecho', 'Aparece la primera corteza oceánica'],
          ['Océano ancho con una dorsal', 'Los bordes de los continentes están tranquilos'],
          ['Empieza la subducción', 'La corteza vieja y densa se hunde: fosas y volcanes'],
          ['El océano se estrecha', 'Se hunde más corteza de la que se crea'],
          ['Chocan los continentes', 'Se levanta una cordillera'],
          ['La erosión gasta la cordillera', 'Queda un continente mayor, cosido por una sutura'],
        ],
        mision: [
          'Ordena las ocho etapas.',
          'Primero se abre, luego se cierra.',
          'Has recorrido unos 450 millones de años.',
        ],
      },
      {
        nombre: 'Un ejemplo de hoy',
        tipo: 'clasifica',
        pide: '¿En qué etapa está cada lugar?',
        cajas: [
          ['ri', 'Rift'],
          ['es', 'Océano estrecho'],
          ['an', 'Océano ancho'],
          ['su', 'Subducción'],
          ['co', 'Colisión'],
        ],
        cosas: [
          ['Gran Valle del Rift, en África', 'ri', 'África oriental se está partiendo.'],
          ['Mar Rojo', 'es', 'Tiene ya fondo oceánico y se ensancha.'],
          ['Océano Atlántico', 'an', 'Crece por la dorsal y casi no tiene subducción.'],
          ['Fosa de Perú y Chile, con los Andes', 'su', 'La placa de Nazca se hunde bajo Sudamérica.'],
          ['Himalaya', 'co', 'La India choca con Asia desde hace unos 50 millones de años.'],
          ['Japón', 'su', 'Es un arco de islas volcánicas.'],
          ['Alpes', 'co', 'Chocaron Europa y la microplaca de Adria.'],
          ['Golfo de Adén', 'es', 'Hermano del mar Rojo.'],
        ],
        mision: [
          'Coloca los ocho lugares.',
          'Piensa si se separan o se juntan, y si ya hay mar.',
          'El ciclo entero se puede ver hoy a la vez, en distintos lugares.',
        ],
      },
      {
        nombre: 'Leer las pruebas',
        tipo: 'responde',
        preguntas: [
          {
            p: 'En lo alto de una cordillera aparecen basaltos almohadillados de fondo marino. ¿Qué cuentan?',
            ops: ['Allí hubo un océano que se cerró', 'El mar llegó a cubrir la montaña', 'Hubo un volcán en la cima'],
            explica: 'Son ofiolitas: trozos de corteza oceánica que quedaron atrapados en el choque.',
          },
          {
            p: '¿Por qué no hay fondo oceánico de más de unos 200 millones de años, salvo rarezas?',
            ops: ['Se destruye en las zonas de subducción', 'La Tierra no tenía océanos', 'Lo tapan los sedimentos'],
            explica: 'Con la edad se enfría, se hace más densa y se hunde.',
          },
          {
            p: 'Las edades del fondo del Atlántico son simétricas a los dos lados de la dorsal. ¿Por qué?',
            ops: [
              'Se forma en el centro y se separa hacia los lados',
              'Los dos continentes son iguales',
              'Las corrientes reparten los sedimentos',
            ],
            explica: 'Cuanto más lejos de la dorsal, más antiguo.',
          },
          {
            p: '¿Qué fuerza se considera hoy la principal para mover las placas?',
            ops: ['El tirón de la placa que se hunde', 'El giro de la Tierra', 'Las mareas'],
            explica: 'Las placas con mucha subducción son las que más corren.',
          },
          {
            p: '¿Por qué hay terremotos en Granada?',
            ops: [
              'Cerca está el límite entre las placas africana y euroasiática',
              'Hay un punto caliente',
              'Se abre un rift bajo Sierra Nevada',
            ],
            explica: 'África y Europa se acercan unos 5 milímetros al año.',
          },
        ],
        mision: [
          'Contesta a las cinco sin fallos pendientes.',
          'Piensa qué se crea y qué se destruye en cada borde.',
          'La tectónica explica volcanes, terremotos y montañas a la vez.',
        ],
      },
      {
        nombre: 'Los ciclos en la Península',
        tipo: 'clasifica',
        cajas: [
          ['he', 'Ciclo hercínico', 'hace 380 a 300 millones de años'],
          ['al', 'Ciclo alpino', 'los últimos 80 millones de años'],
        ],
        cosas: [
          ['El Macizo Ibérico, de Galicia a Sierra Morena', 'he', 'Es el resto gastado de una gran cordillera.'],
          ['Los Pirineos', 'al', 'Iberia chocó con Europa.'],
          ['Los granitos de La Pedriza', 'he', 'Cristalizaron en profundidad hace unos 300 millones de años.'],
          ['La cordillera Bética', 'al', 'Ahí está el Mulhacén.'],
          ['La formación de Pangea', 'he', 'Se juntaron casi todos los continentes.'],
          ['El cierre del mar de Tetis', 'al', 'El Mediterráneo es, en parte, lo que queda.'],
          [
            'El último levantamiento del Sistema Central, en España',
            'al',
            'Rocas hercínicas levantadas por el empuje alpino.',
          ],
        ],
        mision: [
          'Coloca las siete pistas.',
          'Las montañas altas y afiladas suelen ser jóvenes.',
          'En el Sistema Central se juntan las dos historias.',
        ],
      },
    ],
  },
  dibujo: lamina('#bfdbfe', d => {
    d.caja(0, 60, 160, 30, '#fb923c');
    d.figura(
      [
        [0, 38],
        [52, 38],
        [64, 60],
        [0, 66],
      ],
      '#a16207',
    );
    d.figura(
      [
        [160, 38],
        [108, 38],
        [96, 60],
        [160, 66],
      ],
      '#a16207',
    );
    d.figura(
      [
        [52, 44],
        [108, 44],
        [98, 56],
        [62, 56],
      ],
      '#0ea5e9',
    );
    d.figura(
      [
        [62, 56],
        [98, 56],
        [90, 64],
        [70, 64],
      ],
      '#334155',
    );
    d.figura(
      [
        [74, 56],
        [86, 56],
        [80, 84],
      ],
      '#dc2626',
    );
  }),
};
