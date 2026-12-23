import { GRIS, VERDE, ROJO, NARANJA, rect, linea, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const comb = (n, k) => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
};

export default {
  titulo: 'La distribución binomial',
  curso: '1.º y 2.º',
  texto: 'Repite un experimento y compara con la curva normal.',
  cursos: {
    1: [
      'Un experimento es binomial si se repite n veces de forma independiente y cada vez solo hay dos resultados, éxito o fracaso, con la misma probabilidad p.',
      'La probabilidad de tener k éxitos es P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ. El número combinatorio cuenta en cuántos órdenes pueden salir.',
    ],
    2: [
      'Su media es μ = n·p y su desviación típica, σ = √(n·p·q), con q = 1 − p.',
      'Si n es grande y ni n·p ni n·q bajan de 5, se parece mucho a la normal N(np, √npq). Al pasar de discreta a continua se aplica la corrección de Yates: P(X = k) se cambia por el área entre k − 0,5 y k + 0,5.',
    ],
    mas1: [['Al menos uno', 'Es más fácil calcular lo contrario: P(X ≥ 1) = 1 − P(X = 0).']],
    mas2: [
      [
        'La máquina de Galton',
        'Una bola que cae y rebota a izquierda o a derecha en cada clavo sigue una binomial. Con muchas bolas se dibuja la campana.',
      ],
    ],
  },
  lab: {
    pestana: 'El experimento',
    inicio: { n: 10, p: 50, a: 5, b: 5, c: 0 },
    muestra: { n: 16, a: 6, b: 9, c: 1 },
    mandos: [
      ['n', 'Repeticiones, n', 1, 50, 1, ''],
      ['p', 'Probabilidad de éxito, p', 0, 100, 5, '%'],
      ['a', 'Desde k', 0, 50, 1, 'éxitos'],
      ['b', 'Hasta k', 0, 50, 1, 'éxitos'],
      {
        id: 'c',
        nombre: 'Curva normal',
        opciones: [
          [0, 'Oculta'],
          [1, 'Visible'],
        ],
      },
    ],
    calcula(E) {
      const p = E.p / 100,
        P = Array.from({ length: E.n + 1 }, (_, k) => comb(E.n, k) * p ** k * (1 - p) ** (E.n - k)),
        m = E.n * p,
        s = Math.sqrt(m * (1 - p));
      return {
        P,
        mu: m,
        sd: s,
        pr: P.reduce((t, q, k) => (k >= E.a && k <= E.b ? t + q : t), 0),
        vale: m >= 5 && E.n - m >= 5,
      };
    },
    etiqueta: s => `Probabilidad de entre ${s.a} y ${s.b} éxitos: ${numero(s.pr, 4)}`,
    dibuja(s) {
      const w = 840 / (s.n + 1),
        M = Math.max(...s.P) * 1.12,
        X = k => 70 + (k + 0.5) * w,
        Y = v => 400 - (v / M) * 320,
        e = s.n > 25 ? 5 : s.n > 14 ? 2 : 1;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        segmento(60, 400, 920, 400, GRIS, 3) +
        s.P.map(
          (q, k) =>
            rect(X(k) - w * 0.46, Y(q), w * 0.92, 400 - Y(q), k >= s.a && k <= s.b ? NARANJA : '#7dd3fc') +
            (k % e ? '' : texto(k, X(k), 428, 19, GRIS)),
        ).join('') +
        (s.c && s.sd
          ? linea(
              Array.from({ length: 200 }, (_, i) => {
                const x = -0.5 + ((s.n + 1) * i) / 199;
                return [X(x), Y(Math.exp(-(((x - s.mu) / s.sd) ** 2) / 2) / s.sd / Math.sqrt(2 * Math.PI))];
              }),
              s.vale ? VERDE : ROJO,
              4,
            )
          : '') +
        texto('número de éxitos', 920, 460, 20, GRIS, 'end') +
        texto(`P = ${numero(s.pr, 4)}`, 910, 44, 36, '#c2410c', 'end') +
        (s.c
          ? texto(
              s.vale ? 'la normal sirve' : 'la normal no sirve: np o nq < 5',
              70,
              40,
              22,
              s.vale ? VERDE : ROJO,
              'start',
            )
          : '')
      );
    },
    panel: s => ({
      cifra: ['Probabilidad', `${numero(s.pr * 100, 2)} %`],
      datos: [
        ['Media, np', numero(s.mu, 2)],
        ['Desviación, √npq', numero(s.sd, 2)],
        ['Más probable', `${s.P.indexOf(Math.max(...s.P))} éxitos`],
      ],
    }),
    misiones: [
      [
        'Lanzas 10 veces una moneda. Calcula la probabilidad de sacar 7 caras o más.',
        'De 7 a 10.',
        'Cerca del 17 %: no es tan raro.',
        s => s.n === 10 && s.p === 50 && s.a === 7 && s.b >= 10,
      ],
      [
        'Un examen de 20 preguntas con 4 opciones, contestado al azar: ¿qué probabilidad hay de acertar 10 o más?',
        'p = 25 %.',
        'Solo un 1,4 %: hay que estudiar.',
        s => s.n === 20 && s.p === 25 && s.a === 10 && s.b >= 20,
      ],
      [
        'Consigue que la probabilidad de al menos un éxito pase del 95 % con p = 10 %.',
        'Sube n. El intervalo va de 1 a n.',
        'Hacen falta 29 repeticiones: 1 − 0,9²⁹.',
        s => s.p === 10 && s.a === 1 && s.b >= s.n && s.pr > 0.95,
      ],
      [
        'Con p = 10 %, encuentra una n con la que la normal ya sirva y muéstrala.',
        'np tiene que llegar a 5.',
        'n = 50: la campana se ajusta aunque p sea pequeña.',
        s => s.c === 1 && s.p === 10 && s.vale,
      ],
    ],
  },
};
