import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
const fr = (a, b, x, y, t = 44, c = TINTA) =>
  texto(a < 0 ? `−${-a}` : a, x, y - 8, t, c) +
  segmento(x - t * 0.7, y + 6, x + t * 0.7, y + 6, c, 4) +
  texto(b, x, y + t + 4, t, c);

export default {
  titulo: 'Operar con fracciones',
  curso: '1.º y 2.º',
  texto: 'Suma, resta y multiplica viendo los trozos.',
  cursos: {
    1: [
      'Para sumar o restar fracciones hacen falta trozos del mismo tamaño: el mismo denominador. Se busca el m.c.m. y se cambian las dos por fracciones equivalentes.',
      'Para multiplicar, se multiplican los numeradores y los denominadores: 2/3 de 4/5 son 8/15.',
    ],
    2: [
      'Dividir entre una fracción es multiplicar por su inversa: 1/2 : 1/4 = 1/2 × 4/1 = 2. En medio litro caben dos cuartos.',
      'Simplifica siempre el resultado dividiendo entre el máximo común divisor.',
    ],
    mas2: [
      [
        'Un orden',
        'Con varias operaciones, primero van los paréntesis, después multiplicaciones y divisiones, y al final sumas y restas. Igual que con los enteros.',
      ],
    ],
  },
  lab: {
    pestana: 'La cuenta',
    inicio: { o: '+', a: 1, b: 2, c: 1, d: 3 },
    muestra: { a: 2, b: 5 },
    titular: {
      id: 'o',
      nombre: 'Operación',
      opciones: [
        ['+', 'Sumar'],
        ['−', 'Restar'],
        ['×', 'Multiplicar'],
        [':', 'Dividir'],
      ],
    },
    mandos: [
      ['a', 'Numerador 1', 1, 8, 1, ''],
      ['b', 'Denominador 1', 2, 8, 1, ''],
      ['c', 'Numerador 2', 1, 8, 1, ''],
      ['d', 'Denominador 2', 2, 8, 1, ''],
    ],
    calcula(E) {
      const { a, b, c, d, o } = E,
        m = (b * d) / mcd(b, d);
      let n, D;
      if (o === '+' || o === '−') {
        D = m;
        n = (a * m) / b + ((o === '+' ? 1 : -1) * c * m) / d;
      } else if (o === '×') {
        n = a * c;
        D = b * d;
      } else {
        n = a * d;
        D = b * c;
      }
      const g = mcd(n, D) || 1;
      return { m, n, D, sn: n / g, sd: D / g };
    },
    etiqueta: s => `${s.a}/${s.b} ${s.o} ${s.c}/${s.d} = ${s.sn}/${s.sd}`,
    dibuja(s) {
      const barra = (n, d, y, color, div = d) => {
        const W = 400,
          X = 520;
        return serie(
          Math.max(1, Math.ceil(n / d)),
          k =>
            rect(X + k * 0, y + k * 26, W, 22, '#fff', { trazo: GRIS, g: 2 }) +
            rect(X, y + k * 26, W * Math.min(1, n / d - k), 22, color, { op: 0.85 }) +
            serie(div - 1, i =>
              segmento(X + ((i + 1) * W) / div, y + k * 26, X + ((i + 1) * W) / div, y + k * 26 + 22, '#fff', 2),
            ),
        );
      };
      const cab =
        fr(s.a, s.b, 60, 90, 44, AZUL) +
        texto(s.o === ':' ? ':' : s.o, 120, 112, 44) +
        fr(s.c, s.d, 180, 90, 44, NARANJA) +
        texto('=', 240, 110, 44) +
        fr(s.n, s.D, 310, 90) +
        (s.sd !== s.D ? texto('=', 372, 110, 44) + fr(s.sn, s.sd, 432, 90, 44, VERDE) : '');
      if (s.o === '×') {
        const L = 330,
          w = L / s.b,
          h = L / s.d;
        return (
          rect(0, 0, 960, 480, '#f8fafc') +
          cab +
          (s.a <= s.b && s.c <= s.d
            ? rect(560, 60, L, L, '#fff', { trazo: TINTA, g: 4 }) +
              rect(560, 60, w * s.a, L, AZUL, { op: 0.35 }) +
              rect(560, 60, L, h * s.c, NARANJA, { op: 0.35 }) +
              rect(560, 60, w * s.a, h * s.c, VERDE, { op: 0.6 }) +
              serie(s.b - 1, i => segmento(560 + (i + 1) * w, 60, 560 + (i + 1) * w, 390, GRIS, 2)) +
              serie(s.d - 1, i => segmento(560, 60 + (i + 1) * h, 890, 60 + (i + 1) * h, GRIS, 2)) +
              texto(`${s.n} de ${s.D} cuadritos`, 725, 430, 24, VERDE)
            : texto('Con fracciones mayores que 1', 725, 200, 24, GRIS) +
              texto('no cabe en un solo cuadrado', 725, 232, 24, GRIS))
        );
      }
      const div = s.o === ':' ? null : s.m;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        cab +
        barra(s.a, s.b, 50, AZUL, div ?? s.b) +
        (Math.ceil(s.a / s.b) < 5 ? barra(s.c, s.d, 180, NARANJA, div ?? s.d) : '') +
        (s.o === ':'
          ? texto(`¿Cuántas veces cabe ${s.c}/${s.d} en ${s.a}/${s.b}?`, 300, 330, 26) +
            texto(`${numero(s.sn / s.sd, 2)} veces`, 300, 372, 34, VERDE)
          : s.n >= 0
            ? barra(s.n, s.D, 310, VERDE) + texto(`trozos de 1/${s.m}`, 300, 330, 28, VERDE)
            : texto('El resultado es negativo', 720, 340, 26, ROJO))
      );
    },
    panel: s => ({
      cifra: ['Resultado', `${s.sn < 0 ? '−' + -s.sn : s.sn}${s.sd === 1 ? '' : '/' + s.sd}`],
      datos: [
        ...('+−'.includes(s.o)
          ? [
              ['Denominador común', s.m],
              ['Primera', `${(s.a * s.m) / s.b}/${s.m}`],
              ['Segunda', `${(s.c * s.m) / s.d}/${s.m}`],
            ]
          : []),
        ['En decimal', numero(s.sn / s.sd, 3)],
      ],
      texto:
        s.o === ':'
          ? `Dividir entre ${s.c}/${s.d} es multiplicar por ${s.d}/${s.c}.`
          : s.o === '×'
            ? 'Numerador por numerador y denominador por denominador.'
            : 'Las dos en trozos del mismo tamaño.',
    }),
    misiones: [
      [
        'Suma dos fracciones de distinto denominador que den 1 justo.',
        'Prueba con una mitad, un tercio, un sexto…',
        'Por ejemplo, 1/2 + 2/4 o 1/3 + 4/6.',
        s => s.o === '+' && s.b !== s.d && s.sn === 1 && s.sd === 1,
      ],
      [
        'Consigue 1/12 restando.',
        'Un tercio y un cuarto se parecen mucho.',
        '4/12 − 3/12 = 1/12.',
        s => s.o === '−' && s.sn === 1 && s.sd === 12,
      ],
      [
        'Calcula la mitad de tres cuartos.',
        '«De» es multiplicar.',
        '1/2 × 3/4 = 3/8.',
        s => s.o === '×' && s.sn === 3 && s.sd === 8,
      ],
      [
        'Tienes 3/4 de litro y llenas vasos de 1/8. ¿Cuántos salen? Plantéalo.',
        'Es una división.',
        '6 vasos: 3/4 × 8/1.',
        s => s.o === ':' && s.a / s.b === 0.75 && s.c === 1 && s.d === 8,
      ],
      [
        'Divide y consigue un resultado mayor que los dos números.',
        'Divide entre algo menor que 1.',
        'Dividir no siempre hace más pequeño.',
        s => s.o === ':' && s.sn / s.sd > s.a / s.b && s.sn / s.sd > s.c / s.d,
      ],
    ],
  },
};
