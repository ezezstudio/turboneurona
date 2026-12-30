import { lamina } from '../../../motor/dibujo.js';
import { TIERRAS, mapaX, mapaY } from '../../../motor/mundo.js';
import { AZUL, ROJO, TINTA, camino, circ, flecha, linea, rect, rotulo, serie } from '../../../motor/trazos.js';

/* Trozo del mapa: de 92º oeste a 4º este, y de 55º a 7º norte */
const K = 10,
  OESTE = -92,
  NORTE = 55;
const X = lon => (lon - OESTE) * K,
  Y = lat => (NORTE - lat) * K;
const PALOS = [-8, 36.5],
  CANARIAS = [-17, 28],
  VIVERES = 12;
/* Hasta dónde se puede navegar a cada altura del mapa sin tocar tierra: [latitud mínima, oeste, este] */
const COSTAS = [
  [41, -61, -10],
  [35.5, -74, -8],
  [31, -78, -10.5],
  [25, -74.5, -15],
  [18, -63, -18],
  [0, -60, -18],
];
const costa = lat => COSTAS.find(c => lat >= c[0]);
/* Los vientos: al sur empujan hacia el oeste; al norte, hacia el este; en medio hay poco */
const viento = lat => (lat < 32 ? -1 : lat > 38 ? 1 : 0);
const cerca = (E, [lon, lat], d) => Math.hypot(E.lon - lon, E.lat - lat) < d;

function navega(E, dx, dy) {
  if (E.viveres <= 0) return;
  const v = viento(E.lat),
    avance = dx ? (v === dx ? 12 : v ? 2 : 6) : 7;
  const lat = Math.max(11, Math.min(50, E.lat + dy * avance)),
    [, o, e] = costa(lat),
    lon = Math.max(o, Math.min(e, E.lon + dx * avance));
  /* Al cambiar de altura, la costa puede cerrar el paso */
  if (!dx && Math.abs(lon - E.lon) > 8) {
    E.sopla = 'tierra';
    E.donde = '';
    return;
  }
  E.sopla = !dx ? 'lado' : v === dx ? 'favor' : v ? 'contra' : 'calma';
  if (E.sopla === 'contra') E.contra++;
  Object.assign(E, { lon, lat, semanas: E.semanas + 1, viveres: E.viveres - 1, ruta: [...E.ruta, [lon, lat]] });
  E.donde = '';
  if (dx < 0 && lon === o && o < -55) {
    if (!E.america) E.ida = E.semanas;
    Object.assign(E, { america: true, viveres: VIVERES, donde: 'america' });
  } else if (cerca(E, CANARIAS, 5)) Object.assign(E, { canarias: true, viveres: VIVERES, donde: 'canarias' });
  else if (cerca(E, PALOS, 4.5)) {
    if (E.america) E.vuelta = true;
    Object.assign(E, { viveres: VIVERES, donde: 'palos' });
  }
}
const boton = (nombre, icono, dx, dy, principal) => ({
  boton: nombre,
  icono: `pi pi-arrow-${icono}`,
  principal,
  hace: E => navega(E, dx, dy),
  no: s => s.viveres <= 0,
});
const DICE = {
  favor: 'Viento a favor: avanzas mucho.',
  contra: 'Viento en contra: casi no avanzas.',
  calma: 'Hay poco viento: avanzas despacio.',
  tierra: 'Por ahí hay tierra. Aléjate de la costa antes de cambiar de altura.',
  lado: 'El viento sopla de lado y puedes cambiar de altura.',
};

