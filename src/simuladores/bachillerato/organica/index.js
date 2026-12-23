import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, circ, texto, serie, segmento } from '../../../motor/trazos.js';

const PR = ['', 'met', 'et', 'prop', 'but', 'pent', 'hex', 'hept', 'oct'];
const GR = {
  no: ['Ninguno', ''],
  oh: ['Alcohol, –OH', 'ol'],
  cho: ['Aldehído, –CHO', 'al'],
  co: ['Cetona, –CO–', 'ona'],
  cooh: ['Ácido, –COOH', 'oico'],
  nh: ['Amina, –NH₂', 'amina'],
};
const ok = E => {
  const p = E.g === 'co' ? E.p > 1 && E.p < E.n : true,
    d =
      E.i === 0 ||
      (E.n > 1 &&
        E.d < E.n &&
        !(E.g === 'cho' || E.g === 'cooh' ? E.d === 1 : E.g === 'co' && (E.d === E.p || E.d === E.p - 1)) &&
        !(E.g === 'oh' && (E.d === E.p || E.d === E.p - 1)) &&
        !(E.g === 'nh' && (E.d === E.p || E.d === E.p - 1)));
  const r =
    !E.r ||
    (E.r > 1 && E.r < E.n && !(E.i === 2 && (E.r === E.d || E.r === E.d + 1)) && !(E.r === E.p && E.g === 'co'));
  return p && d && r && !(E.g !== 'no' && E.p > E.n);
};
const nombra = E => {
  const { n, g, i } = E,
    term = g === 'cho' || g === 'cooh',
    v = m => {
      const f = x => (m ? n + 1 - x : x);
      return { p: term ? 1 : f(E.p), d: i ? (m ? n - E.d : E.d) : 0, r: E.r ? f(E.r) : 0 };
    },
    A = v(false),
    B = v(true),
    c = term
      ? A
      : (() => {
          const k = x => [g !== 'no' ? x.p : 0, x.d, x.r];
          const a = k(A),
            b = k(B);
          for (let j = 0; j < 3; j++) if (a[j] !== b[j]) return a[j] < b[j] ? A : B;
          return A;
        })();
  const suf = GR[g][1],
    loc = g === 'no' || term || n < 3 ? '' : `-${c.p}-`,
    ins = i
      ? (n > 2 || (g !== 'no' && n > 2) ? (n > 3 || g !== 'no' ? `-${c.d}-` : '') : '') + (i === 1 ? 'en' : 'in')
      : 'an';
  const o = (i && n > 3) || (i && g !== 'no' && n > 2),
    base = PR[n] + ins + (g === 'no' ? 'o' : `${loc}${suf}`);
  let r = c.r ? (n > 3 || g !== 'no' ? `${c.r}-metil` : 'metil') : '';
  return `${g === 'cooh' ? 'ácido ' : ''}${r}${base}`.replace(/--/g, '-').replace(/i(?=ino|in)/, 'i') + (o ? '' : '');
};

