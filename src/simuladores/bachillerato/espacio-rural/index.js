import { lamina } from '../../../motor/dibujo.js';

const M = [
  ['pob', 'Población', 40],
  ['eco', 'Economía', 45],
  ['amb', 'Medio ambiente', 55],
];
const OK = m => m.pob >= 50 && m.eco >= 50 && m.amb >= 45;

export default {
  titulo: 'El espacio rural',
  curso: '2.º',
  texto: 'Reconoce paisajes agrarios de España y decide el futuro de un pueblo que se vacía.',
  cursos: {
    2: [
      'Un paisaje agrario es la suma de un medio físico y de una forma de organizarlo: parcelas, poblamiento y sistema de cultivo. Para comentarlo, describe los tres elementos y explica cómo se relacionan.',
      'El campo español se transformó desde los años sesenta: mecanización, regadío y éxodo rural. Desde 1986 depende en gran medida de la Política Agraria Común de la Unión Europea.',
      'La agricultura, la ganadería y la pesca aportan alrededor del 2,5 % del PIB y cerca del 3,5 % del empleo. Pero ocupan casi la mitad del territorio y sostienen una industria alimentaria mucho mayor.',
      'Lo rural ya no es solo lo agrario: hay turismo, segundas residencias, industria, energía y también despoblación.',
    ],
    mas2: [
      [
        'El regadío',
        'Es algo más de la quinta parte de la superficie cultivada, pero da alrededor de dos tercios de la producción vegetal. También es quien más agua consume.',
      ],
      [
        'La PAC',
        'Nació para producir más. Tuvo tanto éxito que generó excedentes, y desde los años noventa separa las ayudas de lo que se produce y pide a cambio cuidar el medio.',
      ],
      [
        'Vocabulario',
        'Openfield es campo abierto. Bocage es campo cerrado con setos o muros. Minifundio y latifundio hablan del tamaño de la explotación. Barbecho es dejar descansar la tierra.',
      ],
      [
        'Los datos',
        'Son aproximados y de 2024, según el Ministerio de Agricultura. Cambian según se mida el empleo o el valor añadido.',
      ],
    ],
  },
  dibujo: lamina('#bae6fd', d => {
    d.caja(0, 34, 160, 56, '#a3e635');
    d.figura(
      [
        [0, 90],
        [0, 52],
        [70, 36],
        [96, 90],
      ],
      '#facc15',
    );
    d.figura(
      [
        [96, 90],
        [70, 36],
        [116, 36],
        [160, 72],
        [160, 90],
      ],
      '#84cc16',
    );
    for (let i = 0; i < 5; i++) d.segmento(76 + i * 9, 38, 104 + i * 15, 90, '#4d7c0f', 2);
    d.caja(120, 20, 24, 18, '#fff7ed');
    d.figura(
      [
        [116, 21],
        [132, 8],
        [148, 21],
      ],
      '#b91c1c',
    );
    d.caja(18, 14, 7, 28, '#e2e8f0');
    d.segmento(21, 16, 8, 8, '#64748b', 2);
    d.segmento(21, 16, 34, 8, '#64748b', 2);
    d.segmento(21, 16, 21, 30, '#64748b', 2);
  }),
  taller: {
    pestana: 'Claves',
    retos: [
      {
        nombre: 'Cuatro paisajes',
        tipo: 'clasifica',
        pide: '¿De qué paisaje agrario es cada rasgo?',
        cajas: [
          ['o', 'Oceánico'],
          ['i', 'Interior mediterráneo'],
          ['c', 'Costa mediterránea'],
          ['k', 'Canarias'],
        ],
        ayuda: [
          ['Oceánico', 'húmedo y verde'],
          ['Interior', 'secano extensivo'],
          ['Costa', 'regadío intensivo'],
          ['Canarias', 'relieve volcánico'],
        ],
        cosas: [
          ['Parcelas pequeñas cerradas con setos o muros', 'o', 'es el bocage.'],
          ['Prados y ganado vacuno de leche', 'o', 'la lluvia mantiene la hierba todo el año.'],
          ['Aldeas y caseríos dispersos', 'o', 'hay agua en todas partes y no hace falta agruparse.'],
          ['Campos abiertos de cereal con barbecho', 'i', 'el secano deja descansar la tierra.'],
          ['Dehesa con encinas y cerdo ibérico', 'i', 'es típica del suroeste.'],
          ['Pueblos concentrados y separados entre sí', 'i', 'se agrupan junto al agua o por defensa.'],
          ['Invernaderos de hortalizas bajo plástico', 'c', 'en Almería, sobre todo.'],
          ['Huerta de cítricos regada con acequias', 'c', 'en la Comunidad Valenciana y Murcia.'],
          ['Plataneras en terrazas cerca del mar', 'k', 'es regadío para exportar.'],
          ['Vides plantadas en hoyos de ceniza volcánica', 'k', 'en La Geria, Lanzarote: la ceniza guarda la humedad.'],
        ],
        mision: [
          'Reparte diez rasgos entre cuatro paisajes.',
          'Pregúntate de dónde sale el agua.',
          'Agua y relieve explican buena parte del mapa agrario.',
        ],
      },
      {
        nombre: 'La despoblación',
        tipo: 'decide',
        pide: 'Eres alcaldesa de un pueblo de 400 habitantes del interior. Decide.',
        medidores: M,
        meta: OK,
        texto: 'Los números son inventados. Sirven para ver que cada decisión tiene ventajas y costes.',
        fin: m =>
          OK(m)
            ? 'La escuela sigue abierta y hay futuro sin agotar el territorio.'
            : m.pob < 50
              ? 'Cierra la escuela, y las últimas familias jóvenes se van.'
              : m.eco < 50
                ? 'Hay ganas, pero no hay ingresos con los que quedarse.'
                : 'El acuífero está agotado y el paisaje, irreconocible.',
        pasos: [
          {
            texto: 'Una empresa ofrece una macrogranja de porcino con doce empleos.',
            ops: [
              [
                'La acepto tal cual',
                { eco: 20, amb: -30, pob: -5 },
                'Entra dinero. También olores y purines, y dos casas rurales cierran.',
              ],
              [
                'Pido un tamaño menor y plantas de tratamiento',
                { eco: 10, amb: -10 },
                'La mitad de empleos, y un impacto que se puede controlar.',
              ],
              ['La rechazo', { amb: 5, eco: -5 }, 'El entorno se conserva. Sigue faltando trabajo.'],
            ],
          },
          {
            texto: 'Hay fondos europeos para una sola cosa.',
            ops: [
              [
                'Fibra óptica y espacio para teletrabajar',
                { pob: 10, eco: 10 },
                'Llegan tres familias que trabajan a distancia.',
              ],
              ['Un museo del trigo', { eco: 5 }, 'Es bonito, pero abre los fines de semana.'],
              ['Ampliar el regadío con pozos', { eco: 20, amb: -25 }, 'La cosecha sube y el nivel del acuífero baja.'],
            ],
          },
          {
            texto: 'Los jóvenes no encuentran casa, y hay cuarenta vacías.',
            ops: [
              [
                'Rehabilito diez para alquiler',
                { pob: 15, eco: -5 },
                'Se llenan en un año, y la escuela gana un aula.',
              ],
              [
                'Vendo suelo para chalés',
                { eco: 10, amb: -10, pob: 0 },
                'Son segundas residencias: once meses al año, vacías.',
              ],
            ],
          },
          {
            texto: 'Los agricultores se jubilan sin relevo.',
            ops: [
              [
                'Banco de tierras y cooperativa con marca propia',
                { eco: 10, pob: 5, amb: 5 },
                'Cuesta arrancar, pero el precio lo ponen ellos.',
              ],
              [
                'Que una gran empresa arriende todo',
                { eco: 15, pob: -10, amb: -5 },
                'Es eficiente: dos tractoristas para todo el término.',
              ],
            ],
          },
        ],
        mision: [
          'Acaba con Población y Economía en 50 y Medio ambiente en 45.',
          'Una sola medida no basta: busca las que ayudan a dos cosas a la vez.',
          'Vivienda, servicios y empleo se sostienen entre sí. Si falla uno, fallan todos.',
        ],
      },
      {
        nombre: 'Del éxodo a la PAC',
        tipo: 'ordena',
        pide: 'Ordena la transformación del campo español.',
        cosas: [
          ['Desamortizaciones', 'Siglo XIX: 1836 y 1855. La tierra cambia de dueños, pero sigue concentrada.'],
          ['Ley de Reforma Agraria', '1932, en la Segunda República.'],
          ['Colonización y nuevos regadíos', 'Desde 1939. Se crean cientos de pueblos.'],
          ['Éxodo rural masivo', 'Entre los años cincuenta y mediados de los setenta.'],
          ['Entrada en la Comunidad Europea', '1986. Se empieza a aplicar la PAC.'],
          ['Ayudas separadas de la producción', 'Reforma de la PAC de 2003.'],
        ],
        mision: [
          'Ordena seis momentos de dos siglos.',
          'La mecanización y el éxodo van juntos.',
          'El problema del siglo XIX era quién tenía la tierra. El de hoy, quién la trabajará.',
        ],
      },
      {
        nombre: 'Relaciona causas',
        tipo: 'responde',
        preguntas: [
          {
            p: '¿Por qué el regadío pesa tanto si ocupa poco más de una quinta parte de los cultivos?',
            ops: [
              'Porque produce mucho más por hectárea',
              'Porque recibe más lluvia',
              'Porque se hace sobre todo en la montaña',
            ],
            explica: 'Da alrededor de dos tercios de la producción vegetal.',
          },
          {
            p: '¿Qué crítica se le hacía a la primera PAC?',
            ops: [
              'Generaba excedentes que había que almacenar',
              'Pagaba solo por cuidar el paisaje',
              'Prohibía exportar',
            ],
            explica: 'Garantizaba precios sin límite de cantidad.',
          },
          {
            p: '¿Por qué hay poblamiento disperso en el norte?',
            ops: [
              'Porque el agua abunda y cada casa puede tener sus prados cerca',
              'Porque las parcelas son enormes',
              'Porque no hay carreteras',
            ],
            explica: 'En el interior seco, en cambio, la gente se agrupa en torno al agua.',
          },
          {
            p: '¿Qué efecto demográfico deja el éxodo rural en el pueblo?',
            ops: ['Envejecimiento y menos nacimientos', 'Más jóvenes', 'Una pirámide con base ancha'],
            explica: 'Se van los adultos jóvenes, y con ellos los hijos que habrían tenido.',
          },
        ],
        mision: [
          'Explica cuatro relaciones de causa y efecto.',
          'Busca el mecanismo, no solo el dato.',
          'En un comentario, cada «porque» suma.',
        ],
      },
    ],
  },
};
