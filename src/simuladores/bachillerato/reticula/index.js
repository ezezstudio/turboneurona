import { TINTA, GRIS, AZUL, VERDE, NARANJA, rect, circ, poli, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const PI = {
  i: ['Imagen', 0.85, w => w],
  t: ['Título', 0.75, w => Math.max(1, Math.round(w / 3))],
  x: ['Texto', 0.3, () => 2],
};
const caj = (E, k) => {
  const w = Math.min(E[`${k}w`], 6 - E[`${k}x`]),
    h = Math.min(PI[k][2](w), 9 - E[`${k}y`]);
  return [E[`${k}x`], E[`${k}y`], w, h];
};

export default {
  titulo: 'Composición y retícula',
  curso: '1.º y 2.º',
  texto: 'Coloca un cartel sobre una retícula y busca el equilibrio.',
  cursos: {
    1: [
      'Una retícula divide la página en columnas y filas. No se ve en el resultado, pero ordena: los elementos que comparten un borde parecen relacionados.',
      'Equilibrio no quiere decir simetría. Un elemento grande y oscuro pesa más, y se compensa con espacio o con algo pequeño más lejos del centro.',
      'La jerarquía dice qué se lee primero: lo más grande, lo más arriba o lo que más contrasta.',
    ],
    2: [
      'El espacio en blanco no está vacío: separa, da aire y dirige la mirada.',
      'Las leyes de la Gestalt explican por qué funciona: agrupamos lo que está cerca, lo que se parece y lo que está alineado.',
      'La regla de los tercios coloca lo importante cerca de los puntos donde se cortan las líneas que dividen la página en tres.',
    ],
    mas1: [
      [
        'La escuela suiza',
        'En los años cincuenta, diseñadores como Josef Müller-Brockmann hicieron de la retícula su herramienta principal.',
      ],
    ],
    mas2: [
      [
        'Romper la retícula',
        'Primero se aprende a usarla. Después, saltársela en un solo punto llama mucho la atención.',
      ],
      [
        'La Bauhaus',
        'La escuela alemana, de 1919 a 1933, unió arte, artesanía e industria. De ella viene mucho del diseño actual.',
      ],
    ],
  },
  lab: {
    pestana: 'El cartel',
    inicio: { e: 'i', ix: 0, iy: 4, iw: 2, tx: 3, ty: 1, tw: 2, xx: 1, xy: 7, xw: 2, g: 1 },
    muestra: { ix: 2, iy: 0, iw: 4, tx: 0, ty: 5, tw: 6, xx: 0, xy: 7, xw: 3 },
    titular: { id: 'e', nombre: 'Elemento', opciones: Object.entries(PI).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ...Object.keys(PI).flatMap(k => [
        [`${k}x`, 'Columna', 0, 5, 1, v => String(v + 1), s => s.e === k],
        [`${k}y`, 'Fila', 0, 8, 1, v => String(v + 1), s => s.e === k],
        [`${k}w`, 'Ancho', 1, 6, 1, 'columnas', s => s.e === k],
      ]),
      {
        id: 'g',
        nombre: 'Retícula',
        opciones: [
          [1, 'Se ve'],
          [0, 'No se ve'],
        ],
      },
    ],
    toca(E, x, y) {
      for (const k of ['x', 't', 'i']) {
        const [a, b, w, h] = caj(E, k),
          X = (x - 90) / 48,
          Y = (y - 24) / 48;
        if (X >= a && X <= a + w && Y >= b && Y <= b + h) {
          E.e = k;
          return [k, X - a, Y - b];
        }
      }
    },
    mueve(E, p, x, y) {
      const [k, a, b] = p,
        w = E[`${k}w`];
      E[`${k}x`] = Math.max(0, Math.min(6 - w, Math.round((x - 90) / 48 - a)));
      E[`${k}y`] = Math.max(0, Math.min(9 - PI[k][2](w), Math.round((y - 24) / 48 - b)));
    },
    calcula(E) {
      const C = Object.fromEntries(Object.keys(PI).map(k => [k, caj(E, k)]));
      let P = 0,
        X = 0,
        Y = 0,
        ar = 0;
      for (const k in C) {
        const [a, b, w, h] = C[k],
          p = w * h * PI[k][1];
        P += p;
        X += p * (a + w / 2);
        Y += p * (b + h / 2);
        ar += w * h;
      }
      const q = Object.values(C),
        pi = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3],
        so = pi(q[0], q[1]) || pi(q[0], q[2]) || pi(q[1], q[2]),
        co = f => {
          let m = 0;
          for (const a of q) m = Math.max(m, q.filter(b => f(b) === f(a)).length);
          return m;
        };
      const cx = X / P,
        cy = Y / P;
      return {
        C,
        cx,
        cy,
        des: Math.hypot(cx - 3, cy - 4.5),
        so,
        ali: Math.max(
          co(b => b[0]),
          co(b => b[0] + b[2]),
        ),
        bl: Math.max(0, 1 - ar / 54) * 100,
        sim: q.every(b => b[0] + b[2] / 2 === 3),
        jer: C.t[2] > C.x[2] && C.t[1] < C.x[1],
      };
    },
    etiqueta: s => `Desequilibrio ${numero(s.des, 1)}, ${numero(s.bl, 0)} % de espacio libre`,
    dibuja(s) {
      const X = v => 90 + v * 48,
        Y = v => 24 + v * 48,
        [ia, ib, iw, ih] = s.C.i,
        [ta, tb, tw, th] = s.C.t,
        [xa, xb, xw, xh] = s.C.x,
        b = k => {
          const [a, c, w, h] = s.C[k];
          return s.g
            ? rect(X(a), Y(c), w * 48, h * 48, 'none', { trazo: s.e === k ? AZUL : '#94a3b8', g: s.e === k ? 5 : 1.5 })
            : '';
        };
      const ok = (t, v, y) =>
        texto(v ? '✓' : '–', 500, y, 30, v ? VERDE : GRIS) + texto(t, 526, y, 24, v ? TINTA : GRIS, 'start');
      return (
        rect(0, 0, 960, 480, '#e2e8f0') +
        rect(X(0), Y(0), 288, 432, '#fffbeb') +
        (s.g
          ? serie(5, i => segmento(X(i + 1), Y(0), X(i + 1), Y(9), '#7dd3fc', 1.5)) +
            serie(8, i => segmento(X(0), Y(i + 1), X(6), Y(i + 1), '#7dd3fc', 1))
          : '') +
        rect(X(ia), Y(ib), iw * 48, ih * 48, '#1e3a8a') +
        `<svg x="${X(ia)}" y="${Y(ib)}" width="${iw * 48}" height="${ih * 48}" viewBox="0 0 100 ${(100 * ih) / iw}">${circ(68, 34, 17, '#fbbf24')}${poli(
          [
            [0, 100],
            [36, 46],
            [62, 82],
            [76, 66],
            [100, 100],
          ],
          '#0f172a',
        )}</svg>` +
        (() => {
          const z = Math.min(th * 48 * 0.8, (tw * 48) / 3.1);
          return texto('JAZZ', X(ta) + (tw * 48) / 2, Y(tb) + th * 24 + z * 0.36, z, '#b91c1c');
        })() +
        serie(xh * 3 - 1, i =>
          rect(X(xa) + 3, Y(xb) + 7 + i * 16, (xw * 48 - 6) * (i % 3 === 2 ? 0.7 : 1), 6, '#475569'),
        ) +
        b('i') +
        b('t') +
        b('x') +
        (s.g
          ? circ(X(3), Y(4.5), 9, 'none', { trazo: VERDE, g: 3 }) +
            circ(X(s.cx), Y(s.cy), 9, s.des < 0.6 ? VERDE : NARANJA, { trazo: '#fff', g: 2 })
          : '') +
        ok('nada se pisa', !s.so, 90) +
        ok('los tres comparten un borde', s.ali === 3, 146) +
        ok('el peso está centrado', s.des < 0.6, 202) +
        ok('el título manda sobre el texto', s.jer, 258) +
        ok('hay aire: 40 % o más', s.bl >= 40, 314) +
        texto('punto lleno: centro de peso visual', 500, 404, 19, GRIS, 'start') +
        texto('círculo: centro del cartel', 500, 434, 19, GRIS, 'start')
      );
    },
    nota: 'Arrastra los elementos o usa los mandos. El peso visual es una estimación: área por oscuridad.',
    panel: s => ({
      datos: [
        ['Desvío del centro', numero(s.des, 1)],
        ['Elementos alineados', s.ali],
        ['Espacio libre', `${numero(s.bl, 0)} %`],
      ],
    }),
    misiones: [
      [
        'Alinea los tres elementos por un mismo borde, sin que se pisen.',
        'El borde izquierdo o el derecho.',
        'El ojo encuentra la línea aunque no esté dibujada.',
        s => s.ali === 3 && !s.so,
      ],
      [
        'Consigue un cartel equilibrado sin que sea simétrico ni se pise nada.',
        'Lleva el punto lleno al centro. No centres los elementos.',
        'Es un equilibrio dinámico: tiene más vida que el simétrico.',
        s => s.des < 0.6 && !s.sim && !s.so,
      ],
      [
        'Haz una composición con mucho aire: 75 % libre o más, y el título por encima del texto y más ancho que él.',
        'Todo pequeño, pero el título algo mayor.',
        'El vacío hace que lo poco que hay importe más.',
        s => s.bl >= 75 && s.jer && !s.so,
      ],
      [
        'Cumple las cinco condiciones a la vez.',
        'Empieza por una imagen de 4 columnas y muévela en vertical para equilibrar.',
        'Ya tienes un cartel que funciona. Ahora, atrévete a romper una regla a propósito.',
        s => !s.so && s.ali === 3 && s.des < 0.6 && s.jer && s.bl >= 40,
      ],
    ],
  },
};
