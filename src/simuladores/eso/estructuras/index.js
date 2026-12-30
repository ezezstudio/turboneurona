import { TINTA, AZUL, VERDE, ROJO, NARANJA, rect, camino, poli, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const E0 = {
  mad: ['Madera', 11, 30, '#b45309'],
  hor: ['Hormigón armado', 30, 25, '#94a3b8'],
  ace: ['Acero', 210, 250, '#475569'],
};

export default {
  titulo: 'El puente que aguanta',
  curso: '2.º',
  texto: 'Cambia la viga y la carga y mira dónde se dobla.',
  simulador: true,
  cursos: {
    2: [
      'Las estructuras aguantan esfuerzos: tracción (estirar), compresión (aplastar), flexión (doblar), torsión (retorcer) y cortadura.',
      'Una viga apoyada en los extremos se dobla: por arriba se comprime y por abajo se estira. El canto, su altura, es lo que más cuenta: con el doble de canto, se dobla ocho veces menos.',
    ],
    mas2: [
      [
        'Triangular',
        'Un cuadrado de barras se deforma. Un triángulo, no. Por eso las grúas y las torres están llenas de triángulos.',
      ],
      [
        'Hormigón y acero',
        'El hormigón aguanta muy bien la compresión y muy mal la tracción. Por eso lleva barras de acero en la parte que se estira.',
      ],
    ],
  },
  lab: {
    pestana: 'La viga',
    inicio: { m: 'mad', L: 6, h: 20, q: 200, p: 50 },
    muestra: { h: 12, q: 300 },
    mandos: [
      { id: 'm', nombre: 'Material', opciones: Object.entries(E0).map(([k, v]) => [k, v[0]]) },
      ['L', 'Distancia entre apoyos', 2, 12, 1, 'm'],
      ['h', 'Canto de la viga', 10, 60, 5, 'cm'],
      ['q', 'Peso encima', 100, 3000, 100, 'kg'],
      ['p', 'Dónde está el peso', 10, 50, 5, '% de la viga'],
    ],
    calcula(E) {
      const [, y, r] = E0[E.m],
        F = E.q * 9.8,
        h = E.h / 100,
        b = 0.15,
        I = (b * h ** 3) / 12,
        a = (E.L * E.p) / 100,
        c = E.L - a,
        M = (F * a * c) / E.L,
        s = (M * h) / 2 / I / 1e6,
        d = ((F * a * a * c * c) / (3 * y * 1e9 * I * E.L)) * 1000;
      return {
        s,
        d,
        uso: (s / r) * 100,
        rota: s > r,
        bien: s <= r && d <= (E.L * 1000) / 300,
        lim: (E.L * 1000) / 300,
      };
    },
    etiqueta: s => (s.rota ? 'La viga se ha roto' : `La viga se dobla ${numero(s.d, 1)} milímetros`),
    dibuja(s) {
      const x = 480 - s.L * 34,
        w = s.L * 68,
        H = Math.max(9, s.h * 0.7),
        y = 210,
        c = E0[s.m][3],
        px = x + (w * s.p) / 100,
        f = Math.min(90, s.d * 1.4);
      const cuerpo = s.rota
        ? poli(
            [
              [x, y],
              [px, y + 120],
              [px, y + 120 + H],
              [x, y + H],
            ],
            c,
            { trazo: TINTA },
          ) +
          poli(
            [
              [x + w, y],
              [px + 8, y + 120],
              [px + 8, y + 120 + H],
              [x + w, y + H],
            ],
            c,
            { trazo: TINTA },
          )
        : camino(`M${x} ${y}Q${px} ${y + 2 * f} ${x + w} ${y}V${y + H}Q${px} ${y + H + 2 * f} ${x} ${y + H}Z`, c, {
            trazo: TINTA,
            g: 2,
          }) +
          camino(`M${x + 8} ${y + 3}Q${px} ${y + 3 + 2 * f} ${x + w - 8} ${y + 3}`, 'none', { trazo: ROJO, g: 5 }) +
          camino(`M${x + 8} ${y + H - 3}Q${px} ${y + H - 3 + 2 * f} ${x + w - 8} ${y + H - 3}`, 'none', {
            trazo: AZUL,
            g: 5,
          });
      const yp = y + (s.rota ? 120 : 2 * f * 0.5 * (((4 * s.p) / 100) * (1 - s.p / 100))),
        t = 30 + s.q / 60;
      return (
        rect(0, 0, 960, 480, '#e0f2fe') +
        rect(0, 440, 960, 40, '#a3e635') +
        rect(0, 210 + H, x + 14, 270, '#94a3b8') +
        rect(x + w - 14, 210 + H, 960, 270, '#94a3b8') +
        cuerpo +
        rect(px - t / 2, yp - t, t, t, NARANJA, { trazo: TINTA }) +
        texto(`${numero(s.q, 0)} kg`, px, yp - t - 12, 24) +
        texto('se comprime', 24, 40, 21, ROJO, 'start') +
        texto('se estira', 24, 68, 21, AZUL, 'start') +
        texto(
          s.rota ? 'Se ha roto' : `Baja ${numero(s.d, 1)} mm`,
          936,
          44,
          28,
          s.rota ? ROJO : s.bien ? VERDE : NARANJA,
          'end',
        )
      );
    },
    nota: 'La viga tiene 15 cm de ancho y no contamos su propio peso. La curva está exagerada. Se da por buena si baja menos de 1/300 de su largo.',
    dice: s =>
      s.rota
        ? 'Demasiado esfuerzo para este material.'
        : s.bien
          ? 'Aguanta y casi no se dobla.'
          : 'No se rompe, pero se dobla demasiado.',
    panel: s => ({
      cifra: ['Se dobla', s.rota ? 'rota' : `${numero(s.d, 1)} mm`],
      datos: [
        ['Máximo aceptable', `${numero(s.lim, 0)} mm`],
        ['Esfuerzo', `${numero(s.s, 1)} MPa`],
        ['Parte de su resistencia', `${numero(s.uso, 0)} %`],
      ],
    }),
    misiones: [
      [
        'Haz que la viga se doble más de la cuenta sin romperse.',
        'Pon poco canto o mucha distancia.',
        'Un puente así no se cae, pero nadie querría cruzarlo.',
        s => !s.rota && !s.bien,
      ],
      [
        'Rompe la viga de madera.',
        'Mucho peso, en el centro, con poco canto.',
        'Se rompe por abajo, donde se estira.',
        s => s.m === 'mad' && s.rota,
      ],
      [
        'Aguanta 2.000 kg en el centro con 8 metros de distancia y que baje menos de lo aceptable.',
        'Sube el canto antes de cambiar de material.',
        'Por eso las vigas van de canto y no tumbadas.',
        s => s.q === 2000 && s.L === 8 && s.p === 50 && s.bien,
      ],
      [
        'Con madera, 6 metros y 1.000 kg en el centro, usa el canto más pequeño que valga.',
        'Sube el canto de cinco en cinco hasta que valga.',
        'Hacer más de lo necesario gasta material: eso también es diseñar.',
        s => s.m === 'mad' && s.L === 6 && s.q === 1000 && s.p === 50 && s.bien && s.d * (s.h / (s.h - 5)) ** 3 > s.lim,
      ],
    ],
  },
};
