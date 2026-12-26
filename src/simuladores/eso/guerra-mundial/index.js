import MAPAS from '../../../datos/mapas.json';
import { lamina } from '../../../motor/dibujo.js';
import { TINTA, circ, rect, rotulo, texto } from '../../../motor/trazos.js';

/* A: aliados y lo que controlan. E: Eje y sus aliados. O: ocupado por el Eje. F: el frente lo cruza.
   U: Unión Soviética antes de junio de 1941. N: neutral o todavía fuera de la guerra */
const COLOR = { A: '#7fb3e6', E: '#8a8f98', O: '#d9a08c', F: '#f5d76e', U: '#c9a6dd', N: '#e9f0dc' };
const NOMBRE = {
  A: 'Aliados, o liberado por ellos',
  E: 'Alemania y sus aliados',
  O: 'Ocupado por el Eje',
  F: 'Partido por el frente',
  U: 'Unión Soviética, con pacto con Alemania',
  N: 'Neutral o fuera de la guerra',
};
const FECHAS = [
  [
    'Septiembre de 1939',
    'Alemania invade Polonia el día 1. Francia y el Reino Unido le declaran la guerra.',
    'La Unión Soviética, que ha pactado con Hitler, invade Polonia por el este.',
  ],
  [
    'Julio de 1940',
    'En tres meses han caído Dinamarca, Noruega, los Países Bajos, Bélgica, Luxemburgo y Francia.',
    'El Reino Unido resiste los bombardeos: es la batalla de Inglaterra.',
  ],
  [
    'Diciembre de 1941',
    'Alemania invadió la Unión Soviética en junio y se ha detenido a las puertas de Moscú.',
    'Japón ataca Pearl Harbor y Estados Unidos entra en la guerra.',
  ],
  [
    'Noviembre de 1942',
    'El Eje alcanza su máxima extensión, del Atlántico al Volga.',
    'En Stalingrado y en El Alamein empieza el cambio.',
  ],
  [
    'Septiembre de 1943',
    'Los Aliados desembarcan en el sur de Italia, que se rinde. Alemania ocupa el norte.',
    'Tras la batalla de Kursk, el ejército soviético avanza sin parar.',
  ],
  [
    'Septiembre de 1944',
    'Tres meses después del desembarco de Normandía, casi toda Francia es libre.',
    'Rumanía y Bulgaria han cambiado de bando. Los soviéticos están ante Varsovia.',
  ],
  [
    'Mayo de 1945',
    'Alemania se rinde el 8 de mayo. En Europa ha terminado la guerra.',
    'En el Pacífico sigue hasta agosto, cuando Estados Unidos lanza dos bombas atómicas sobre Japón.',
  ],
];
const PAISES = {
  'Reino Unido': 'AAAAAAA',
  Francia: 'AOOOOAA',
  Polonia: 'AOOOOFA',
  Alemania: 'EEEEEEA',
  Austria: 'EEEEEEA',
  Chequia: 'OOOOOOA',
  Eslovaquia: 'EEEEEEA',
  Hungría: 'NNEEEEA',
  Rumanía: 'NNEEEAA',
  Bulgaria: 'NNEEEAA',
  Italia: 'NEEEFFA',
  España: 'NNNNNNN',
  Portugal: 'NNNNNNN',
  Suiza: 'NNNNNNN',
  Suecia: 'NNNNNNN',
  Irlanda: 'NNNNNNN',
  Andorra: 'NNNNNNN',
  Islandia: 'NAAAAAA',
  Noruega: 'NOOOOOA',
  Dinamarca: 'NOOOOOA',
  'Países Bajos': 'NOOOOFA',
  Bélgica: 'NOOOOAA',
  Luxemburgo: 'NOOOOAA',
  Grecia: 'NNOOOOA',
  Serbia: 'NNOOOOA',
  Montenegro: 'NNOOOOA',
  'Macedonia del Norte': 'NNOOOOA',
  Eslovenia: 'NNOOOOA',
  'Bosnia y Herzegovina': 'NNOOOOA',
  Croacia: 'NNEEEEA',
  Albania: 'OOOOOOA',
  Finlandia: 'NNEEEAA',
  Estonia: 'NUOOOFA',
  Letonia: 'NUOOOFA',
  Lituania: 'NUOOOFA',
  Ucrania: 'UUOOFAA',
  Bielorrusia: 'UUOOOAA',
  Moldavia: 'NUOOOAA',
  Rusia: 'UUFFFAA',
  Malta: 'AAAAAAA',
  Chipre: 'AAAAAAA',
};
const X = x => (x - 105) * 1.05,
  Y = y => (y - 130) * 1.05;
const NEUTRALES = Object.keys(PAISES).filter(p => PAISES[p] === 'NNNNNNN');
const CAMBIAN = ['Italia', 'Rumanía', 'Bulgaria', 'Finlandia'];

