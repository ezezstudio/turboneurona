import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const sim = E => {
  let y = 0,
    v = 0,
    I = 0,
    ep = 1;
  const P = [[0, 0]],
    dt = 0.02;
  for (let i = 1; i <= 1500; i++) {
    const t = i * dt,
      e = 1 - y;
    I = Math.max(-6, Math.min(6, I + e * dt));
    const d = (e - ep) / dt;
    ep = e;
    const u = Math.max(-6, Math.min(6, E.p * e + E.i * I + E.d * d));
    const per = E.x && t > 15 ? -0.5 : 0;
    v += (u + per - 1.1 * v - 1 * y) * dt;
    y += v * dt;
    y = Math.max(-1, Math.min(3, y));
    if (i % 5 === 0) P.push([t, y]);
  }
  return P;
};
const MEM = {};

export default {
  titulo: 'Un control que no se pasa',
  curso: '2.º',
  texto: 'Ajusta un regulador PID hasta que responda bien.',
  simulador: true,
  cursos: {
    2: [
      'Un sistema de control en lazo cerrado compara lo que hay con lo que se quiere. La diferencia es el error, y el regulador decide cuánto actuar.',
      'El PID suma tres partes. La proporcional actúa según el error de ahora. La integral, según el acumulado: elimina el error que queda al final. La derivativa, según lo deprisa que cambia: frena antes de pasarse.',
      'Una buena respuesta es rápida, se pasa poco y acaba sin error. Si se exagera, el sistema oscila y puede ser inestable.',
    ],
    mas2: [
      [
        'Dónde hay uno',
        'En el control de crucero, en un dron que se mantiene quieto, en el horno y en casi cualquier fábrica.',
      ],
      [
        'Función de transferencia',
        'Se estudian con la transformada de Laplace. Aquí, la planta es 1 : (s² + 1,1s + 1).',
      ],
      [
        'El método de Ziegler-Nichols',
        'Se sube la parte proporcional hasta que oscila sin parar, y con ese valor y su periodo se calculan las tres ganancias.',
      ],
    ],
  },
  lab: {
    pestana: 'El regulador',
    inicio: { p: 1, i: 0, d: 0, x: 0 },
    muestra: { p: 4, i: 0.5 },
    mandos: [
      ['p', 'Proporcional, Kp', 0, 20, 0.5, ''],
      ['i', 'Integral, Ki', 0, 10, 0.1, ''],
      ['d', 'Derivativa, Kd', 0, 10, 0.5, ''],
      {
        id: 'x',
        nombre: 'Golpe de viento a los 15 s',
        opciones: [
          [0, 'No'],
          [1, 'Sí'],
        ],
      },
    ],
    calcula(E) {
      const P = (MEM[`${E.p}/${E.i}/${E.d}/${E.x}`] ??= sim(E)),
        A = P.filter(q => q[0] <= 15),
        mx = Math.max(...A.map(q => q[1])),
        so = Math.max(0, (mx - 1) * 100);
      let ts = null;
      const L = E.x ? A : P;
      for (let k = L.length - 1; k >= 0; k--)
        if (Math.abs(L[k][1] - 1) > 0.05) {
          ts = k === L.length - 1 ? null : L[k][0];
          break;
        }
      const f = P.at(-1)[1],
        osc = Math.max(...P.slice(-50).map(q => q[1])) - Math.min(...P.slice(-50).map(q => q[1])) > 0.06;
      return { Pt: P, so, ts, er: Math.abs(1 - f) * 100, osc };
    },
    etiqueta: s => `Se pasa un ${numero(s.so, 0)} % y termina con un error del ${numero(s.er, 0)} %`,
    dibuja: s => {
      const g = grafica({
        x: 70,
        y: 20,
        w: 620,
        h: 390,
        ejeX: [0, 30, 5, 'segundos'],
        ejeY: [-0.5, 2.5, 0.5, 'altura (m)'],
        curvas: [
          {
            pts: [
              [0, 1],
              [30, 1],
            ],
            color: VERDE,
            guion: true,
            g: 3,
          },
          { pts: s.Pt.map(([a, b]) => [a, Math.max(-0.5, Math.min(2.5, b))]), color: AZUL, g: 5 },
        ],
      });
      const ye = g.Y(Math.max(-0.5, Math.min(2.4, s.Pt.at(-1)[1])));
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        rect(71, g.Y(1.05), 618, g.Y(0.95) - g.Y(1.05), VERDE, { op: 0.15 }) +
        (s.x
          ? segmento(g.X(15), 20, g.X(15), 410, NARANJA, 3, { guion: true }) +
            texto('viento', g.X(15) + 8, 40, 21, NARANJA, 'start')
          : '') +
        [
          ['Se pasa', `${numero(s.so, 0)} %`, s.so < 10],
          ['Tarda', s.ts === null ? 'no llega' : `${numero(s.ts, 1)} s`, s.ts !== null && s.ts < 8],
          ['Error final', `${numero(s.er, 1)} %`, s.er < 1],
        ]
          .map(
            ([a, b, k], i) =>
              texto(a, 830, 70 + i * 130, 24, GRIS) + texto(b, 830, 118 + i * 130, 38, k ? VERDE : ROJO),
          )
          .join('')
      );
    },
    nota: 'Un dron tiene que subir a 1 metro. «Tarda» es lo que le cuesta quedarse dentro de la franja verde, a menos del 5 %. El motor tiene un límite.',
    dice: s => (s.osc ? 'No para de oscilar: es inestable.' : ''),
    panel: s => ({
      datos: [
        ['Sobrepaso', `${numero(s.so, 1)} %`],
        ['Tiempo de establecimiento', s.ts === null ? '—' : `${numero(s.ts, 1)} s`],
        ['Error al final', `${numero(s.er, 1)} %`],
      ],
    }),
    misiones: [
      [
        'Solo con la parte proporcional, deja el error final por debajo del 10 %.',
        'Error = 1 : (1 + Kp).',
        'Baja, pero nunca llega a cero, y oscila más.',
        s => !s.i && !s.d && !s.x && s.er < 10 && s.er > 0,
      ],
      [
        'Elimina el error final (menos del 1 %).',
        'Añade algo de integral y espera.',
        'La integral insiste mientras quede error, por pequeño que sea.',
        s => s.i > 0 && !s.x && s.er < 1,
      ],
      [
        'Haz que el sistema oscile sin parar.',
        'Demasiada integral.',
        'Más no es mejor: un control exagerado es peligroso.',
        s => s.osc,
      ],
      [
        'Consigue la buena: se pasa menos del 10 %, tarda menos de 5 segundos y acaba sin error.',
        'Usa las tres. La derivativa frena.',
        'Un ajuste así mantiene quieto un dron.',
        s => !s.x && s.so < 10 && s.ts !== null && s.ts < 5 && s.er < 1,
      ],
      [
        'Con ese ajuste, aguanta el golpe de viento: error final menor del 2 %.',
        'Activa el viento.',
        'La integral compensa el empujón constante.',
        s => s.x === 1 && s.er < 2 && s.so < 15,
      ],
    ],
  },
};
