import { GRIS, AZUL, VERDE, ROJO, rect, circ, camino, linea, texto, serie, gira } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Transporte en las plantas',
  curso: '1.º',
  texto: 'Cambia el aire y el suelo y sigue el agua hasta las hojas.',
  simulador: true,
  cursos: {
    1: [
      'La savia bruta, agua y sales minerales, sube por el xilema desde las raíces hasta las hojas. La elaborada, con los azúcares de la fotosíntesis, va por el floema a toda la planta.',
      'Lo que tira del agua es la transpiración: al evaporarse por los estomas, la columna de agua sube entera porque sus moléculas se atraen (cohesión) y se pegan a las paredes (adhesión). La planta no gasta energía en ello.',
      'Los estomas se abren para que entre el CO₂, pero por ahí se escapa el agua. Con sequía se cierran: la planta ahorra agua, pero deja de fabricar alimento.',
    ],
    mas1: [
      ['Cien metros de altura', 'Una secuoya sube agua a más de 100 metros sin ninguna bomba.'],
      [
        'Plantas del desierto',
        'Los cactus abren los estomas de noche, guardan el CO₂ y lo usan de día. Es el metabolismo CAM.',
      ],
      [
        'Un árbol refresca',
        'Un árbol grande puede evaporar más de 100 litros al día. Por eso bajo él hace más fresco que bajo un toldo.',
      ],
    ],
  },
  lab: {
    pestana: 'La planta',
    inicio: { T: 22, h: 60, v: 1, s: 80, l: 80, t: 0 },
    muestra: { t: 0.3 },
    mandos: [
      ['T', 'Temperatura', 5, 45, 1, '°C'],
      ['h', 'Humedad del aire', 5, 100, 5, '%'],
      ['v', 'Viento', 0, 10, 1, 'm/s'],
      ['s', 'Agua en el suelo', 0, 100, 5, '%'],
      ['l', 'Luz', 0, 100, 5, '%'],
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * (0.05 + this.calcula(E).tr / 12)) % 1;
    },
    calcula(E) {
      const vs = 0.6108 * Math.exp((17.27 * E.T) / (E.T + 237.3)),
        d = vs * (1 - E.h / 100),
        ag = Math.min(1, E.s / 50),
        est = Math.max(0.03, Math.min(1, E.l / 60) * ag * (d > 2.5 ? Math.max(0.3, 1 - (d - 2.5) * 0.25) : 1)),
        tr = 4.2 * est * d * (1 + E.v * 0.08),
        fo = 100 * est * Math.min(1, E.l / 80) * Math.max(0, 1 - ((E.T - 25) / 20) ** 2);
      return { df: d, est, tr, fo, mar: (E.s < 20 && d > 0.8) || E.s < 10 };
    },
    etiqueta: s => `Transpira ${numero(s.tr, 1)} y los estomas están abiertos al ${numero(s.est * 100, 0)} %`,
    dibuja(s) {
      const a = 4 + s.est * 26,
        m = s.mar ? 34 : 0;
      return (
        rect(0, 0, 960, 360, s.l < 20 ? '#475569' : '#e0f2fe') +
        rect(0, 360, 960, 120, s.s > 50 ? '#78350f' : s.s > 20 ? '#a16207' : '#d6a55c') +
        (s.l > 5 ? circ(70, 60, 32, '#facc15', { op: s.l / 100 }) : '') +
        rect(262, 130, 36, 240, '#a3e635', { trazo: '#4d7c0f' }) +
        rect(268, 130, 9, 240, '#38bdf8') +
        rect(283, 130, 9, 240, '#fb923c') +
        [
          [-1, 170],
          [1, 210],
          [-1, 260],
          [1, 140],
        ]
          .map(([d, y]) =>
            gira(
              d * m,
              280,
              y,
              camino(
                `M280 ${y}q${d * 60} -50 ${d * 150} -10q${d * -70} 50 ${d * -150} 10Z`,
                s.mar ? '#a3a03c' : '#22c55e',
                { trazo: '#166534', g: 3 },
              ),
            ),
          )
          .join('') +
        [-70, -25, 25, 70]
          .map(x =>
            linea(
              [
                [280, 366],
                [280 + x * 0.5, 410],
                [280 + x, 460],
              ],
              '#fef3c7',
              6,
            ),
          )
          .join('') +
        serie(8, i => {
          const q = (s.t + i / 8) % 1;
          return circ(272, 455 - q * 330, 5, '#0369a1');
        }) +
        serie(Math.round(s.tr * 1.6), i => {
          const q = (s.t * 2 + i * 0.23) % 1;
          return circ(140 + ((i * 67) % 290) + q * s.v * 9, 160 - q * 110, 5, '#7dd3fc', { op: (1 - q).toFixed(2) });
        }) +
        rect(520, 0, 440, 480, '#fff', { op: 0.94 }) +
        texto('un estoma, visto de cerca', 740, 44, 22, GRIS) +
        camino(`M740 80Q${740 - a - 78} 160 740 240Q${740 - a} 160 740 80Z`, '#4ade80', { trazo: '#166534', g: 3 }) +
        camino(`M740 80Q${740 + a + 78} 160 740 240Q${740 + a} 160 740 80Z`, '#4ade80', { trazo: '#166534', g: 3 }) +
        texto(`abierto al ${numero(s.est * 100, 0)} %`, 740, 282, 24) +
        texto('agua que sale', 640, 340, 21, AZUL) +
        texto(`${numero(s.tr, 1)}`, 640, 386, 38, AZUL) +
        texto('mmol/(m²·s)', 640, 414, 18, GRIS) +
        texto('fotosíntesis', 850, 340, 21, VERDE) +
        texto(`${numero(s.fo, 0)} %`, 850, 386, 38, VERDE) +
        (s.mar ? texto('Se marchita', 740, 458, 25, ROJO) : '')
      );
    },
    nota: 'Modelo simplificado: los valores son orientativos. Azul, xilema; naranja, floema.',
    panel: s => ({
      datos: [
        ['Transpiración', `${numero(s.tr, 1)} mmol/(m²·s)`],
        ['Sed del aire', `${numero(s.df, 2)} kPa`],
        ['Fotosíntesis', `${numero(s.fo, 0)} %`],
      ],
      texto: 'La sed del aire es el déficit de presión de vapor: sube con el calor y baja con la humedad.',
    }),
    misiones: [
      [
        'Haz que transpire más de 10.',
        'Calor, aire seco, viento y buen riego.',
        'Como tender la ropa: con aire seco y viento se seca antes.',
        s => s.tr > 10,
      ],
      [
        'Con mucha luz, buena temperatura y suelo regado, haz que casi no transpire: menos de 1,5 y con los estomas abiertos más del 90 %.',
        'El aire no tiene que tener sed.',
        'Con humedad alta, el agua no se evapora. Así es una selva o un invernadero.',
        s => s.est > 0.9 && s.tr < 1.5,
      ],
      [
        'Marchita la planta.',
        'Quita el agua del suelo.',
        'Cierra los estomas para ahorrar, pero entonces deja de crecer.',
        s => s.mar,
      ],
      [
        'Consigue más del 90 % de fotosíntesis perdiendo menos de 4 de agua.',
        'Unos 25 grados, luz, riego y aire húmedo.',
        'Es el equilibrio que buscan los agricultores.',
        s => s.fo > 90 && s.tr < 4,
      ],
    ],
  },
};