export default {
  titulo: 'La Segunda Guerra Mundial',
  curso: '4.º',
  texto: 'Avanza de 1939 a 1945 y mira quién controla cada país de Europa.',
  cursos: {
    4: [
      'La guerra empezó en Europa el 1 de septiembre de 1939, cuando Alemania invadió Polonia. Hasta 1942 el Eje (Alemania, Italia y Japón) avanzó. Desde entonces los Aliados (Reino Unido, Unión Soviética, Estados Unidos y otros) lo hicieron retroceder.',
      'Tres momentos cambiaron el rumbo: Stalingrado en el este, El Alamein en África y el desembarco de Normandía, el 6 de junio de 1944.',
      'Fue una guerra total: murieron más civiles que soldados. En total, más de cincuenta millones de personas.',
    ],
    mas4: [
      [
        'El Holocausto',
        'El régimen nazi asesinó a unos seis millones de judíos, y también a gitanos, personas con discapacidad, prisioneros soviéticos y opositores. No fue una consecuencia de la guerra, sino un plan.',
      ],
      [
        'Por qué empezó',
        'La crisis de 1929, el deseo alemán de revisar el tratado de Versalles, el expansionismo nazi y la política de ceder ante Hitler, como en Múnich en 1938.',
      ],
      [
        'España',
        'Se declaró neutral, luego no beligerante y de nuevo neutral. Franco envió la División Azul a luchar junto a Alemania. Miles de republicanos españoles lucharon con los Aliados.',
      ],
      ['Después', 'En 1945 se fundó la ONU, y el mundo quedó dividido en dos bloques.'],
    ],
  },
  dibujo: lamina('#cbd5e1', d => {
    d.caja(0, 64, 160, 26, '#78716c');
    d.caja(34, 52, 84, 16, '#3f6212', { r: 7 });
    d.caja(56, 36, 38, 18, '#4d7c0f', { r: 4 });
    d.segmento(92, 43, 138, 38, '#3f6212', 5);
    for (let i = 0; i < 5; i++) d.circulo(44 + i * 16, 66, 7, '#1e293b', { trazo: '#a8a29e', g: 2 });
  }),
  lab: {
    pestana: 'El mapa',
    alto: 560,
    inicio: { f: 0, p: 'Polonia' },
    mandos: [['f', 'Fecha', 0, 6, 1, v => FECHAS[v][0]]],
    calcula: ({ f, p }) => ({ fecha: FECHAS[f][0], pasa: FECHAS[f].slice(1), es: PAISES[p][f] }),
    pulsa(E, x, y) {
      const cerca = MAPAS.paises
        .map(q => [Math.hypot(X(q.x) - x, Y(q.y) - y), q.nombre])
        .sort((a, b) => a[0] - b[0])[0];
      if (cerca[0] < 70) E.p = cerca[1];
    },
    etiqueta: s => `Mapa de Europa en ${s.fecha.toLowerCase()}. ${s.p}: ${NOMBRE[s.es].toLowerCase()}`,
    dibuja(s) {
      const elegido = MAPAS.paises.find(q => q.nombre === s.p);
      return (
        rect(0, 0, 960, 560, '#cfe6f7') +
        `<g transform="scale(1.05) translate(-105 -130)"><path d="${MAPAS.resto}" fill="#e2e8f0"/>` +
        MAPAS.paises
          .map(
            q =>
              `<path d="${q.d}" fill="${COLOR[PAISES[q.nombre][s.f]]}" stroke="${q.nombre === s.p ? TINTA : '#fff'}" stroke-width="${q.nombre === s.p ? 3 : 1}"/>`,
          )
          .join('') +
        '</g>' +
        circ(X(elegido.x), Y(elegido.y), 6, TINTA, { trazo: '#fff', g: 2 }) +
        rotulo(s.p, X(elegido.x), Y(elegido.y) - 14, 22) +
        rect(650, 478, 296, 66, TINTA, { r: 8 }) +
        texto(s.fecha, 798, 520, 26, '#fff')
      );
    },
    nota: 'Toca un país para ver su historia. Los países están dibujados con sus fronteras de hoy, y cada uno lleva un solo color aunque solo cambiara una parte.',
    dice: s => s.pasa[0],
    panel: s => ({
      lema: s.fecha,
      texto: s.pasa,
      datos: [
        [s.p, NOMBRE[s.es]],
        ...Object.entries({
          Azul: 'Aliados',
          Gris: 'Eje',
          Rojizo: 'Ocupado por el Eje',
          Amarillo: 'Partido por el frente',
          Morado: 'URSS, hasta 1941',
          Verde: 'Neutral',
        }),
      ],
    }),
    misiones: [
      [
        'Busca la primera fecha en que Francia está ocupada.',
        'Fíjate en el oeste de Europa.',
        'En junio de 1940 las tropas alemanas entraron en París.',
        s => s.f === 1,
      ],
      [
        'Lleva el mapa al momento en que el Eje llega más lejos.',
        'Es justo antes de Stalingrado.',
        'Desde el invierno de 1942 el Eje solo retrocedió.',
        s => s.f === 3,
      ],
      [
        'Encuentra cuándo Italia queda partida en dos.',
        'Los Aliados desembarcaron por el sur.',
        'Desde septiembre de 1943 hubo italianos luchando en los dos bandos.',
        s => s.f === 4,
      ],
      [
        'Toca un país que fue neutral toda la guerra y ve a 1942.',
        'Hay varios: compruébalo moviendo la fecha.',
        'Neutral no quiere decir ajeno: casi todos comerciaron con un bando o con los dos.',
        s => s.f === 3 && NEUTRALES.includes(s.p),
      ],
      [
        'Toca un país que cambió de bando, en la fecha en que ya ha cambiado.',
        'Mira el sureste de Europa en septiembre de 1944.',
        'Cuando la derrota parecía segura, varios aliados de Alemania la abandonaron.',
        s => s.f === 5 && CAMBIAN.includes(s.p),
      ],
    ],
  },
};
