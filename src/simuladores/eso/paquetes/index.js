import { TINTA, AZUL, VERDE, ROJO, NARANJA, MORADO, rect, circ, linea, texto } from '../../../motor/trazos.js';

const N = {
  a: [80, 240, 'Tu móvil'],
  b: [280, 110, 'R1'],
  c: [280, 370, 'R2'],
  d: [480, 240, 'R3'],
  e: [680, 110, 'R4'],
  f: [680, 370, 'R5'],
  z: [880, 240, 'Servidor'],
};
const R = {
  ab: ['a', 'b', 10],
  ac: ['a', 'c', 25],
  bd: ['b', 'd', 15],
  cd: ['c', 'd', 10],
  be: ['b', 'e', 60],
  cf: ['c', 'f', 30],
  de: ['d', 'e', 10],
  df: ['d', 'f', 20],
  ez: ['e', 'z', 15],
  fz: ['f', 'z', 10],
};
const ruta = cor => {
  const D = { a: 0 },
    V = {},
    P = {};
  for (;;) {
    const u = Object.keys(D)
      .filter(k => !V[k])
      .sort((x, y) => D[x] - D[y])[0];
    if (!u) return null;
    if (u === 'z') {
      const r = [];
      let k = 'z';
      while (k) {
        r.unshift(k);
        k = P[k];
      }
      return { r, t: D.z };
    }
    V[u] = 1;
    for (const [id, [x, y, c]] of Object.entries(R))
      if (!cor[id]) {
        const w = x === u ? y : y === u ? x : null;
        if (w && !(D[w] <= D[u] + c)) {
          D[w] = D[u] + c;
          P[w] = u;
        }
      }
  }
};