export default {
  titulo: 'El viaje de 1492',
  curso: '5.º y 6.º',
  texto: 'Busca el viento que cruza el Atlántico, y otro que te traiga de vuelta.',
  simulador: true,
  cursos: {
    5: [
      'Cristóbal Colón quería llegar a Asia navegando hacia el oeste. Salió de Palos el 3 de agosto de 1492 con tres barcos, paró en las islas Canarias y el 12 de octubre llegó a una isla de América.',
      'Allí ya vivía mucha gente: esa isla se llamaba Guanahaní y sus habitantes eran los taínos. Colón creyó que estaba en Asia.',
    ],
    6: [
      'Los barcos de vela dependen del viento. A la altura de Canarias soplan los alisios, que empujan hacia el oeste. Más al norte el viento sopla casi siempre hacia el este. Por eso la vuelta se hizo por otro camino, pasando por las Azores.',
      'El encuentro cambió el mundo. Cruzaron el océano el maíz, la patata, el trigo y los caballos, pero también enfermedades que mataron a millones de indígenas. Después llegaron la conquista y la esclavitud.',
    ],
    mas5: [
      [
        'Los barcos',
        'Eran la Pinta, la Niña y la Santa María. Iban unos noventa hombres. La Santa María encalló en Navidad y no volvió.',
      ],
    ],
    mas6: [
      [
        'Un error con suerte',
        'Colón pensaba que la Tierra era más pequeña. Sin América en medio, habría necesitado muchos más víveres para llegar a Asia.',
      ],
      [
        '¿Descubrir?',
        'Para los europeos fue un descubrimiento. Para quienes vivían allí, la llegada de unos extraños. Los dos puntos de vista cuentan la misma historia.',
      ],
    ],
  },
  dibujo: lamina('#bae6fd', d => {
    d.caja(0, 66, 160, 24, '#0284c7');
    d.traza('M42 60H118Q112 76 98 76H60Q46 76 42 60Z', '#92400e');
    for (const [x, y, w, h] of [
      [58, 26, 20, 26],
      [84, 14, 28, 38],
    ]) {
      d.segmento(x + w / 2, y - 6, x + w / 2, 62, '#78350f', 2.5);
      d.caja(x, y, w, h, '#fff', { r: 3 });
      d.caja(x + w / 2 - 2, y + 5, 4, h - 10, '#dc2626');
      d.caja(x + 5, y + h / 2 - 2, w - 10, 4, '#dc2626');
    }
  }),
  lab: {
    pestana: 'El viaje',
    inicio: {
      lon: PALOS[0],
      lat: PALOS[1],
      semanas: 0,
      viveres: VIVERES,
      ruta: [PALOS],
      contra: 0,
      canarias: false,
      america: false,
      vuelta: false,
      ida: 0,
      sopla: '',
      donde: 'palos',
    },
    mandos: [
      boton('Oeste', 'left', -1, 0, true),
      boton('Este', 'right', 1, 0),
      boton('Norte', 'up', 0, 1),
      boton('Sur', 'down', 0, -1),
    ],
    calcula: E => ({ v: viento(E.lat) }),
    etiqueta: s => `Mapa del océano Atlántico. Llevas ${s.semanas} semanas de viaje`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#dbeafe') +
      rect(0, 0, 960, Y(38), '#c7e3fb') +
      rect(0, Y(32), 960, 480 - Y(32), '#cdebf5') +
      serie(4, i => flecha(330 + i * 120, 90, 400 + i * 120, 90, '#7dd3fc', 9)) +
      serie(5, i => flecha(380 + i * 85, 330, 310 + i * 85, 330, '#7dd3fc', 9)) +
      `<path d="${TIERRAS}" fill="#e7dfc9" stroke="#94a3b8" stroke-width="${1 / K}" transform="scale(${K}) translate(${-mapaX(OESTE)} ${-mapaY(NORTE)})"/>` +
      circ(X(CANARIAS[0]), Y(CANARIAS[1]), 7, '#b45309') +
      rotulo('Canarias', X(CANARIAS[0]) - 14, Y(CANARIAS[1]) + 32, 19, TINTA) +
      circ(X(-6.9), Y(37.2), 7, '#b45309') +
      rotulo('Palos', X(-6.9) + 12, Y(37.2) - 10, 19, TINTA, 'start') +
      circ(X(-74.5), Y(24), 7, '#b45309') +
      rotulo('Guanahaní', X(-74.5) + 14, Y(24) - 12, 19, TINTA, 'start') +
      rotulo('Viento hacia el este', 545, 62, 19, AZUL) +
      rotulo('Vientos alisios, hacia el oeste', 545, 372, 19, AZUL) +
      linea(
        s.ruta.map(([a, b]) => [X(a), Y(b)]),
        ROJO,
        4,
        { guion: '4 9' },
      ) +
      `<g transform="translate(${X(s.lon)} ${Y(s.lat)})">` +
      camino('M-24 4H24Q20 20 10 20H-10Q-20 20 -24 4Z', '#92400e', { trazo: '#fff', g: 2 }) +
      camino('M-2 2V-32Q24 -18 -2 2Z', '#fff', { trazo: ROJO }) +
      '</g>',
    nota: 'Cada botón es una semana de viaje. Los víveres duran doce semanas y se reponen en tierra.',
    dice: s =>
      s.vuelta && s.donde === 'palos'
        ? `¡Has vuelto a casa! El viaje ha durado ${s.semanas} semanas.`
        : s.donde === 'america'
          ? '¡Tierra a la vista! Has cruzado el Atlántico.'
          : s.donde === 'canarias'
            ? 'Estás en Canarias. Arreglas los barcos y cargas agua y comida.'
            : s.viveres <= 0
              ? 'No quedan víveres. Pulsa «Empezar de nuevo» y busca un viento mejor.'
              : (DICE[s.sopla] ?? 'Es 3 de agosto de 1492. ¡Zarpamos!'),
    panel: s => ({
      cifra: ['Semanas de viaje', s.semanas],
      texto:
        s.v < 0
          ? 'Aquí el viento empuja hacia el oeste.'
          : s.v > 0
            ? 'Aquí el viento empuja hacia el este.'
            : 'Aquí hay poco viento.',
      datos: [
        ['Víveres', `${s.viveres} semanas`],
        ['Canarias', s.canarias ? 'Visitada' : 'Sin visitar'],
        ['El otro lado', s.america ? 'Alcanzado' : 'Sin alcanzar'],
      ],
    }),
    misiones: [
      [
        'Haz escala en Canarias.',
        'Están al sur y un poco al oeste de Palos.',
        'Colón paró allí casi un mes para arreglar la Pinta.',
        s => s.canarias,
      ],
      [
        'Cruza el océano hasta encontrar tierra.',
        'Baja hasta donde el viento empuja hacia el oeste.',
        'Los alisios te han llevado, como a Colón.',
        s => s.america,
      ],
      [
        'Navega dos semanas con el viento en contra.',
        'Prueba a ir hacia el oeste por el norte, o hacia el este por el sur.',
        'Contra el viento casi no se avanza y los víveres se gastan igual.',
        s => s.contra >= 2,
      ],
      [
        'Llega al otro lado en ocho semanas o menos.',
        'Baja cuanto antes. Quedarse en la zona de poco viento sale caro.',
        'Colón tardó diez, porque paró en Canarias.',
        s => s.ida > 0 && s.ida <= 8,
      ],
      [
        'Vuelve a Palos después de cruzar.',
        'No regreses por donde has venido: sube hacia el norte.',
        'La ida por el sur y la vuelta por el norte: esa ruta se usó durante siglos.',
        s => s.vuelta,
      ],
    ],
  },
};
