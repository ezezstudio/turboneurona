import { GRIS, AZUL, VERDE, ROJO, rect, circ, elipse, poli, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Ósmosis en la célula',
  curso: '2.º',
  texto: 'Mete una célula en agua más o menos salada.',
  simulador: true,
  cursos: {
    2: [
      'La ósmosis es el paso de agua a través de una membrana semipermeable, de la disolución más diluida a la más concentrada. No gasta energía.',
      'Si el medio tiene más solutos que la célula es hipertónico: la célula pierde agua. Si tiene menos, hipotónico: la gana. Si tiene los mismos, isotónico.',
      'Una célula animal en agua pura se hincha y revienta: es la hemólisis, en un glóbulo rojo. Una vegetal no, porque la pared la sujeta: queda turgente. En agua muy salada, la membrana se separa de la pared: es la plasmólisis.',
    ],
    mas2: [
      [
        'El suero',
        'El suero fisiológico lleva un 0,9 % de sal: es isotónico con la sangre. Inyectar agua pura sería mortal.',
      ],
      [
        'No bebas agua de mar',
        'Tiene un 3,5 % de sal. Para eliminarla, los riñones gastarían más agua de la que bebes.',
      ],
      ['Conservas', 'La sal del jamón y el azúcar de la mermelada deshidratan a las bacterias.'],
      ['La presión osmótica', 'π = i·M·R·T. Para el 0,9 % de sal ronda las 7,6 atmósferas.'],
    ],
  },
  lab: {
    pestana: 'La célula',
    inicio: { c: 'a', s: 0.9, V: 1, t: 0, r: 0 },
    muestra: { c: 'v', s: 3, V: 0.5 },
    titular: {
      id: 'c',
      nombre: 'Célula',
      opciones: [
        ['a', 'Glóbulo rojo'],
        ['v', 'Célula vegetal'],
      ],
    },
    mandos: [
      ['s', 'Sal en el agua', 0, 5, 0.1, '%'],
      {
        boton: 'Otra célula',
        icono: 'pi pi-refresh',
        hace: E => {
          E.V = 1;
          E.r = 0;
        },
      },
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * 0.4) % 1;
      if (E.r) return;
      const o = E.c === 'a' ? 0.9 : 1.3,
        M = E.c === 'v' ? 1.12 : 3,
        ob = Math.min(M, Math.max(0.3, 0.4 + (0.6 * o) / Math.max(0.05, E.s)));
      E.V += (ob - E.V) * Math.min(1, dt * 0.8);
      if (E.c === 'a' && E.V > 1.7) E.r = 1;
      if (E.c === 'v' && E.V > 1.12) E.V = 1.12;
    },
    calcula(E) {
      const o = E.c === 'a' ? 0.9 : 1.3,
        d = E.s - o;
      return {
        o,
        tipo: Math.abs(d) < 0.06 ? 'Isotónico' : d > 0 ? 'Hipertónico' : 'Hipotónico',
        pi: ((2 * E.s * 10) / 58.44) * 0.082 * 310,
        es: E.r
          ? 'Ha reventado'
          : E.V < 0.8
            ? E.c === 'a'
              ? 'Arrugada'
              : 'Plasmolizada'
            : E.V > 1.08
              ? E.c === 'a'
                ? 'Hinchada'
                : 'Turgente'
              : 'Normal',
      };
    },
    etiqueta: s => `Medio ${s.tipo.toLowerCase()}; célula: ${s.es.toLowerCase()}`,
    dibuja(s) {
      const X = 330,
        Y = 240,
        k = Math.cbrt(s.V) ** 1.6,
        dv = s.tipo === 'Isotónico' ? 0 : s.tipo === 'Hipertónico' ? 1 : -1;
      let c;
      if (s.r)
        c =
          serie(11, i => {
            const a = i * 0.571;
            return segmento(
              X + 130 * Math.cos(a),
              Y + 130 * Math.sin(a),
              X + 150 * Math.cos(a + 0.4),
              Y + 150 * Math.sin(a + 0.4),
              '#dc2626',
              9,
            );
          }) + circ(X, Y, 170, '#fecaca', { op: 0.5 });
      else if (s.c === 'a') {
        const n = 48,
          w = s.V < 0.8 ? 0.12 : 0,
          R = 120 * k;
        c =
          poli(
            Array.from({ length: n }, (_, i) => {
              const a = (i / n) * 2 * Math.PI,
                r = R * (1 + w * (i % 4 < 2 ? 1 : -1));
              return [X + r * Math.cos(a), Y + r * Math.sin(a)];
            }),
            '#ef4444',
            { trazo: '#991b1b', g: 4 },
          ) + circ(X, Y, R * 0.45 * Math.max(0, Math.min(1, 2.2 - s.V * 1.2)), '#b91c1c', { op: 0.5 });
      } else {
        const u = 160 * Math.min(1, k),
          v = 130 * Math.min(1, k),
          b = s.V > 1.08 ? 10 : 0;
        c =
          rect(X - 172 - b / 2, Y - 142 - b / 2, 344 + b, 284 + b, '#fef9c3', { trazo: '#65a30d', g: 12, r: 14 }) +
          rect(X - u, Y - v, 2 * u, 2 * v, '#bbf7d0', { trazo: '#16a34a', g: 3, r: 30 + (1 - k) * 80 }) +
          rect(X - u * 0.7, Y - v * 0.65, u * 1.4, v * 1.3, '#7dd3fc', { r: 30, trazo: '#0284c7' }) +
          [
            [-0.85, -0.8],
            [0.82, -0.75],
            [-0.84, 0.8],
            [0.84, 0.78],
          ]
            .map(([p, q]) => elipse(X + p * u, Y + q * v, 13, 8, '#15803d'))
            .join('');
      }
      return (
        rect(0, 0, 640, 480, '#e0f2fe') +
        serie(Math.round(s.s * 22), i => rect((i * 173) % 630, (i * 97 + 31) % 470, 6, 6, '#475569')) +
        c +
        (s.r || !dv || s.es === 'Turgente'
          ? ''
          : serie(10, i => {
              const a = i * 0.628,
                q = s.t,
                r0 = 125,
                r1 = 215,
                r = dv > 0 ? r0 + (r1 - r0) * q : r1 - (r1 - r0) * q;
              return circ(X + r * Math.cos(a), Y + r * 0.85 * Math.sin(a), 7, AZUL, { trazo: '#fff' });
            })) +
        rect(640, 0, 320, 480, '#fff') +
        texto('medio', 800, 80, 21, GRIS) +
        texto(s.tipo, 800, 124, 34, AZUL) +
        texto('célula', 800, 210, 21, GRIS) +
        texto(s.es, 800, 254, 34, s.es === 'Normal' || s.es === 'Turgente' ? VERDE : ROJO) +
        texto('volumen', 800, 340, 21, GRIS) +
        texto(s.r ? '—' : `${numero(s.V * 100, 0)} %`, 800, 384, 36)
      );
    },
    nota: 'Los cuadraditos son la sal; los puntos azules, el agua que se mueve. El proceso real tarda segundos o minutos.',
    panel: s => ({
      datos: [
        ['Sal en la célula', `como un ${numero(s.o, 1)} %`],
        ['Sal fuera', `${numero(s.s, 1)} %`],
        ['Presión osmótica de fuera', `${numero(s.pi, 1)} atm`],
      ],
    }),
    misiones: [
      [
        'Arruga un glóbulo rojo.',
        'Ponlo en agua de mar.',
        'El agua sale hacia donde hay más sal.',
        s => s.c === 'a' && s.es === 'Arrugada',
      ],
      [
        'Haz que reviente.',
        'Agua casi pura, y espera.',
        'Hemólisis. Por eso no se inyecta agua sola.',
        s => s.c === 'a' && s.r === 1,
      ],
      [
        'Haz lo mismo con la célula vegetal y mira qué ocurre.',
        'Agua pura.',
        'No revienta: la pared aguanta. Así se mantienen tiesas las lechugas.',
        s => s.c === 'v' && s.es === 'Turgente',
      ],
      [
        'Provoca una plasmólisis.',
        'Sal en abundancia para la vegetal.',
        'La membrana se despega de la pared. Es lo que le pasa a la ensalada cuando la aliñas pronto.',
        s => s.c === 'v' && s.es === 'Plasmolizada',
      ],
    ],
  },
};
