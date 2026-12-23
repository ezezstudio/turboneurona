import { TINTA, GRIS, AZUL, NARANJA, rect, circ, camino, poli, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const mcd = (a, b) => (b ? mcd(b, a % b) : a);

export default {
  titulo: 'Construir con compás',
  curso: '1.º y 2.º',
  texto: 'Reparte una circunferencia y dibuja polígonos y estrellas.',
  cursos: {
    1: [
      'Con regla y compás se pueden construir figuras exactas. Si llevas el radio sobre la circunferencia, cabe justo seis veces: así sale el hexágono.',
      'Uniendo un punto sí y otro no del hexágono sale un triángulo equilátero.',
    ],
    2: [
      'Un polígono estrellado se hace uniendo los puntos con un salto fijo. Para que salga de un solo trazo, el salto y el número de puntos no pueden tener divisores comunes.',
      'Con 5 puntos y salto 2 sale el pentagrama. Con 6 y salto 2, dos triángulos sueltos.',
    ],
    mas2: [
      [
        'No todos se pueden',
        'El heptágono no se puede construir de forma exacta con regla y compás. Gauss demostró a los 19 años que el de 17 lados, sí.',
      ],
      ['Rosetones y azulejos', 'La estrella de ocho puntas es la base de mucha decoración andalusí.'],
    ],
  },
  lab: {
    pestana: 'La figura',
    inicio: { n: 6, k: 0, a: 1 },
    muestra: { n: 8, k: 3 },
    mandos: [
      ['n', 'Puntos en la circunferencia', 3, 12, 1, ''],
      ['k', 'Une saltando de', 0, 5, 1, v => (v ? `${v} en ${v}` : 'sin unir')],
      {
        id: 'a',
        nombre: 'Arcos de compás',
        opciones: [
          [1, 'Se ven'],
          [0, 'Se borran'],
        ],
      },
    ],
    calcula(E) {
      const k = E.k && 2 * E.k < E.n ? E.k : 0,
        g = k ? mcd(E.n, k) : 0;
      return { ok: k, g, tipo: !k ? 'nada' : k === 1 ? 'polígono' : g === 1 ? 'estrella' : 'varias figuras' };
    },
    etiqueta: s => `Circunferencia dividida en ${s.n} partes, ${s.tipo}`,
    dibuja(s) {
      const R = 195,
        X = 320,
        Y = 240,
        P = i => {
          const a = (i / s.n) * 2 * Math.PI - Math.PI / 2;
          return [X + R * Math.cos(a), Y + R * Math.sin(a)];
        },
        L = 2 * R * Math.sin(Math.PI / s.n),
        C = ['#0369a1', '#dc2626', '#15803d', '#7c3aed', '#d97706'],
        o = Array.from({ length: s.n }, (_, i) => P(i));
      return (
        rect(0, 0, 960, 480, '#fffdf5') +
        circ(X, Y, R, 'none', { trazo: GRIS, g: 2.5 }) +
        circ(X, Y, 4, TINTA) +
        (s.a
          ? o
              .map((p, i) => {
                const q = Math.atan2(o[(i + 1) % s.n][1] - p[1], o[(i + 1) % s.n][0] - p[0]),
                  f = d => `${(p[0] + L * Math.cos(q + d)).toFixed(1)} ${(p[1] + L * Math.sin(q + d)).toFixed(1)}`;
                return camino(`M${f(-0.16)}A${L} ${L} 0 0 1 ${f(0.16)}`, 'none', { trazo: NARANJA, g: 2.5 });
              })
              .join('')
          : '') +
        (s.ok
          ? serie(s.g, j => {
              const v = [];
              for (let i = j, c = 0; c < s.n / s.g; c++, i = (i + s.ok) % s.n) v.push(o[i]);
              return poli(v, s.ok === 1 ? '#bae6fd' : 'none', { trazo: C[j], g: 5 });
            })
          : '') +
        o
          .map((p, i) => circ(...p, 7, TINTA) + texto(i + 1, X + (p[0] - X) * 1.12, Y + (p[1] - Y) * 1.12 + 6, 19))
          .join('') +
        texto(`${numero(360 / s.n, 1)}° cada parte`, 760, 130, 26) +
        texto(`abertura: ${numero(L / R, 3)} × radio`, 760, 180, 23, '#b45309') +
        texto(
          {
            nada: 'Une los puntos',
            polígono: 'Polígono regular',
            estrella: 'Estrella de un trazo',
            'varias figuras': `${s.g} figuras cruzadas`,
          }[s.tipo],
          760,
          290,
          28,
          AZUL,
        )
      );
    },
    nota: 'La abertura es lo que hay que abrir el compás para ir de un punto al siguiente.',
    dice: s => (s.k && !s.ok ? 'Ese salto pasa de la mitad: no dibuja nada nuevo. Baja el salto.' : ''),
    panel: s => ({
      datos: [
        ['Ángulo central', `${numero(360 / s.n, 1)}°`],
        ['Figuras', s.ok ? s.g : '—'],
      ],
      texto:
        s.tipo === 'estrella'
          ? `${s.n} y ${s.ok} no tienen divisores comunes: sale de un solo trazo.`
          : s.tipo === 'varias figuras'
            ? `${s.n} y ${s.ok} se pueden dividir entre ${s.g}: salen ${s.g} figuras sueltas.`
            : 'Lleva el compás de punto en punto hasta cerrar.',
    }),
    misiones: [
      [
        'Dibuja un hexágono y fíjate en la abertura del compás.',
        'Une cada punto con el siguiente.',
        'Es justo el radio: 1. Por eso es el más fácil de construir.',
        s => s.n === 6 && s.ok === 1,
      ],
      [
        'Dibuja la estrella de cinco puntas.',
        'Une un punto sí y otro no.',
        'Es el pentagrama, el símbolo de los pitagóricos.',
        s => s.n === 5 && s.ok === 2,
      ],
      [
        'Dibuja la estrella andalusí de dos cuadrados cruzados.',
        'Ocho puntos. ¿Qué salto da un cuadrado?',
        'De 2 en 2: dos cuadrados girados 45 grados.',
        s => s.n === 8 && s.ok === 2,
      ],
      [
        'Dibuja una estrella de un solo trazo con más de 8 puntas.',
        'Que no tengan divisores comunes.',
        'Por ejemplo, 9 y 4, u 11 y 5.',
        s => s.n > 8 && s.tipo === 'estrella',
      ],
      [
        'Haz cuatro triángulos cruzados.',
        'Cuatro por tres son doce puntos.',
        'De 4 en 4: el máximo común divisor es 4.',
        s => s.n === 12 && s.ok === 4,
      ],
    ],
  },
};
