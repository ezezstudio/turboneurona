import { lamina } from '../../../motor/dibujo.js';
import { NORTE, SUR, peninsula } from '../../../motor/peninsula.js';
import { TINTA, rect, texto } from '../../../motor/trazos.js';

/* Siglo, año del mapa, qué pasa y cómo se vivía */
const SIGLOS = {
  8: [
    'VIII',
    720,
    'Los musulmanes cruzan el estrecho en 711 y en pocos años dominan casi todo.',
    'Llaman Al-Ándalus a su territorio. En las montañas del norte nace un pequeño reino cristiano, el de Asturias.',
  ],
  9: [
    'IX',
    900,
    'Los reinos cristianos bajan poco a poco hasta el río Duero.',
    'Al-Ándalus se gobierna desde Córdoba. Crece la mezquita y se riegan los campos con acequias.',
  ],
  10: [
    'X',
    1000,
    'Córdoba es la capital de un califato y una de las ciudades más grandes de Europa.',
    'Tiene mercados, baños públicos y una biblioteca enorme.',
  ],
  11: [
    'XI',
    1086,
    'Al-Ándalus se rompe en reinos pequeños, las taifas. Toledo pasa a los cristianos en 1085.',
    'El norte se llena de castillos y de iglesias románicas en el Camino de Santiago.',
  ],
  12: [
    'XII',
    1180,
    'Zaragoza y Lisboa ya son de reinos cristianos.',
    'En Toledo se traducen al latín libros de medicina y de astronomía escritos en árabe.',
  ],
  13: [
    'XIII',
    1250,
    'Córdoba, Valencia y Sevilla cambian de manos en solo doce años.',
    'De Al-Ándalus queda el reino de Granada. Se levantan las primeras catedrales góticas.',
  ],
  14: [
    'XIV',
    1250,
    'La frontera casi no se mueve en todo el siglo.',
    'Los reyes de Granada construyen los palacios de la Alhambra, con fuentes y patios.',
  ],
  15: [
    'XV',
    1492,
    'En 1492 los Reyes Católicos entran en Granada. Al-Ándalus termina.',
    'Ese mismo año obligan a los judíos a hacerse cristianos o a marcharse.',
  ],
};
const quien = (ano, pasa) => (ano >= pasa ? 'Reinos cristianos' : 'Al-Ándalus');

export default {
  titulo: 'Al-Ándalus y los reinos cristianos',
  curso: '5.º y 6.º',
  texto: 'Avanza siglo a siglo y mira cómo cambia el mapa de la península ibérica.',
  cursos: {
    5: [
      'En el año 711 llegó desde el norte de África un ejército musulmán y venció al rey de los visigodos. Desde entonces, buena parte de la península ibérica se llamó Al-Ándalus.',
      'En el norte quedaron reinos cristianos. Durante casi ochocientos años hubo guerras entre unos y otros, pero también paces, comercio y vecinos que hablaban las dos lenguas.',
    ],
    6: [
      'La frontera no avanzó siempre igual. Se movió mucho cuando Al-Ándalus estaba dividido en taifas, y casi nada entre 1250 y 1480.',
      'En las ciudades vivían musulmanes, cristianos y judíos. No tenían los mismos derechos: mandaba siempre la religión de quien gobernaba.',
      'De Al-Ándalus quedan palabras (aceite, almohada, azúcar), cultivos (el arroz, la naranja, la berenjena), acequias y edificios.',
    ],
    mas5: [
      [
        'Siglos',
        'El siglo X va del año 901 al 1000. Para pasar de año a siglo, quita las dos últimas cifras y suma uno: 1236 es del siglo XIII.',
      ],
    ],
    mas6: [
      [
        'Reconquista',
        'Es el nombre que se dio siglos después al avance de los reinos cristianos. No fue una sola guerra: hubo reyes cristianos aliados con musulmanes contra otros cristianos.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.caja(0, 0, 160, 90, '#fde68a');
    for (let i = 0; i < 3; i++) {
      const x = 32 + i * 48;
      d.traza(`M${x - 20} 90V46a20 20 0 1 1 40 0V90h-7V46a13 13 0 1 0 -26 0V90Z`, i % 2 ? '#b91c1c' : '#15803d');
      d.traza(`M${x - 13} 90V46a13 13 0 1 1 26 0V90Z`, '#fffbeb');
    }
  }),
  lab: {
    pestana: 'El siglo',
    inicio: { s: 8, vistos: [8] },
    mandos: [['s', 'Siglo', 8, 15, 1, v => SIGLOS[v][0]]],
    calcula: ({ s }) => ({ siglo: SIGLOS[s][0], ano: SIGLOS[s][1], pasa: SIGLOS[s][2], vida: SIGLOS[s][3] }),
    etiqueta: s => `Mapa de la península ibérica en el siglo ${s.siglo}. ${s.pasa}`,
    dibuja: s =>
      peninsula(s.ano) +
      rect(690, 396, 250, 74, '#fff', { r: 6, op: 0.95 }) +
      rect(704, 408, 22, 20, SUR) +
      texto('Al-Ándalus', 736, 425, 19, TINTA, 'start') +
      rect(704, 438, 22, 20, NORTE) +
      texto('Reinos cristianos', 736, 455, 19, TINTA, 'start'),
    nota: 'Mueve el siglo. El mapa enseña cómo estaba cerca del final de cada uno, y las fronteras son aproximadas.',
    dice: s => s.pasa,
    panel: s => ({
      lema: `Siglo ${s.siglo}`,
      texto: [s.pasa, s.vida],
      datos: [
        ['Toledo', quien(s.ano, 1085)],
        ['Córdoba', quien(s.ano, 1236)],
        ['Granada', quien(s.ano, 1492)],
      ],
    }),
    misiones: [
      [
        'Busca el siglo en que Córdoba es la capital de un califato.',
        'Es una de las ciudades más grandes de Europa.',
        'Siglo X: el mejor momento de Al-Ándalus.',
        s => s.s === 10,
      ],
      [
        '¿En qué siglo pasa Toledo a los reinos cristianos?',
        'Mira la fila de Toledo y busca el primer siglo en que cambia.',
        'Fue en 1085, siglo XI.',
        s => s.s === 11,
      ],
      [
        'Busca el siglo en que cambian de manos Córdoba, Valencia y Sevilla.',
        'Es el siglo en que más se mueve la frontera.',
        'Siglo XIII. Solo quedó el reino de Granada.',
        s => s.s === 13,
      ],
      [
        '¿Cuándo se construyen los palacios de la Alhambra?',
        'La frontera está quieta.',
        'Siglo XIV, con reyes musulmanes en Granada.',
        s => s.s === 14,
      ],
      [
        'Llega al final de Al-Ándalus.',
        'Todo el mapa queda del mismo color.',
        '1492: ese mismo año, Colón llegó a América.',
        s => s.s === 15,
      ],
    ],
  },
};
