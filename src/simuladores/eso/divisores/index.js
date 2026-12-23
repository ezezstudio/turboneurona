import { TINTA, CLARO, AZUL, NARANJA, rect, circ, texto, serie, segmento } from '../../../motor/trazos.js';

const mcd = (a, b) => (b ? mcd(b, a % b) : a);
const factores = n => {
  const r = [];
  for (let p = 2; n > 1; p++)
    while (n % p === 0) {
      r.push(p);
      n /= p;
    }
  return r;
};
const pot = n => {
  const c = {};
  factores(n).forEach(p => {
    c[p] = (c[p] ?? 0) + 1;
  });
  return (
    Object.entries(c)
      .map(([p, e]) => p + (e > 1 ? '⁰¹²³⁴⁵⁶'[e] : ''))
      .join(' · ') || '1'
  );
};

export default {
  titulo: 'Múltiplos y divisores comunes',
  curso: '1.º',
  texto: 'Encuentra el m.c.m. y el m.c.d. con luces y con baldosas.',
  cursos: {
    1: [
      'El mínimo común múltiplo, m.c.m., es el primer número que está en las dos tablas. Sirve para saber cuándo coinciden dos cosas que se repiten.',
      'El máximo común divisor, m.c.d., es el número más grande que divide exactamente a los dos. Sirve para repartir en trozos iguales sin que sobre nada.',
    ],
    mas1: [
      [
        'Con factores primos',
        'Descompón los dos números. Para el m.c.d., multiplica los factores comunes con el menor exponente. Para el m.c.m., todos los factores con el mayor.',
      ],
      ['Una relación', 'El m.c.d. por el m.c.m. es igual al producto de los dos números.'],
    ],
  },
  lab: {
    pestana: 'Los números',
    inicio: { v: 'luces', a: 6, b: 8 },
    muestra: { v: 'suelo', a: 24, b: 16 },
    titular: {
      id: 'v',
      nombre: 'Problema',
      opciones: [
        ['luces', 'Luces: m.c.m.'],
        ['suelo', 'Baldosas: m.c.d.'],
      ],
    },
    mandos: [
      ['a', 'Primer número', 2, 30, 1, ''],
      ['b', 'Segundo número', 2, 30, 1, ''],
    ],
    calcula: ({ a, b }) => ({ d: mcd(a, b), m: (a * b) / mcd(a, b) }),
    etiqueta: s =>
      s.v === 'luces'
        ? `Dos luces, cada ${s.a} y cada ${s.b} segundos, coinciden cada ${s.m}`
        : `Suelo de ${s.a} por ${s.b} con baldosas de ${s.d}`,
    dibuja(s) {
      if (s.v === 'luces') {
        const T = Math.max(24, Math.ceil(s.m * 1.12)),
          X = t => 90 + (t * 840) / T,
          fila = (n, y, c, t) =>
            segmento(90, y, 930, y, CLARO, 4) +
            serie(Math.floor(T / n) + 1, i => circ(X(i * n), y, Math.min(17, 5 + (840 / T) * n * 0.3), c)) +
            texto(t, 24, y - 34, 22, c, 'start');
        return (
          rect(0, 0, 960, 480, '#f8fafc') +
          serie(Math.floor(T / s.m) + 1, i => rect(X(i * s.m) - 18, 70, 36, 290, '#fde047', { op: 0.6 })) +
          fila(s.a, 140, AZUL, `cada ${s.a} s`) +
          fila(s.b, 290, NARANJA, `cada ${s.b} s`) +
          texto('0', X(0), 400, 22) +
          texto(`${s.m} s`, X(s.m), 400, 26) +
          texto(`Coinciden cada ${s.m} segundos`, 480, 450, 26)
        );
      }
      const k = Math.min(860 / s.a, 360 / s.b),
        w = s.a * k,
        h = s.b * k,
        x = (960 - w) / 2,
        y = 40;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        serie(s.a / s.d, i =>
          serie(s.b / s.d, j =>
            rect(x + i * s.d * k, y + j * s.d * k, s.d * k, s.d * k, (i + j) % 2 ? '#bae6fd' : '#fed7aa', {
              trazo: '#fff',
              g: 2,
            }),
          ),
        ) +
        rect(x, y, w, h, 'none', { trazo: TINTA, g: 5 }) +
        texto(`${s.a} × ${s.b}: baldosas de ${s.d} × ${s.d}. Hacen falta ${((s.a / s.d) * s.b) / s.d}`, 480, 450, 26)
      );
    },
    panel: s => ({
      datos: [
        [String(s.a), pot(s.a)],
        [String(s.b), pot(s.b)],
        ['m.c.d.', s.d],
        ['m.c.m.', s.m],
      ],
      texto:
        s.v === 'luces'
          ? 'Las dos luces se encienden juntas cada m.c.m. segundos.'
          : 'El m.c.d. es el lado de la baldosa cuadrada más grande que cabe sin cortar.',
    }),
    misiones: [
      [
        'Haz que dos luces de distinto ritmo coincidan cada 12 segundos.',
        'Busca dos números con 12 en su tabla.',
        '12 es su mínimo común múltiplo.',
        s => s.v === 'luces' && s.a !== s.b && s.m === 12,
      ],
      [
        'Un autobús pasa cada 15 minutos y otro, cada 20. ¿Cada cuánto coinciden? Ponlo.',
        'Un segundo del dibujo es un minuto.',
        'Cada 60 minutos.',
        s => s.v === 'luces' && [s.a, s.b].sort().join() === '15,20',
      ],
      [
        'Cubre un suelo de 24 × 18 con las baldosas cuadradas más grandes que quepan.',
        'Pasa a las baldosas y pon las medidas.',
        'De 6 × 6: es el máximo común divisor.',
        s => s.v === 'suelo' && [s.a, s.b].sort().join() === '18,24',
      ],
      [
        'Encuentra dos números mayores que 8 que solo se puedan embaldosar con baldosas de 1.',
        'No pueden tener divisores comunes.',
        'Son primos entre sí, aunque ninguno sea primo: por ejemplo, 9 y 10.',
        s => s.v === 'suelo' && s.a > 8 && s.b > 8 && s.d === 1,
      ],
    ],
  },
};
