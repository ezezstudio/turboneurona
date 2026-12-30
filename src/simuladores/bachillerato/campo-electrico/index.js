import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  MORADO,
  rect,
  circ,
  poli,
  linea,
  texto,
  flecha,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const campo = (q, x, y) => {
  let Ex = 0,
    Ey = 0,
    V = 0;
  for (const [a, b, c] of q) {
    const dx = x - a,
      dy = y - b,
      r = Math.max(0.12, Math.hypot(dx, dy));
    Ex += (9 * c * dx) / r ** 3;
    Ey += (9 * c * dy) / r ** 3;
    V += (9 * c) / r;
  }
  return [Ex, Ey, V];
};

export default {
  titulo: 'Campo y potencial eléctrico',
  curso: '2.º',
  texto: 'Coloca cargas y recorre el campo que crean.',
  simulador: true,
  cursos: {
    2: [
      'Una carga crea un campo eléctrico a su alrededor: E = K·|q| : r². Sale de las positivas y entra en las negativas. Con varias cargas, los campos se suman como vectores: es el principio de superposición.',
      'El potencial, V = K·q : r, es un número con signo, y se suma sin más. El trabajo del campo para mover una carga es W = q·(V_A − V_B).',
      'Las superficies equipotenciales unen puntos con el mismo potencial. Son siempre perpendiculares a las líneas de campo, y moverse por ellas no cuesta trabajo.',
    ],
    mas2: [
      [
        'El teorema de Gauss',
        'El flujo del campo a través de una superficie cerrada es la carga de dentro entre ε₀. Sirve para calcular el campo de esferas, hilos y planos.',
      ],
      [
        'Se parece a la gravedad',
        'Las dos fuerzas van con 1 : r² y son conservativas. Pero la eléctrica también repele y es muchísimo más intensa.',
      ],
    ],
  },
  lab: {
    pestana: 'Las cargas',
    inicio: { a: 2, b: -2, d: 4, x: 1, y: 2, l: 1 },
    muestra: { a: 3, b: -3 },
    mandos: [
      ['a', 'Carga izquierda', -5, 5, 1, 'nC'],
      ['b', 'Carga derecha', -5, 5, 1, 'nC'],
      ['d', 'Separación', 1, 8, 0.5, 'm'],
      ['x', 'Punto P: horizontal', -5, 5, 0.5, 'm'],
      ['y', 'Punto P: vertical', -3, 3, 0.5, 'm'],
      {
        id: 'l',
        nombre: 'Dibujo',
        opciones: [
          [1, 'Líneas de campo'],
          [0, 'Potencial'],
        ],
      },
    ],
    toca: (E, x, y) => (Math.hypot(330 + E.x * 62 - x, 240 - E.y * 62 - y) < 34 ? 'P' : undefined),
    mueve(E, p, x, y) {
      E.x = Math.max(-5, Math.min(5, Math.round((x - 330) / 31) / 2));
      E.y = Math.max(-3, Math.min(3, Math.round((240 - y) / 31) / 2));
    },
    calcula(E) {
      const q = [
          [-E.d / 2, 0, E.a],
          [E.d / 2, 0, E.b],
        ].filter(c => c[2]),
        en = q.some(c => Math.hypot(c[0] - E.x, c[1] - E.y) < 0.2),
        [ex, ey, V] = campo(q, E.x, E.y);
      return { q, en, ex, ey, Vp: V, mod: Math.hypot(ex, ey) };
    },
    etiqueta: s =>
      s.en
        ? 'El punto está sobre una carga'
        : `En el punto hay ${numero(s.mod, 1)} newton por culombio y ${numero(s.Vp, 1)} voltios`,
    dibuja(s) {
      const X = x => 330 + x * 62,
        Y = y => 240 - y * 62;
      let f = '';
      if (s.l)
        for (const [a, b, c] of s.q) {
          if (c < 0 && s.q.some(o => o[2] > 0 && o[2] >= -c)) continue;
          const sg = Math.sign(c),
            n = Math.abs(c) * 4;
          for (let i = 0; i < n; i++) {
            const t = ((i + 0.5) / n) * 2 * Math.PI;
            let x = a + 0.25 * Math.cos(t),
              y = b + 0.25 * Math.sin(t);
            const p = [[X(x), Y(y)]];
            for (let k = 0; k < 260; k++) {
              const [ex, ey] = campo(s.q, x, y),
                m = Math.hypot(ex, ey);
              if (m < 1e-6) break;
              x += ((sg * ex) / m) * 0.07;
              y += ((sg * ey) / m) * 0.07;
              if (Math.abs(x) > 8 || Math.abs(y) > 6) break;
              if (s.q.some(o => Math.hypot(o[0] - x, o[1] - y) < 0.2)) break;
              if (k % 2) p.push([X(x), Y(y)]);
            }
            if (p.length > 3) {
              f += linea(p, '#64748b', 2.2);
              const m = Math.min(p.length - 2, 16),
                A = p[m],
                B = p[m + 1],
                an = Math.atan2(B[1] - A[1], B[0] - A[0]) + (sg < 0 ? Math.PI : 0);
              f += poli(
                [
                  [0, 0],
                  [-13, 6],
                  [-13, -6],
                ].map(([u, v]) => [
                  A[0] + u * Math.cos(an) - v * Math.sin(an),
                  A[1] + u * Math.sin(an) + v * Math.cos(an),
                ]),
                '#475569',
              );
            }
          }
        }
      else
        for (let i = 0; i < 44; i++)
          for (let j = 0; j < 32; j++) {
            const v = campo(s.q, (i * 15 + 7.5 - 330) / 62, (240 - j * 15 - 7.5) / 62)[2],
              n = Math.min(8, Math.floor(Math.abs(v) / 1.5));
            if (n) f += rect(i * 15, j * 15, 15.4, 15.4, v > 0 ? ROJO : AZUL, { op: n * 0.1 });
          }
      const L = Math.min(130, 20 + s.mod * 9),
        P = [X(s.x), Y(s.y)];
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        f +
        s.q
          .map(
            ([a, b, c]) =>
              circ(X(a), Y(b), 22, c > 0 ? ROJO : AZUL, { trazo: '#fff', g: 3 }) +
              texto(c > 0 ? `+${c}` : `−${-c}`, X(a), Y(b) + 7, 21, '#fff'),
          )
          .join('') +
        (s.en || s.mod < 1e-6
          ? ''
          : flecha(P[0], P[1], P[0] + (s.ex / s.mod) * L, P[1] - (s.ey / s.mod) * L, VERDE, 7)) +
        circ(P[0], P[1], 11, '#fde047', { trazo: TINTA, g: 3 }) +
        texto('P', P[0] - 22, P[1] - 10, 22) +
        rect(670, 0, 290, 480, '#fff') +
        texto('campo en P', 815, 90, 22, VERDE) +
        texto(s.en ? '—' : `${numero(s.mod, 2)} N/C`, 815, 136, 34) +
        texto(s.en ? '' : `(${numero(s.ex, 2)}; ${numero(s.ey, 2)})`, 815, 172, 21, GRIS) +
        texto('potencial en P', 815, 260, 22, MORADO) +
        texto(s.en ? '—' : `${s.Vp < 0 ? '−' : ''}${numero(Math.abs(s.Vp), 2)} V`, 815, 306, 34)
      );
    },
    nota: 'En el dibujo del potencial, rojo es positivo y azul, negativo. Cada salto de color son 1,5 voltios.',
    panel: s => ({
      datos: [
        ['Campo', s.en ? '—' : `${numero(s.mod, 2)} N/C`],
        ['Potencial', s.en ? '—' : `${s.Vp < 0 ? '−' : ''}${numero(Math.abs(s.Vp), 2)} V`],
      ],
      texto: 'El campo se suma con flechas; el potencial, con números.',
    }),
    misiones: [
      [
        'Con dos cargas iguales, encuentra el punto donde el campo es cero.',
        'Por simetría, está en medio.',
        'Los campos se anulan. Pero el potencial no es cero: es la suma de los dos.',
        s => s.q.length === 2 && !s.en && s.mod < 1e-9,
      ],
      [
        'Con cargas opuestas, encuentra un punto con potencial cero y campo distinto de cero.',
        'A la misma distancia de las dos.',
        'Toda la mediatriz es equipotencial.',
        s => !s.en && s.q.length === 2 && Math.abs(s.Vp) < 1e-9 && s.mod > 0.01,
      ],
      [
        'Pon una carga de 4 nC a la izquierda y 1 nC a la derecha, separadas 6 metros, y busca el punto de campo cero.',
        'Más cerca de la pequeña: a la mitad de distancia que de la grande.',
        'A 4 m de la grande y a 2 m de la pequeña: 4 : 16 = 1 : 4.',
        s => s.a === 4 && s.b === 1 && s.d === 6 && !s.en && s.mod < 1e-6,
      ],
      [
        'Mira el potencial de una sola carga y consigue un punto a 9 voltios.',
        'Pon una de las dos a cero. V = 9·q : r, con q en nC y r en metros.',
        'Todos los puntos a esa distancia forman una circunferencia equipotencial.',
        s => s.q.length === 1 && !s.en && s.l === 0 && Math.abs(s.Vp - 9) < 0.01,
      ],
    ],
  },
};
