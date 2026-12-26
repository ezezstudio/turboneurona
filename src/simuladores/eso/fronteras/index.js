import { lamina } from '../../../motor/dibujo.js';
import { CIUDADES, NORTE, PARTE, SUR, peninsula } from '../../../motor/peninsula.js';
import { AZUL, ROJO, TINTA, grafica, rect, texto } from '../../../motor/trazos.js';

/* Año, quién gobierna Al-Ándalus, qué ocurre y los reinos cristianos, con su sitio en el mapa */
const FASES = [
  [
    720,
    'Emirato dependiente',
    'Al-Ándalus es una provincia del califato de Damasco. El norte montañoso escapa al control.',
    [['Asturias', -5.4, 43.75]],
  ],
  [
    900,
    'Emirato independiente',
    'Abderramán I rompió con Bagdad en lo político en 756. El valle del Duero queda como tierra de frontera.',
    [
      ['Asturias', -6.2, 43.1],
      ['Pamplona', -1.7, 43.25],
      ['Condados', 1.3, 42.35],
    ],
  ],
  [
    1000,
    'Califato de Córdoba',
    'Abderramán III se proclamó califa en 929. Almanzor saquea León, Barcelona y Santiago, pero no se queda en ellas.',
    [
      ['León', -6.4, 42.1],
      ['Castilla', -3.6, 42.75],
      ['Navarra', -1.7, 43.2],
      ['Condados', 1.3, 42.35],
    ],
  ],
  [
    1086,
    'Reinos de taifas',
    'El califato se deshizo en 1031. Muchas taifas pagan parias, un tributo en oro, a los reyes del norte. Alfonso VI toma Toledo en 1085.',
    [
      ['León', -6.4, 42],
      ['Castilla', -3.6, 41.9],
      ['Aragón', -0.5, 42.7],
      ['Barcelona', 1.5, 42.1],
    ],
  ],
  [
    1120,
    'Imperio almorávide',
    'Las taifas pidieron ayuda a los almorávides del norte de África, que acabaron gobernándolas. Zaragoza cae en 1118.',
    [
      ['León y Castilla', -4.6, 41.5],
      ['Aragón', -0.6, 42.2],
      ['Barcelona', 1.6, 41.95],
    ],
  ],
  [
    1180,
    'Imperio almohade',
    'Una nueva dinastía africana unifica Al-Ándalus, con capital en Sevilla. Portugal es reino desde 1143.',
    [
      ['Portugal', -8, 40.4],
      ['León', -5.9, 41.6],
      ['Castilla', -3.4, 41.2],
      ['Aragón', 0, 41.2],
    ],
  ],
  [
    1250,
    'Reino nazarí de Granada',
    'La derrota de las Navas de Tolosa (1212) abre el valle del Guadalquivir. Granada resiste pagando parias a Castilla.',
    [
      ['Portugal', -8, 39.9],
      ['Castilla y León', -4.3, 40.9],
      ['Navarra', -1.7, 42.6],
      ['Aragón', -0.2, 41.1],
    ],
  ],
  [
    1492,
    'Fin de Al-Ándalus',
    'Boabdil entrega Granada a los Reyes Católicos el 2 de enero.',
    [
      ['Portugal', -8, 39.9],
      ['Castilla', -4.3, 40.9],
      ['Navarra', -1.7, 42.6],
      ['Aragón', -0.2, 41.1],
    ],
  ],
];

