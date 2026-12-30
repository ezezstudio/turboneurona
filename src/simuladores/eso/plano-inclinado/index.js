import { TINTA, AZUL, VERDE, ROJO, rect, poli, texto, flecha, gira } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const G = Math.PI / 180,
  MU = { hielo: ['Hielo', 0.05, '#bae6fd'], madera: ['Madera', 0.35, '#d6a06a'], goma: ['Goma', 0.8, '#64748b'] };

export default {
  titulo: 'El plano inclinado',
  curso: '4.º',
  texto: 'Descompón el peso y averigua cuándo empieza a deslizar.',
  simulador: true,
  cursos: {
    4: [
      'En una rampa, el peso se reparte en dos partes. Una tira hacia abajo de la rampa: P·sen α. La otra aprieta contra ella: P·cos α.',
      'El rozamiento máximo es μ por la fuerza que aprieta. Si la parte que tira es mayor, el bloque desliza y acelera: F = m·a.',
    ],
    mas4: [
      [
        'Justo antes de deslizar',
        'Ocurre cuando tan α = μ. No depende de la masa: una caja llena y otra vacía empiezan a deslizar con el mismo ángulo.',
      ],
      [
        'Una ayuda',
        'Para subir un peso, la rampa pide menos fuerza a cambio de más camino. El trabajo es el mismo, si no hay rozamiento.',
      ],
    ],
  },
  lab: {
    pestana: 'Las fuerzas',
    inicio: { a: 10, m: 5, q: 'madera' },
    muestra: { a: 30, q: 'hielo' },
    titular: { id: 'q', nombre: 'Superficie', opciones: Object.entries(MU).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ['a', 'Inclinación', 0, 60, 1, '°'],
      ['m', 'Masa', 1, 20, 1, 'kg'],
    ],
    calcula(E) {
      const P = E.m * 9.8,
        t = P * Math.sin(E.a * G),
        n = P * Math.cos(E.a * G),
        max = MU[E.q][1] * n,
        des = t > max;
      return { P, t, n, max, roz: des ? max : t, des, ac: des ? (t - max) / E.m : 0 };
    },
    etiqueta: s => `Bloque en una rampa de ${s.a} grados que ${s.des ? 'desliza' : 'no se mueve'}`,
    dibuja(s) {
      const L = 560,
        q = s.a * G,
        x0 = 130,
        y0 = 400,
        k = 620 / 9.8 / Math.max(5, s.m) / 5.6,
        d = L * 0.55,
        X = x0 + d * Math.cos(q),
        Y = y0 - d * Math.sin(q),
        r = 34 + s.m,
        cx = X - Math.sin(q) * r * 0.5,
        cy = Y - Math.cos(q) * r * 0.5,
        f = (v, w, c, t) => flecha(cx, cy, cx + v * k, cy + w * k, c, 7, t);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        poli(
          [
            [x0, y0],
            [x0 + L * Math.cos(q), y0 - L * Math.sin(q)],
            [x0 + L * Math.cos(q), y0],
          ],
          MU[s.q][2],
          { trazo: TINTA },
        ) +
        (s.a > 7 ? texto(`${s.a}°`, x0 + 92, y0 - 12, 22) : '') +
        gira(-s.a, X, Y, rect(X - r / 2 - 8, Y - r, r + 16, r, '#fca5a5', { trazo: TINTA })) +
        f(0, s.P, TINTA, 'peso') +
        f(-s.t * Math.cos(q), s.t * Math.sin(q), ROJO, 'tira') +
        f(-s.n * Math.sin(q), -s.n * Math.cos(q), AZUL, 'normal') +
        f(s.roz * Math.cos(q), -s.roz * Math.sin(q), VERDE, 'rozamiento') +
        texto(s.des ? `Desliza: a = ${numero(s.ac, 2)} m/s²` : 'No se mueve', 930, 40, 26, s.des ? ROJO : VERDE, 'end')
      );
    },
    nota: 'Se usa un solo coeficiente de rozamiento, el mismo parado que en movimiento.',
    panel: s => ({
      lema: s.des ? 'Desliza' : 'En equilibrio',
      datos: [
        ['Peso', `${numero(s.P, 1)} N`],
        ['Tira hacia abajo', `${numero(s.t, 1)} N`],
        ['Rozamiento máximo', `${numero(s.max, 1)} N`],
        ['Normal', `${numero(s.n, 1)} N`],
        ['Aceleración', `${numero(s.ac, 2)} m/s²`],
      ],
      texto: `μ = ${numero(MU[s.q][1], 2)}`,
    }),
    misiones: [
      [
        'Busca la inclinación más pequeña con la que desliza sobre madera.',
        'Sube grado a grado cerca de 20.',
        '20 grados: la tangente de ese ángulo acaba de pasar de 0,35.',
        s => s.q === 'madera' && s.a === 20,
      ],
      [
        'Cambia la masa a 15 kg o más y comprueba si, sobre madera, el ángulo es el mismo: ponlo a 19 grados.',
        'Mira si se mueve.',
        'Sigue quieto, como antes. La masa no influye en el ángulo.',
        s => s.q === 'madera' && s.m >= 15 && s.a === 19,
      ],
      [
        'Haz que deslice con una aceleración entre 4,5 y 5 m/s².',
        'El hielo a unos 30 grados se acerca mucho.',
        'Sin rozamiento, a 30 grados sería justo g/2.',
        s => s.ac >= 4.5 && s.ac <= 5,
      ],
      [
        'Consigue que el bloque aguante quieto a 35 grados o más.',
        'Busca mucho rozamiento.',
        'Por eso las suelas y los neumáticos son de goma.',
        s => s.a >= 35 && !s.des,
      ],
    ],
  },
};
