import { TINTA, ROJO, COLORES, rect, circ, poli, linea, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const EST = [
    ['Madrid', 330, 170],
    ['Sevilla', 210, 370],
    ['Valencia', 640, 250],
  ],
  SITIOS = [
    [470, 385, 'Granada'],
    [600, 110, 'Teruel'],
    [250, 80, 'Zamora'],
    [560, 330, 'Albacete'],
  ];

export default {
  titulo: 'Localizar un terremoto',
  curso: '3.º y 4.º',
  texto: 'Usa tres sismógrafos para encontrar el epicentro.',
  cursos: {
    3: [
      'Un terremoto suelta ondas. Las P son más rápidas y llegan primero; las S llegan después. Cuanto más lejos estás, más tiempo pasa entre unas y otras.',
      'Cada sismógrafo da una distancia, no una dirección: dibujas un círculo. Con tres círculos queda un solo punto, el epicentro.',
    ],
    4: [
      'Las ondas P van a unos 6 km/s por la corteza y las S, a unos 3,5. La diferencia de llegada da la distancia: unos 8,4 km por cada segundo.',
      'El foco o hipocentro está bajo tierra. El epicentro es el punto de la superficie que tiene justo encima. La mayoría de los terremotos ocurren en los bordes de las placas.',
    ],
    mas3: [
      [
        'Magnitud e intensidad',
        'La magnitud mide la energía: es un número para cada terremoto. La intensidad mide los daños, y cambia de un lugar a otro.',
      ],
    ],
    mas4: [
      [
        'Lo que las ondas cuentan',
        'Las S no atraviesan líquidos. Así se supo que el núcleo externo de la Tierra está fundido.',
      ],
    ],
  },
  lab: {
    pestana: 'Las tres estaciones',
    inicio: { caso: 0, a: 50, b: 50, c: 50 },
    muestra: { a: 200, b: 260, c: 215 },
    titular: {
      id: 'caso',
      nombre: 'Terremoto',
      opciones: [
        [0, 'Primero'],
        [1, 'Segundo'],
        [2, 'Tercero'],
      ],
    },
    mandos: [
      ['a', 'Distancia a la estación 1', 0, 500, 5, 'km'],
      ['b', 'Distancia a la estación 2', 0, 500, 5, 'km'],
      ['c', 'Distancia a la estación 3', 0, 500, 5, 'km'],
    ],
    calcula(E) {
      const [x, y] = SITIOS[E.caso],
        d = EST.map(q => Math.hypot(q[1] - x, q[2] - y)),
        t = d.map(v => v / 8.4),
        u = [E.a, E.b, E.c],
        ok = u.map((v, i) => Math.abs(v - d[i]) <= 8);
      return { x, y, d, t, u, ok, bien: ok.every(Boolean), n: ok.filter(Boolean).length };
    },
    etiqueta: s => `Mapa con tres estaciones; ${s.n} círculos bien puestos`,
    dibuja(s) {
      return (
        rect(0, 0, 960, 480, '#e2e8f0') +
        serie(9, i => segmento(i * 100 + 50, 0, i * 100 + 50, 480, '#cbd5e1', 1.5)) +
        serie(5, i => segmento(0, i * 100 + 40, 780, i * 100 + 40, '#cbd5e1', 1.5)) +
        EST.map(
          ([, x, y], i) =>
            circ(x, y, s.u[i], 'none', { trazo: COLORES[i], g: 5 }) +
            poli(
              [
                [x - 14, y + 11],
                [x, y - 14],
                [x + 14, y + 11],
              ],
              COLORES[i],
            ) +
            texto(i + 1, x + 24, y + 8, 24, COLORES[i]),
        ).join('') +
        rect(760, 0, 200, 480, '#fff') +
        s.t
          .map((t, i) => {
            const y = 70 + i * 150;
            return (
              texto(`Estación ${i + 1}`, 860, y - 26, 20, COLORES[i]) +
              linea(
                [
                  [775, y + 20],
                  [800, y + 20],
                  ...Array.from({ length: 12 }, (_, k) => [803 + k * 3, y + 20 + (k % 2 ? 9 : -9)]),
                  [840, y + 20],
                  [800 + Math.min(110, t * 1.9), y + 20],
                  ...Array.from({ length: 12 }, (_, k) => [
                    800 + Math.min(110, t * 1.9) + k * 3,
                    y + 20 + (k % 2 ? 26 : -26),
                  ]),
                ].sort((p, q) => p[0] - q[0]),
                TINTA,
                2.5,
              ) +
              texto(`S − P = ${numero(t, 1)} s`, 860, y + 72, 20)
            );
          })
          .join('') +
        (s.bien ? circ(s.x, s.y, 13, ROJO, { trazo: '#fff', g: 4 }) + texto('epicentro', s.x, s.y - 22, 22, ROJO) : '')
      );
    },
    nota: 'Un cuadro del mapa son 100 km. Multiplica el retraso de las ondas S por 8,4 y tendrás los kilómetros. El mapa es inventado.',
    dice: s =>
      s.bien
        ? 'Los tres círculos se cruzan: ese es el epicentro.'
        : s.n
          ? `Hay ${s.n} ${s.n === 1 ? 'círculo bien puesto' : 'círculos bien puestos'}.`
          : 'Lee el retraso de cada estación y ajusta su círculo.',
    panel: s => ({
      lema: s.bien ? 'Epicentro localizado' : 'Faltan datos',
      datos: s.t.map((t, i) => [`Estación ${i + 1}: retraso`, `${numero(t, 1)} s`]),
      texto: 'Distancia en km = retraso en segundos × 8,4.',
    }),
    misiones: [
      [
        'Calcula bien la distancia a una de las estaciones.',
        'Multiplica su retraso por 8,4.',
        'Ya sabes que el epicentro está en algún punto de ese círculo.',
        s => s.n >= 1,
      ],
      [
        'Localiza el primer terremoto con los tres círculos.',
        'Haz una cuenta para cada estación.',
        'Dos círculos se cortan en dos puntos. El tercero elige.',
        s => s.caso === 0 && s.bien,
      ],
      [
        'Localiza el segundo.',
        'Cambia de terremoto junto al título.',
        'Es el mismo método con otros retrasos.',
        s => s.caso === 1 && s.bien,
      ],
      [
        'Localiza el tercero.',
        'Fíjate en qué estación tiene el retraso más pequeño: es la más cercana.',
        'Con más estaciones, el error es todavía menor.',
        s => s.caso === 2 && s.bien,
      ],
    ],
  },
};
