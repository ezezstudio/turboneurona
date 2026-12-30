import { rect, circ, camino, linea, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const co = l =>
  l < 450
    ? '#6d28d9'
    : l < 490
      ? '#2563eb'
      : l < 560
        ? '#16a34a'
        : l < 590
          ? '#ca8a04'
          : l < 625
            ? '#ea580c'
            : '#dc2626';
const lanza = E => {
  const dy = (E.l * E.D) / E.d / 1000,
    an = (E.l * E.D) / 0.05 / 1000,
    sc = u => (u === 0 ? 1 : (Math.sin(Math.PI * u) / (Math.PI * u)) ** 2);
  return { dy, I: E.det ? y => sc(y / an) * 0.5 : y => sc(y / an) * Math.cos((Math.PI * y) / dy) ** 2 };
};
const dis = s => {
  for (let i = 0; i < 60; i++) {
    const y = (Math.random() - 0.5) * 60;
    if (Math.random() < s.I(y)) return [y, Math.random()];
  }
  return [0, Math.random()];
};

export default {
  titulo: 'Interferencias: la doble rendija',
  curso: '2.º',
  texto: 'Cambia la luz y las rendijas y mide las franjas.',
  simulador: true,
  cursos: {
    2: [
      'Al pasar por dos rendijas, la luz de una y otra se superponen. Donde llegan en fase, se suman; donde llegan en oposición, se anulan. Es una interferencia, y demuestra que la luz es una onda. Lo hizo Young en 1801.',
      'Los máximos están donde la diferencia de caminos es un número entero de longitudes de onda: d·sen θ = n·λ. En la pantalla, la distancia entre franjas es Δy = λ·D : d.',
      'Si se lanzan los fotones o los electrones de uno en uno, cada uno deja un solo punto. Pero, al juntar miles, aparecen las franjas. Es la dualidad onda-corpúsculo.',
    ],
    mas2: [
      [
        'Y si miras por dónde pasa',
        'Si se pone un detector en las rendijas para saber por cuál pasa cada partícula, las franjas desaparecen. Medir cambia el resultado.',
      ],
      [
        'La difracción',
        'Cada rendija por separado también abre la luz. Por eso las franjas de los lados brillan menos.',
      ],
      [
        'De Broglie',
        'Toda partícula tiene una longitud de onda, λ = h : p. La de una pelota es tan pequeña que nunca se nota.',
      ],
    ],
  },
  lab: {
    pestana: 'El experimento',
    inicio: { l: 630, d: 0.2, D: 2, m: 'on', det: 0, n: 0, p: [] },
    muestra: { d: 0.15 },
    titular: {
      id: 'm',
      nombre: 'La luz sale',
      opciones: [
        ['on', 'Toda junta'],
        ['fo', 'Fotón a fotón'],
      ],
    },
    mandos: [
      ['l', 'Longitud de onda', 400, 700, 10, 'nm'],
      ['d', 'Separación de las rendijas', 0.1, 0.5, 0.05, 'mm'],
      ['D', 'Distancia a la pantalla', 1, 4, 0.5, 'm'],
      {
        id: 'det',
        nombre: 'Detector en las rendijas',
        opciones: [
          [0, 'Apagado'],
          [1, 'Encendido'],
        ],
      },
      {
        boton: 'Lanzar 1 fotón',
        icono: 'pi pi-play',
        si: s => s.m === 'fo',
        hace(E) {
          E.p = [...E.p, dis(lanza(E))];
        },
      },
      {
        boton: 'Lanzar 500',
        icono: 'pi pi-forward',
        principal: true,
        si: s => s.m === 'fo',
        hace(E) {
          const s = lanza(E);
          E.p = [...E.p, ...Array.from({ length: 500 }, () => dis(s))].slice(-3000);
        },
      },
      {
        boton: 'Borrar la pantalla',
        icono: 'pi pi-trash',
        si: s => s.m === 'fo',
        hace: E => {
          E.p = [];
        },
      },
    ],
    calcula: E => lanza(E),
    etiqueta: s => (s.det ? 'Con el detector no hay franjas' : `Franjas cada ${numero(s.dy, 2)} milímetros`),
    dibuja(s) {
      const c = co(s.l),
        Y = y => 240 - y * 7,
        a = s.d * 130;
      return (
        rect(0, 0, 960, 480, '#0f172a') +
        circ(46, 240, 16, c) +
        serie(4, i => segmento(74 + i * 34, 130, 74 + i * 34, 350, c, 3, { op: 0.6 })) +
        rect(216, 0, 12, 480, '#94a3b8') +
        [-1, 1]
          .map(
            q =>
              rect(214, 240 + (q * a) / 2 - 5, 16, 10, '#0f172a') +
              serie(9, i => {
                const r = 30 + i * 36,
                  x = 228,
                  y = 240 + (q * a) / 2;
                return camino(
                  `M${x + r * 0.34} ${y - r * 0.94}A${r} ${r} 0 0 1 ${x + r * 0.34} ${y + r * 0.94}`,
                  'none',
                  { trazo: c, g: 2, op: 0.5 - i * 0.04 },
                );
              }),
          )
          .join('') +
        (s.det ? circ(250, 240, 17, '#fde047') + texto('?', 250, 248, 24) : '') +
        rect(560, 20, 90, 440, '#020617', { trazo: '#475569' }) +
        (s.m === 'on'
          ? serie(220, i =>
              rect(561, 20 + i * 2, 88, 2.2, c, {
                op: Math.max(0, Math.min(1, s.I((240 - 21 - i * 2) / 7))).toFixed(3),
              }),
            )
          : s.p.map(([y, z]) => (Math.abs(y) < 31 ? circ(566 + z * 78, Y(y), 1.9, c) : '')).join('')) +
        (s.m === 'on'
          ? linea(
              Array.from({ length: 220 }, (_, i) => [670 + 90 * s.I((219 - i * 2) / 7), 21 + i * 2]),
              '#fff',
              3,
            )
          : (() => {
              const h = Array(55).fill(0);
              s.p.forEach(([y]) => {
                const k = Math.floor(((30.5 - y) / 61) * 55);
                if (h[k] !== undefined) h[k]++;
              });
              const M = Math.max(8, ...h);
              return h.map((v, i) => rect(664, 24 + i * 7.9, (v / M) * 100, 7, '#fff')).join('');
            })()) +
        texto(s.det ? 'sin franjas' : `${numero(s.dy, 2)} mm`, 862, 200, s.det ? 26 : 34, '#fff') +
        texto(s.det ? 'dos manchas juntas' : 'entre franjas', 862, 234, 20, '#cbd5e1') +
        (s.m === 'fo' ? texto(`${s.p.length} ${s.p.length === 1 ? 'fotón' : 'fotones'}`, 862, 330, 24, '#fde047') : '')
      );
    },
    nota: 'La pantalla está ampliada: mide unos 6 centímetros. Las ondas y la separación de las rendijas no están a escala.',
    panel: s => ({
      cifra: ['Entre franjas', s.det ? '—' : `${numero(s.dy, 2)} mm`],
      datos: [
        ['λ', `${s.l} nm`],
        ['D', `${numero(s.D, 1)} m`],
        ['d', `${numero(s.d, 2)} mm`],
      ],
      texto: s.m === 'fo' && s.p.length && s.p.length < 100 ? 'Con pocos fotones parece puro azar. Lanza más.' : '',
    }),
    misiones: [
      [
        'Separa las franjas más de 15 milímetros.',
        'Δy = λD : d. Junta las rendijas, aleja la pantalla o usa luz más roja.',
        'Cuanto más juntas las rendijas, más separadas las franjas.',
        s => !s.det && s.dy > 15,
      ],
      [
        'Consigue franjas de exactamente 5 milímetros con luz azul o violeta, de menos de 490 nm.',
        'Por ejemplo, con 400 nm y rendijas a 0,2 mm.',
        '400 nm · 2,5 m : 0,2 mm = 5 mm.',
        s => !s.det && s.l < 490 && Math.abs(s.dy - 5) < 1e-6,
      ],
      [
        'Lanza los fotones de uno en uno hasta llegar a 1.000 o más, sin detector.',
        'Usa el botón de 500.',
        'Cada fotón llega entero a un punto, pero entre todos dibujan las franjas.',
        s => s.m === 'fo' && !s.det && s.p.length >= 1000,
      ],
      [
        'Averigua qué pasa si miras por qué rendija pasa cada fotón: lanza 1.000 con el detector.',
        'Borra antes la pantalla.',
        'Las franjas desaparecen.',
        s => s.m === 'fo' && s.det === 1 && s.p.length >= 1000,
      ],
    ],
  },
};
