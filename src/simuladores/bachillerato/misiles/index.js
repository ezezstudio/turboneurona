import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Trece días de octubre',
  curso: '1.º',
  texto: 'Decide en la crisis de los misiles sin llegar a la guerra.',
  cursos: {
    1: [
      'En octubre de 1962, un avión espía de Estados Unidos fotografió rampas de misiles soviéticos en Cuba, a 150 kilómetros de Florida. Durante trece días, del 16 al 28, el mundo estuvo al borde de la guerra nuclear.',
      'Venía de lejos: la revolución cubana de 1959, el intento fallido de invasión en bahía de Cochinos en 1961 y los misiles estadounidenses en Turquía, junto a la URSS.',
      'La salida fue negociada: la URSS retiró los misiles, Estados Unidos prometió no invadir Cuba y, en secreto, quitó los suyos de Turquía. Después se instaló el «teléfono rojo» entre Washington y Moscú.',
    ],
    mas1: [
      [
        'Vasili Arjípov',
        'El 27 de octubre, un submarino soviético cercado estuvo a punto de lanzar un torpedo nuclear. Este oficial se negó a dar su permiso.',
      ],
      [
        'La Guerra Fría',
        'Las dos superpotencias no lucharon entre sí directamente, pero sí en guerras de otros: Corea, Vietnam o Afganistán.',
      ],
      [
        'Destrucción mutua asegurada',
        'Si los dos bandos pueden destruirse, ninguno se atreve a empezar. Es un equilibrio basado en el miedo.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'En el despacho',
        tipo: 'decide',
        ayuda: [
          ['Riesgo', 'Si llega a 100, estalla la guerra.'],
          ['Misiles', 'Los que quedan en Cuba. Hay que llegar a 0.'],
        ],
        medidores: [
          ['r', 'Riesgo de guerra', 45],
          ['m', 'Misiles en Cuba', 100],
          ['p', 'Apoyo en tu país', 50],
        ],
        pasos: [
          {
            texto:
              '16 de octubre. Eres el presidente de Estados Unidos y te enseñan las fotografías. Tus generales quieren actuar ya.',
            ops: [
              [
                'Reunir en secreto a un grupo de asesores',
                { r: -5, p: 0 },
                'Es lo que hizo Kennedy: el ExComm. Ganas unos días para pensar.',
              ],
              [
                'Bombardear las rampas mañana mismo',
                { r: 45, m: -60, p: 10 },
                'No es seguro destruirlas todas, y mueren soldados soviéticos.',
              ],
              ['Contarlo por televisión sin tener un plan', { r: 15, p: -10 }, 'Cunde el pánico y la URSS se prepara.'],
            ],
          },
          {
            texto: '20 de octubre. Hay dos planes sobre la mesa.',
            ops: [
              [
                'Bloquear por mar la llegada de más armas y llamarlo «cuarentena»',
                { r: 8, m: -10, p: 15 },
                'Un bloqueo es un acto de guerra. Con otra palabra deja una salida.',
              ],
              [
                'Invadir Cuba',
                { r: 45, m: -40, p: 5 },
                'Entonces no se sabía que allí ya había armas nucleares tácticas.',
              ],
              [
                'No hacer nada: también hay misiles en Turquía',
                { r: -5, p: -30 },
                'Es lógico, pero en tu país lo ven como una derrota.',
              ],
            ],
          },
          {
            texto: '24 de octubre. Los barcos soviéticos se acercan a la línea.',
            ops: [
              [
                'Dar tiempo y ordenar que no se dispare sin tu permiso',
                { r: -10, p: 0 },
                'Los barcos se paran o dan la vuelta.',
              ],
              ['Disparar al primero que cruce', { r: 40, p: 10 }, 'Un capitán nervioso puede empezar una guerra.'],
              ['Levantar el bloqueo', { r: -5, m: 10, p: -25 }, 'Llegan más piezas.'],
            ],
          },
          {
            texto:
              '27 de octubre, el «sábado negro». Derriban un avión tuyo sobre Cuba. Llegan dos cartas de Jrushchov: una conciliadora y otra más dura.',
            ops: [
              [
                'Contestar a la primera y no responder al ataque',
                { r: -15, m: -30 },
                'La idea es de Robert Kennedy y otros asesores.',
              ],
              [
                'Bombardear la base que ha disparado',
                { r: 40, m: -10, p: 10 },
                'Estaba previsto así. Kennedy lo frenó.',
              ],
              ['Exigir la retirada en doce horas', { r: 25, m: -10 }, 'Un ultimátum deja al otro sin salida.'],
            ],
          },
          {
            texto: 'Esa noche, tu hermano se reúne con el embajador soviético.',
            ops: [
              [
                'Prometer no invadir Cuba y quitar, en secreto, los misiles de Turquía',
                { r: -25, m: -60, p: 5 },
                'El 28 de octubre, Jrushchov anuncia la retirada.',
              ],
              ['Ofrecer solo no invadir Cuba', { r: 5, m: -40 }, 'Falta algo que él pueda enseñar a los suyos.'],
              [
                'Hacer público el cambio por Turquía',
                { r: -20, m: -60, p: -20 },
                'Funciona, pero los aliados de la OTAN se sienten traicionados.',
              ],
            ],
          },
        ],
        meta: m => m.r < 60 && m.m <= 10,
        fin: m =>
          m.r >= 100
            ? 'Ha estallado la guerra. No hay ganadores.'
            : m.m <= 10
              ? 'Los misiles vuelven a la URSS y nadie ha disparado.'
              : 'La crisis no se ha cerrado: quedan misiles en Cuba.',
        mision: [
          'Consigue que se vayan los misiles sin llegar a la guerra.',
          'Gana tiempo y deja siempre una salida al otro.',
          'Los dos cedieron algo. El acuerdo sobre Turquía fue secreto durante años.',
        ],
      },
      {
        nombre: 'La Guerra Fría',
        tipo: 'ordena',
        cosas: [
          ['Doctrina Truman y Plan Marshall', '1947'],
          ['Bloqueo de Berlín', '1948'],
          ['Guerra de Corea', '1950'],
          ['Muro de Berlín', '1961'],
          ['Crisis de los misiles', '1962'],
          ['Primavera de Praga', '1968'],
          ['Invasión soviética de Afganistán', '1979'],
          ['Caída del Muro', '1989'],
          ['Desaparición de la URSS', '1991'],
        ],
        mision: [
          'Ordena los nueve momentos.',
          'Berlín aparece tres veces: bloqueo, construcción y caída.',
          'De 1947 a 1991: cuarenta y cuatro años.',
        ],
      },
      {
        nombre: 'Dos bloques',
        tipo: 'clasifica',
        pide: '¿Con qué bloque se relaciona?',
        cajas: [
          ['oc', 'Bloque occidental'],
          ['or', 'Bloque oriental'],
          ['no', 'No alineados'],
        ],
        cosas: [
          ['La OTAN', 'oc', 'Se creó en 1949.'],
          ['El Pacto de Varsovia', 'or', 'Es de 1955.'],
          ['El Plan Marshall', 'oc', 'Ayuda de Estados Unidos para reconstruir Europa.'],
          ['El COMECON', 'or', 'Organizaba la economía de los países socialistas.'],
          ['La Yugoslavia de Tito', 'no', 'Era socialista, pero rompió con Stalin en 1948.'],
          ['La Conferencia de Bandung', 'no', 'Reunió en 1955 a países de Asia y África.'],
          ['República Democrática Alemana', 'or', 'La Alemania oriental.'],
          ['La India de Nehru', 'no', 'Fue una de las impulsoras del movimiento.'],
        ],
        mision: [
          'Coloca los ocho.',
          'No todo el mundo quiso elegir bando.',
          'El tercer grupo acabó reuniendo a más de cien países.',
        ],
      },
    ],
  },
  dibujo: lamina('#1e3a5f', d => {
    d.figura(
      [
        [96, 60],
        [150, 54],
        [156, 62],
        [120, 70],
      ],
      '#65a30d',
    );
    d.figura(
      [
        [104, 52],
        [112, 22],
        [116, 20],
        [118, 54],
      ],
      '#e2e8f0',
    );
    d.figura(
      [
        [110, 22],
        [116, 12],
        [118, 22],
      ],
      '#dc2626',
    );
    d.figura(
      [
        [10, 50],
        [70, 50],
        [60, 64],
        [20, 64],
      ],
      '#94a3b8',
    );
    d.caja(30, 38, 18, 12, '#cbd5e1');
    d.segmento(82, 10, 82, 80, '#fde047', 2);
  }),
};
