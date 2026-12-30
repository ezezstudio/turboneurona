import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, texto, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const van = (E, k) => {
  let s = -E.D;
  for (let t = 1; t <= E.n; t++) s += (E.f * (1 + E.c / 100) ** (t - 1) + (t === E.n ? E.r : 0)) / (1 + k) ** t;
  return s;
};

export default {
  titulo: '¿Merece la pena invertir?',
  curso: '2.º',
  texto: 'Calcula el VAN y la TIR de un proyecto.',
  simulador: true,
  cursos: {
    2: [
      'Mil euros hoy valen más que mil euros dentro de cinco años, porque los de hoy se pueden invertir. Para comparar, se actualizan: V₀ = Vₙ : (1 + k)ⁿ.',
      'El VAN suma todos los flujos actualizados y resta el desembolso inicial. Si es positivo, el proyecto crea valor. Si es negativo, es mejor dejar el dinero donde estaba.',
      'La TIR es el tipo k que hace que el VAN sea cero. Si es mayor que el coste del dinero, conviene. El plazo de recuperación (payback) dice cuándo se recupera lo invertido, pero no tiene en cuenta lo que viene después ni el valor del tiempo.',
    ],
    mas2: [
      [
        'Cuál elegir',
        'Si el VAN y la TIR dicen cosas distintas al comparar dos proyectos, se suele preferir el VAN: dice cuánto dinero se gana, no en qué porcentaje.',
      ],
      ['El riesgo', 'A un proyecto más arriesgado se le exige un tipo más alto.'],
    ],
  },
  lab: {
    pestana: 'El proyecto',
    inicio: { D: 10000, f: 2200, n: 5, c: 0, r: 0, k: 6 },
    muestra: { f: 3000 },
    mandos: [
      ['D', 'Inversión inicial', 1000, 30000, 1000, '€'],
      ['f', 'Flujo del primer año', 0, 8000, 100, '€'],
      ['c', 'Crecimiento de los flujos', -20, 20, 1, '% al año'],
      ['n', 'Años', 1, 10, 1, ''],
      ['r', 'Valor de venta al final', 0, 10000, 500, '€'],
      ['k', 'Coste del dinero, k', 0, 25, 0.5, '%'],
    ],
    calcula(E) {
      const V = van(E, E.k / 100);
      let a = -0.99,
        b = 5;
      for (let i = 0; i < 90; i++) {
        const m = (a + b) / 2;
        if (van(E, m) > 0) a = m;
        else b = m;
      }
      const F = Array.from({ length: E.n }, (_, i) => E.f * (1 + E.c / 100) ** i + (i === E.n - 1 ? E.r : 0));
      let ac = -E.D,
        pb = null;
      F.forEach((v, i) => {
        if (pb === null && ac + v >= 0) pb = i + -ac / v;
        ac += v;
      });
      const tir = a * 100;
      return { V, tir: tir > -98 && tir < 490 ? tir : null, F, pb };
    },
    etiqueta: s => `VAN de ${numero(s.V, 0)} euros`,
    dibuja(s) {
      const w = Math.min(70, 480 / (s.n + 1)),
        M = Math.max(s.D, ...s.F),
        h = v => (v / M) * 140,
        K = s.k / 100,
        g = grafica({
          x: 650,
          y: 40,
          w: 280,
          h: 220,
          ejeX: [0, 25, 5, 'k (%)'],
          ejeY: (() => {
            const a = van(s, 0),
              b = van(s, 0.25),
              z = Math.max(Math.abs(a), Math.abs(b), 1),
              p = 10 ** Math.floor(Math.log10(z)),
              q = Math.ceil(z / p) * p;
            return [-q, q, q, 'VAN (€)'];
          })(),
          curvas: [{ f: x => van(s, x / 100), color: AZUL, g: 4 }],
          puntos: [[s.k, s.V, s.V >= 0 ? VERDE : ROJO]],
        });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        segmento(30, 230, 570, 230, TINTA, 3) +
        rect(40, 230, w * 0.8, h(s.D), ROJO) +
        texto(`−${numero(s.D, 0)}`, 40 + w * 0.4 + 6, 256 + h(s.D), 18, ROJO) +
        s.F.map((v, i) => {
          const x = 40 + (i + 1) * w,
            a = v / (1 + K) ** (i + 1);
          return (
            rect(x, 230 - h(v), w * 0.8, h(v), '#bbf7d0', { trazo: VERDE }) +
            rect(x, 230 - h(a), w * 0.8, h(a), VERDE) +
            texto(i + 1, x + w * 0.4, 254, 19, GRIS)
          );
        }).join('') +
        texto('claro: lo que cobras', 330, 296, 20, GRIS) +
        texto('oscuro: lo que vale hoy', 330, 322, 20, VERDE) +
        g +
        texto('VAN', 160, 410, 22, GRIS) +
        texto(`${s.V < 0 ? '−' : ''}${numero(Math.abs(s.V), 0)} €`, 160, 454, 36, s.V >= 0 ? VERDE : ROJO) +
        texto('TIR', 480, 410, 22, GRIS) +
        texto(
          s.tir === null ? 'no hay' : `${s.tir < 0 ? '−' : ''}${numero(Math.abs(s.tir), 1)} %`,
          480,
          454,
          36,
          AZUL,
        ) +
        texto('se recupera en', 790, 410, 22, GRIS) +
        texto(s.pb === null ? 'nunca' : `${numero(s.pb, 1)} años`, 790, 454, 36)
      );
    },
    dice: s => (s.V >= 0 ? 'El proyecto crea valor.' : 'Con ese coste del dinero, no conviene.'),
    panel: s => ({
      datos: [
        [
          'Suma de los flujos',
          `${numero(
            s.F.reduce((a, b) => a + b, 0),
            0,
          )} €`,
        ],
        ['VAN', `${s.V < 0 ? '−' : ''}${numero(Math.abs(s.V), 0)} €`],
        ['TIR', s.tir === null ? '—' : `${numero(s.tir, 1)} %`],
      ],
    }),
    misiones: [
      [
        'Al principio se cobra más de lo que se invierte y, aun así, el VAN es negativo. Consigue que sea positivo cambiando solo el coste del dinero.',
        'Bájalo hasta que quede por debajo de la TIR.',
        'La TIR era del 3,3 %.',
        s => s.V > 0 && s.D === 10000 && s.f === 2200 && s.n === 5 && !s.c && !s.r,
      ],
      [
        'Consigue una TIR de más del 20 %.',
        'Más flujos por lo mismo.',
        'Una rentabilidad así suele venir con mucho riesgo.',
        s => s.tir > 20,
      ],
      [
        'Haz un proyecto que se recupere en menos de 3 años y tenga un VAN negativo.',
        'Que dure poco y con un coste del dinero alto.',
        'El plazo de recuperación engaña: no cuenta el valor del tiempo.',
        s => s.pb !== null && s.pb < 3 && s.V < 0,
      ],
      [
        'Con un coste del dinero del 10 % o más, consigue un VAN de más de 5.000 €.',
        'Más años y más flujos.',
        'Cada año que pasa, los flujos pesan menos.',
        s => s.k >= 10 && s.V > 5000,
      ],
    ],
  },
};