export default {
  titulo: 'El viaje de un paquete',
  curso: '1.º a 4.º',
  texto: 'Manda un mensaje por la red y corta cables por el camino.',
  simulador: true,
  cursos: {
    1: [
      'Internet es una red de redes. Un mensaje no viaja entero: se corta en paquetes. Los routers deciden por dónde va cada uno.',
      'Si un cable se corta, los paquetes buscan otro camino.',
    ],
    2: [
      'Cada aparato tiene una dirección IP. El DNS es como una agenda: traduce el nombre de una web a su dirección.',
      'Los paquetes van numerados. Si uno se pierde, se pide otra vez.',
    ],
    3: [
      'La latencia es lo que tarda un paquete en ir y volver, en milisegundos. El ancho de banda es cuánto cabe por segundo. Para jugar en línea importa más la latencia; para descargar, el ancho de banda.',
    ],
    4: [
      'Con HTTPS, el contenido va cifrado: quien esté en medio ve que hablas con una web, pero no qué le dices.',
      'La red se organiza en capas: enlace, red (IP), transporte (TCP) y aplicación (HTTP). Cada una confía en la de debajo.',
    ],
    mas3: [
      [
        'Cables en el mar',
        'Casi todo el tráfico entre continentes va por cables de fibra en el fondo del océano, no por satélite.',
      ],
    ],
  },
  lab: {
    pestana: 'La red',
    inicio: { cor: {}, paq: 5, q: 1, llega: 0, man: false },
    muestra: { cor: { bd: true }, man: true, q: 0.5 },
    mandos: [
      ['paq', 'Tamaño del mensaje', 1, 20, 1, 'paquetes'],
      {
        boton: 'Enviar',
        icono: 'pi pi-play',
        principal: true,
        no: s => !s.ru,
        hace: E => {
          E.q = 0;
          E.man = true;
        },
      },
      {
        boton: 'Reparar los cables',
        icono: 'pi pi-refresh',
        hace: E => {
          E.cor = {};
        },
      },
    ],
    anima(E, dt) {
      if (E.man && E.q < 1.5) E.q += dt * 0.35;
    },
    pulsa(E, x, y) {
      let m = 42,
        k;
      for (const [id, [a, b]] of Object.entries(R)) {
        const [x1, y1] = N[a],
          [x2, y2] = N[b],
          t = Math.max(
            0.15,
            Math.min(0.85, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2)),
          ),
          d = Math.hypot(x1 + t * (x2 - x1) - x, y1 + t * (y2 - y1) - y);
        if (d < m) {
          m = d;
          k = id;
        }
      }
      if (k) E.cor = { ...E.cor, [k]: !E.cor[k] };
    },
    calcula(E) {
      const c = ruta(E.cor);
      return {
        ru: c?.r,
        t: c?.t,
        n: Object.values(E.cor).filter(Boolean).length,
        tot: c ? c.t + (E.paq - 1) * 5 : null,
      };
    },
    etiqueta: s =>
      s.ru ? `Los paquetes pasan por ${s.ru.map(k => N[k][2]).join(', ')}` : 'No hay camino hasta el servidor',
    dibuja(s) {
      const en = new Set((s.ru ?? []).slice(1).map((k, i) => [s.ru[i], k].sort().join('')));
      let ps = '';
      if (s.man && s.ru)
        for (let i = 0; i < s.paq; i++) {
          const q = s.q * 1.0 - i * 0.025;
          if (q > 0 && q < 1) {
            let d = q * s.t;
            for (let j = 1; j < s.ru.length; j++) {
              const u = s.ru[j - 1],
                w = s.ru[j],
                c = Object.values(R).find(r => (r[0] === u && r[1] === w) || (r[0] === w && r[1] === u))[2];
              if (d <= c) {
                const f = d / c;
                ps += rect(
                  N[u][0] + (N[w][0] - N[u][0]) * f - 13,
                  N[u][1] + (N[w][1] - N[u][1]) * f - 11,
                  26,
                  22,
                  NARANJA,
                  { r: 4, trazo: '#fff' },
                );
                break;
              }
              d -= c;
            }
          }
        }
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        Object.entries(R)
          .map(([id, [a, b, c]]) => {
            const mx = (N[a][0] + N[b][0]) / 2,
              my = (N[a][1] + N[b][1]) / 2,
              x = s.cor[id];
            return (
              linea([N[a], N[b]], x ? '#fca5a5' : en.has(id) ? VERDE : '#94a3b8', en.has(id) ? 10 : 6, { guion: x }) +
              rect(mx - 30, my - 17, 60, 34, '#fff', { r: 6, trazo: x ? ROJO : '#cbd5e1' }) +
              texto(x ? '✕' : `${c} ms`, mx, my + 7, 18, x ? ROJO : TINTA)
            );
          })
          .join('') +
        ps +
        Object.entries(N)
          .map(([k, [x, y, t]]) =>
            k === 'a' || k === 'z'
              ? rect(x - 34, y - 44, 68, 88, k === 'a' ? AZUL : MORADO, { r: 9 }) +
                texto(t, k === 'a' ? x - 40 : x + 40, y + 74, 20, TINTA, k === 'a' ? 'start' : 'end')
              : circ(x, y, 32, '#fff', { trazo: TINTA, g: 4 }) + texto(t, x, y + 8, 22),
          )
          .join('') +
        (s.ru ? '' : texto('No hay camino', 480, 60, 32, ROJO)) +
        (s.man && s.q >= 1.4 && s.ru ? texto('Mensaje completo', 480, 60, 28, VERDE) : '')
      );
    },
    nota: 'Toca un cable para cortarlo o repararlo. Los números son milisegundos. En la red real hay miles de routers y cada paquete puede seguir una ruta distinta.',
    panel: s => ({
      cifra: ['Latencia', s.ru ? `${s.t} ms` : 'sin conexión'],
      datos: [
        [
          'Camino',
          s.ru
            ? s.ru
                .slice(1, -1)
                .map(k => N[k][2])
                .join(', ')
            : 'ninguno',
        ],
        ['El mensaje entero', s.ru ? `${s.tot} ms` : '—'],
        ['Cables cortados', s.n],
      ],
    }),
    misiones: [
      [
        'Manda un mensaje.',
        'Pulsa el botón y sigue los paquetes.',
        'Van por el camino más rápido, no por el más corto en el dibujo.',
        s => s.man && s.q >= 1.3,
      ],
      [
        'Corta un cable y haz que el camino pase por R5.',
        'Corta uno de los de la derecha, por arriba.',
        'Los routers recalculan la ruta solos.',
        s => s.n === 1 && s.ru?.includes('f'),
      ],
      [
        'Consigue que la latencia pase de 80 milisegundos sin quedarte sin conexión.',
        'Obliga a los paquetes a dar el rodeo más lento.',
        'Hay conexión, pero en un juego lo notarías.',
        s => s.ru && s.t > 80,
      ],
      [
        'Deja al móvil sin conexión cortando solo dos cables.',
        'Busca el punto débil de la red: cerca de los extremos.',
        'Por eso los servicios importantes tienen varias conexiones.',
        s => !s.ru && s.n === 2,
      ],
    ],
  },
};