export default {
  titulo: 'Química orgánica',
  curso: '1.º',
  texto: 'Monta cadenas y grupos funcionales y ponles nombre.',
  cursos: {
    1: [
      'El carbono forma cuatro enlaces y se une consigo mismo en cadenas. De ahí salen millones de compuestos. Los hidrocarburos solo tienen carbono e hidrógeno: alcanos (enlaces simples), alquenos (un doble) y alquinos (un triple).',
      'Un grupo funcional es el conjunto de átomos que da a la molécula su comportamiento: alcohol, aldehído, cetona, ácido, amina…',
      'Para nombrarlos: el prefijo dice los carbonos (met-, et-, prop-, but-, pent-…), el centro, el tipo de enlace (-an-, -en-, -in-) y el final, el grupo. Los números, llamados localizadores, tienen que ser los más bajos posibles; primero manda el grupo funcional.',
    ],
    mas1: [
      [
        'En tu casa',
        'El metano es el gas natural. El butano, el de la bombona. El etanol, el alcohol del vino y del gel. El ácido etanoico, el vinagre. La propanona, la acetona del quitaesmalte.',
      ],
      [
        'Series homólogas',
        'Las moléculas con el mismo grupo se comportan de forma parecida. Al crecer la cadena, sube el punto de ebullición.',
      ],
    ],
  },
  lab: {
    pestana: 'La molécula',
    inicio: { n: 3, g: 'no', p: 1, i: 0, d: 1, r: 0 },
    muestra: { n: 4, g: 'oh', p: 2 },
    mandos: [
      ['n', 'Carbonos de la cadena', 1, 8, 1, ''],
      { id: 'g', nombre: 'Grupo funcional', opciones: Object.entries(GR).map(([k, v]) => [k, v[0]]) },
      ['p', 'Carbono del grupo', 1, 8, 1, '', s => 'oh co nh'.split(' ').includes(s.g)],
      {
        id: 'i',
        nombre: 'Enlace',
        opciones: [
          [0, 'Simples'],
          [1, 'Un doble'],
          [2, 'Un triple'],
        ],
      },
      ['d', 'El doble o triple sale del carbono', 1, 7, 1, '', s => s.i > 0],
      ['r', 'Rama de metilo en el carbono', 0, 7, 1, v => v || 'sin rama'],
    ],
    calcula(E) {
      const v = ok(E);
      if (!v) return { v, nom: 'No es posible' };
      const c = Array.from({ length: E.n }, (_, k) => {
        const j = k + 1;
        let e = (j > 1) + (j < E.n);
        if (E.i && (j === E.d || j === E.d + 1)) e += E.i;
        if (E.r === j) e++;
        const pon = E.g === 'cho' || E.g === 'cooh' ? j === 1 : E.g !== 'no' && j === E.p;
        if (pon) e += { oh: 1, nh: 1, co: 2, cho: 2, cooh: 3 }[E.g];
        return { h: 4 - e, pon };
      });
      const mal = c.some(x => x.h < 0);
      const H = c.reduce((t, x) => t + x.h, 0) + (E.r ? 3 : 0) + { no: 0, oh: 1, nh: 2, co: 0, cho: 0, cooh: 1 }[E.g],
        C = E.n + (E.r ? 1 : 0),
        s = n => (n === 1 ? '' : String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])),
        O = { no: '', oh: 'O', co: 'O', cho: 'O', cooh: 'O₂', nh: 'N' }[E.g];
      return mal ? { v: false, nom: 'No es posible' } : { v, c, nom: nombra(E), fo: `C${s(C)}H${s(H)}${O}`, C, H };
    },
    etiqueta: s => (s.v ? `${s.nom}, ${s.fo}` : 'Esa combinación no es posible'),
    dibuja(s) {
      if (!s.v)
        return (
          rect(0, 0, 960, 480, '#f8fafc') +
          texto('Esta molécula no puede existir', 480, 200, 34, ROJO) +
          texto('Algún carbono tendría más de cuatro enlaces,', 480, 260, 24, GRIS) +
          texto('o el grupo no cabe en esa posición.', 480, 292, 24, GRIS)
        );
      const D = Math.min(130, 760 / Math.max(1, s.n)),
        x0 = 480 - (D * (s.n - 1)) / 2,
        X = k => x0 + k * D,
        y = 250,
        sb = n => (n === 0 ? '' : n === 1 ? 'H' : `H${'₀₁₂₃₄'[n]}`),
        enl = (x1, y1, x2, y2, n) => {
          const L = Math.hypot(x2 - x1, y2 - y1),
            u = [-(y2 - y1) / L, (x2 - x1) / L];
          return serie(n, i => {
            const o = (i - (n - 1) / 2) * 9;
            return segmento(x1 + u[0] * o, y1 + u[1] * o, x2 + u[0] * o, y2 + u[1] * o, TINTA, 4);
          });
        };
      const at = (x, yy, t, c) =>
        circ(x, yy, 29, '#fff', { trazo: c, g: 4 }) + texto(t, x, yy + 8, t.length > 2 ? 19 : 24, c);
      let e = '',
        a = '';
      s.c.forEach((c, k) => {
        const j = k + 1;
        if (j < s.n) e += enl(X(k), y, X(k + 1), y, s.i && j === s.d ? s.i + 1 : 1);
        if (s.r === j) {
          e += enl(X(k), y, X(k), y + 100, 1);
          a += at(X(k), y + 100, 'CH₃', '#475569');
        }
        if (c.pon) {
          if (s.g === 'oh' || s.g === 'nh') {
            e += enl(X(k), y, X(k), y - 100, 1);
            a += at(X(k), y - 100, s.g === 'oh' ? 'OH' : 'NH₂', s.g === 'oh' ? ROJO : AZUL);
          }
          if (s.g === 'co') {
            e += enl(X(k), y, X(k), y - 100, 2);
            a += at(X(k), y - 100, 'O', ROJO);
          }
          if (s.g === 'cho') {
            e += enl(X(k), y, X(k), y - 100, 2);
            a += at(X(k), y - 100, 'O', ROJO);
          }
          if (s.g === 'cooh') {
            e += enl(X(k), y, X(k) - 62, y - 82, 2) + enl(X(k), y, X(k) - 62, y + 82, 1);
            a += at(X(k) - 62, y - 82, 'O', ROJO) + at(X(k) - 62, y + 82, 'OH', ROJO);
          }
        }
        a += at(X(k), y, `C${sb(c.h)}`, TINTA);
      });
      return (
        rect(0, 0, 960, 480, '#f8fafc') + e + a + texto(s.nom, 480, 62, 38, VERDE) + texto(s.fo, 480, 440, 32, AZUL)
      );
    },
    nota: 'Se usan los nombres actuales de la IUPAC, con el número delante del final: propan-2-ol. En los aldehídos y ácidos, el grupo va siempre en el carbono 1.',
    panel: s => ({
      lema: s.v ? s.nom[0].toUpperCase() + s.nom.slice(1) : 'No es posible',
      datos: s.v
        ? [
            ['Fórmula molecular', s.fo],
            ['Carbonos', s.C],
            ['Hidrógenos', s.H],
          ]
        : undefined,
      texto: s.v ? 'Cada carbono tiene cuatro enlaces: los hidrógenos rellenan los que faltan.' : '',
    }),
    misiones: [
      [
        'Monta el gas de la bombona: butano.',
        'Cuatro carbonos y enlaces simples.',
        'C₄H₁₀.',
        s => s.v && s.nom === 'butano',
      ],
      [
        'Monta el ácido del vinagre: ácido etanoico.',
        'Dos carbonos.',
        'CH₃–COOH, que se llama también ácido acético.',
        s => s.v && s.nom === 'ácido etanoico',
      ],
      [
        'Monta la acetona: propanona.',
        'El grupo va en el carbono de en medio.',
        'En la lista sale como propan-2-ona. Es la única posición posible, así que el 2 se puede callar.',
        s => s.v && s.n === 3 && s.g === 'co' && !s.i && !s.r,
      ],
      [
        'Monta un alqueno de fórmula C₄H₈ con una rama.',
        'Tres carbonos en la cadena y uno en la rama.',
        'Metilpropeno, un isómero del buteno.',
        s => s.v && s.i === 1 && s.r > 0 && s.fo === 'C₄H₈',
      ],
      [
        'Monta butan-2-ol y luego comprueba que con el grupo en el carbono 3 el nombre no cambia.',
        'Ponlo en el 3.',
        'Se empieza a contar por el lado que da el número más bajo.',
        s => s.v && s.nom === 'butan-2-ol' && s.p === 3,
      ],
    ],
  },
};