export default {
  titulo: 'Ocho siglos de fronteras',
  curso: '2.º',
  texto: 'Sigue la frontera entre Al-Ándalus y los reinos cristianos, y mide cuándo se mueve.',
  cursos: {
    2: [
      'Entre 711 y 1492 la frontera avanzó a saltos. Cada salto coincide con una crisis de Al-Ándalus: al caer el califato, al caer los almorávides y tras la derrota de los almohades en 1212.',
      'Las etapas políticas de Al-Ándalus son seis: emirato dependiente, emirato independiente, califato, taifas (con los almorávides y los almohades entre unas y otras) y reino nazarí de Granada.',
      'Ganar una ciudad era solo el principio: había que llenar la tierra de gente. Según la zona se usaron la presura, los concejos con fueros, las órdenes militares o los grandes repartos a los nobles.',
    ],
    mas2: [
      [
        'Mudéjares y moriscos',
        'Los mudéjares eran musulmanes que vivían en reinos cristianos. Cuando se les obligó a bautizarse, se les llamó moriscos. Fueron expulsados entre 1609 y 1614.',
      ],
      [
        '¿Reconquista?',
        'La palabra se hizo popular mucho después. Hoy se debate, porque da la idea de un plan de ocho siglos que nunca existió como tal.',
      ],
      [
        'Sobre el mapa',
        'Las fronteras medievales no eran líneas, sino zonas anchas con castillos y tierras de nadie. Los porcentajes se han calculado con un dibujo aproximado.',
      ],
    ],
  },
  dibujo: lamina('#dbeafe', d => {
    d.figura(
      [
        [34, 10],
        [110, 12],
        [134, 24],
        [116, 46],
        [108, 66],
        [84, 80],
        [58, 80],
        [36, 74],
        [32, 40],
      ],
      SUR,
    );
    d.figura(
      [
        [34, 10],
        [110, 12],
        [134, 24],
        [122, 38],
        [96, 36],
        [70, 50],
        [33, 46],
      ],
      NORTE,
    );
    d.linea(
      [
        [33, 46],
        [70, 50],
        [96, 36],
        [122, 38],
      ],
      ROJO,
      4,
    );
  }),
  lab: {
    pestana: 'El mapa',
    inicio: { f: 0, q: 'm' },
    titular: {
      id: 'q',
      nombre: 'Qué ver',
      opciones: [
        ['m', 'Mapa'],
        ['g', 'Gráfica'],
      ],
    },
    mandos: [['f', 'Año', 0, FASES.length - 1, 1, v => `${FASES[v][0]}`]],
    calcula({ f }) {
      const [ano, manda, pasa, reinos] = FASES[f];
      const parte = PARTE[ano],
        antes = f ? PARTE[FASES[f - 1][0]] : null;
      return {
        ano,
        manda,
        pasa,
        reinos,
        parte,
        antes,
        baja: f ? antes - parte : 0,
        hasta: CIUDADES.filter(c => c[3] <= ano && (!f || c[3] > FASES[f - 1][0])).map(c => `${c[0]} (${c[3]})`),
      };
    },
    etiqueta: s => `La península ibérica hacia ${s.ano}. Al-Ándalus ocupa cerca del ${s.parte} %`,
    dibuja: s =>
      s.q === 'm'
        ? peninsula(s.ano, s.reinos) +
          rect(700, 396, 240, 74, '#fff', { r: 6, op: 0.95 }) +
          rect(714, 408, 22, 20, SUR) +
          texto('Al-Ándalus', 746, 425, 19, TINTA, 'start') +
          rect(714, 438, 22, 20, NORTE) +
          texto('Reinos cristianos', 746, 455, 19, TINTA, 'start')
        : rect(0, 0, 960, 480, '#f8fafc') +
          grafica({
            y: 50,
            h: 350,
            ejeX: [700, 1500, 100, 'Año'],
            ejeY: [0, 100, 20, 'Parte de la península en Al-Ándalus (%)'],
            curvas: [{ pts: FASES.map(p => [p[0], PARTE[p[0]]]), color: '#166534' }],
            puntos: [...FASES.map(p => [p[0], PARTE[p[0]], AZUL]), [s.ano, s.parte, ROJO, `${s.ano}`]],
          }),
    nota: 'Las fronteras y los porcentajes son aproximados. El rótulo de cada reino está en el centro de sus tierras.',
    dice: s => s.pasa,
    panel: s => ({
      lema: s.manda,
      cifra: ['Al-Ándalus ocupa cerca del', `${s.parte} %`],
      datos: [
        ['Hacia el año', s.ano],
        ['Desde el mapa anterior', s.f ? (s.baja ? `pierde ${s.baja} puntos` : 'sin cambios') : 'es el primero'],
        ['Ciudades que pasan al norte', s.hasta.join(', ') || 'ninguna del mapa'],
      ],
    }),
    misiones: [
      [
        'Lleva el mapa a la época en que las taifas pagan parias.',
        'Es justo después de que se rompa el califato.',
        'Divididas y ricas: preferían pagar a luchar.',
        s => s.f === 3,
      ],
      [
        'Busca el califato de Córdoba. ¿Ocupa más que el emirato?',
        'Es posterior al año 929.',
        'Era más poderoso, pero no más extenso: la frontera casi no se había movido.',
        s => s.f === 2,
      ],
      [
        'En la gráfica, sitúate al final del tramo en que Al-Ándalus pierde más terreno.',
        'Es el tramo que más baja. El panel dice cuántos puntos.',
        'Tras las Navas de Tolosa cayó casi todo el sur en unos cuarenta años.',
        s => s.q === 'g' && s.f === 6,
      ],
      [
        'Encuentra el primer mapa en que Portugal es un reino.',
        'Se separó de León en el siglo XII.',
        'Alfonso Enríquez fue reconocido como rey en 1143.',
        s => s.f === 5,
      ],
      [
        '¿Cuánto duró el reino de Granada? Ve al mapa en que desaparece.',
        'Nació hacia 1238.',
        'Unos 250 años, casi un tercio de la historia de Al-Ándalus.',
        s => s.f === 7,
      ],
    ],
  },
};
