/* Un recortable es un árbol de caras planas: cada una cuelga de otra por una
   arista (dos puntos) y se dobla `giro` radianes sobre ella al plegarse. */
const TAU = 2 * Math.PI;
const poligono = (n, p, q) => {
  /* polígono regular a la derecha de la arista p-q */
  const o = [p, q];
  let [x, y] = q,
    a = Math.atan2(q[1] - p[1], q[0] - p[0]);
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
  for (let i = 2; i < n; i++) {
    a -= TAU / n;
    x += l * Math.cos(a);
    y += l * Math.sin(a);
    o.push([x, y]);
  }
  return o;
};
function prisma(n, l, h, curvo) {
  const m = Math.floor((n - 1) / 2),
    caras = [],
    X = i => (i - m) * l;
  const tira = i => [
    [X(i), 0],
    [X(i + 1), 0],
    [X(i + 1), h],
    [X(i), h],
  ];
  caras.push({ p: tira(m), lado: true });
  for (let i = m + 1, de = 0; i < n; i++) {
    caras.push({
      p: tira(i),
      de,
      eje: [
        [X(i), 0],
        [X(i), h],
      ],
      giro: TAU / n,
      lado: true,
    });
    de = caras.length - 1;
  }
  for (let i = m - 1, de = 0; i >= 0; i--) {
    caras.push({
      p: tira(i),
      de,
      eje: [
        [X(i + 1), 0],
        [X(i + 1), h],
      ],
      giro: TAU / n,
      lado: true,
    });
    de = caras.length - 1;
  }
  caras.push({
    p: poligono(n, [X(m), 0], [X(m + 1), 0]),
    de: 0,
    eje: [
      [X(m), 0],
      [X(m + 1), 0],
    ],
    giro: TAU / 4,
  });
  caras.push({
    p: poligono(n, [X(m + 1), h], [X(m), h]),
    de: 0,
    eje: [
      [X(m), h],
      [X(m + 1), h],
    ],
    giro: TAU / 4,
  });
  return { caras, curvo };
}
function piramide(n, l, h, curvo) {
  const ap = l / 2 / Math.tan(Math.PI / n),
    alt = Math.hypot(ap, h),
    pie = Math.acos(-ap / alt),
    caras = [];
  if (!curvo) {
    const b = poligono(n, [0, 0], [l, 0]);
    caras.push({ p: b });
    b.forEach((p, i) => {
      const q = b[(i + 1) % n],
        dx = (q[0] - p[0]) / l,
        dy = (q[1] - p[1]) / l;
      caras.push({
        p: [p, q, [(p[0] + q[0]) / 2 - dy * alt, (p[1] + q[1]) / 2 + dx * alt]],
        de: 0,
        eje: [p, q],
        giro: pie,
        lado: true,
      });
    });
    return { caras };
  }
  const R = Math.hypot(alt, l / 2),
    a = 2 * Math.asin(l / 2 / R),
    m = Math.floor(n / 2),
    P = i => [R * Math.cos((i - m) * a - TAU / 4 - a / 2), R * Math.sin((i - m) * a - TAU / 4 - a / 2)];
  const giro = Math.acos((h * h * Math.cos(TAU / n) + ap * ap) / (alt * alt));
  caras.push({ p: [[0, 0], P(m), P(m + 1)], lado: true });
  for (let i = m + 1, de = 0; i < n; i++) {
    caras.push({ p: [[0, 0], P(i), P(i + 1)], de, eje: [[0, 0], P(i)], giro, lado: true });
    de = caras.length - 1;
  }
  for (let i = m - 1, de = 0; i >= 0; i--) {
    caras.push({ p: [[0, 0], P(i), P(i + 1)], de, eje: [[0, 0], P(i + 1)], giro, lado: true });
    de = caras.length - 1;
  }
  caras.push({ p: poligono(n, P(m), P(m + 1)), de: 0, eje: [P(m), P(m + 1)], giro: pie });
  return { caras, curvo };
}
export const CUERPOS = [
  {
    id: 'cubo',
    nombre: 'Cubo',
    ...prisma(4, 2, 2),
    c: 6,
    v: 8,
    a: 12,
    texto: 'Sus 6 caras son cuadrados iguales. Un dado es un cubo.',
  },
  {
    id: 'prisma4',
    nombre: 'Prisma cuadrangular',
    ...prisma(4, 1.6, 3.2),
    c: 6,
    v: 8,
    a: 12,
    texto: 'Tiene dos bases iguales y las demás caras son rectángulos, como una caja de zapatos.',
  },
  {
    id: 'prisma3',
    nombre: 'Prisma triangular',
    ...prisma(3, 2, 3),
    c: 5,
    v: 6,
    a: 9,
    texto: 'Las bases son triángulos, como en una tienda de campaña.',
  },
  {
    id: 'piramide4',
    nombre: 'Pirámide cuadrangular',
    ...piramide(4, 2.4, 2.2),
    c: 5,
    v: 5,
    a: 8,
    texto: 'Una base y triángulos que se juntan en un punto, como las pirámides de Egipto.',
  },
  {
    id: 'piramide3',
    nombre: 'Pirámide triangular',
    ...piramide(3, 2.6, 2.6 * Math.sqrt(2 / 3)),
    c: 4,
    v: 4,
    a: 6,
    texto: 'Esta es un tetraedro: sus 4 caras son triángulos iguales.',
  },
  {
    id: 'cilindro',
    nombre: 'Cilindro',
    ...prisma(32, (2 * Math.PI * 0.9) / 32, 2.6, true),
    curva: 'Rectángulo y 2 círculos',
    texto: 'Tiene dos bases redondas y una superficie curva. Al desplegarla sale un rectángulo.',
  },
  {
    id: 'cono',
    nombre: 'Cono',
    ...piramide(32, (2 * Math.PI) / 32, 2.4, true),
    curva: 'Trozo de círculo y 1 círculo',
    texto: 'Una base redonda y una punta, como un cucurucho.',
  },
];

/* Puntos en el espacio de cada cara, con el recortable plegado en la parte t (0 a 1) */
export function pliega({ caras }, t) {
  const M = [];
  return caras.map((c, k) => {
    const mover = p => [p[0], p[1], 0];
    if (c.de === undefined) M[k] = v => v;
    else {
      const [p, q] = c.eje,
        l = Math.hypot(q[0] - p[0], q[1] - p[1]),
        d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
      const cx = c.p.reduce((a, v) => a + v[0], 0) / c.p.length - p[0],
        cy = c.p.reduce((a, v) => a + v[1], 0) / c.p.length - p[1];
      const a = c.giro * t * Math.sign(d[0] * cy - d[1] * cx),
        C = Math.cos(a),
        S = Math.sin(a),
        madre = M[c.de];
      /* Giro alrededor de la arista (fórmula de Rodrigues) */
      M[k] = v => {
        const x = v[0] - p[0],
          y = v[1] - p[1],
          z = v[2],
          e = (d[0] * x + d[1] * y) * (1 - C);
        return madre([
          p[0] + x * C + d[1] * z * S + d[0] * e,
          p[1] + y * C - d[0] * z * S + d[1] * e,
          z * C + (d[0] * y - d[1] * x) * S,
        ]);
      };
    }
    return c.p.map(p => M[k](mover(p)));
  });
}
