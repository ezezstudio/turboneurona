import { rect, circ, camino, texto, flecha, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Gravitación universal',
  curso: '3.º y 4.º',
  texto: 'Cambia masas y distancias, y mide con qué fuerza se atraen.',
  simulador: true,
  cursos: {
    3: [
      'Todos los cuerpos con masa se atraen. La fuerza crece con las masas y disminuye mucho con la distancia. La Luna gira alrededor de la Tierra por esa atracción.',
      'El peso es la fuerza con que un planeta te atrae. En la Luna pesas seis veces menos, pero tu masa es la misma.',
    ],
    4: [
      'La ley de Newton es F = G·m₁·m₂/r². Si doblas una masa, se dobla la fuerza. Si doblas la distancia, la fuerza se divide entre cuatro.',
      'G vale 6,67 × 10⁻¹¹ N·m²/kg². Es muy pequeña: por eso no notas que te atraiga una mesa.',
    ],
    mas3: [
      [
        'Las mareas',
        'La Luna atrae más al agua del lado cercano que a la del lejano. Esa diferencia produce las mareas.',
      ],
    ],
    mas4: [
      [
        'Acción y reacción',
        'La Tierra atrae a la Luna con la misma fuerza que la Luna a la Tierra. Pero la Tierra, con mucha más masa, apenas se mueve.',
      ],
    ],
  },
  lab: {
    pestana: 'La fuerza',
    inicio: { a: 1, b: 1, r: 1 },
    muestra: { a: 3, b: 1, r: 1.5 },
    mandos: [
      ['a', 'Masa del planeta', 1, 8, 1, v => (v === 1 ? 'la Tierra' : `${v} Tierras`)],
      ['b', 'Masa del satélite', 1, 8, 1, v => (v === 1 ? 'la Luna' : `${v} Lunas`)],
      ['r', 'Distancia', 0.5, 3, 0.25, v => (v === 1 ? 'la de la Luna' : `${numero(v, 2)} veces la de la Luna`)],
    ],
    calcula: E => ({ f: (E.a * E.b) / E.r ** 2 }),
    etiqueta: s => `La fuerza es ${numero(s.f, 2)} veces la que hay entre la Tierra y la Luna`,
    dibuja(s) {
      const x = 150,
        y = 190,
        X = 150 + s.r * 235,
        g = Math.min(26, 4 + Math.sqrt(s.f) * 3),
        l = Math.min((X - x) * 0.42, 28 + Math.sqrt(s.f) * 34),
        ra = 40 * Math.cbrt(s.a),
        rb = 17 * Math.cbrt(s.b);
      return (
        rect(0, 0, 960, 480, '#0f172a') +
        serie(40, i => circ((i * 211) % 960, (i * 97) % 480, 1.6, '#fff')) +
        circ(x, y, ra, '#0ea5e9') +
        camino(`M${x - 18} ${y - 16}q14 -14 28 2q6 18 -10 26q-22 -4 -18 -28z`, '#22c55e') +
        circ(X, y, rb, '#cbd5e1') +
        flecha(x, y, x + l, y, '#fde047', g) +
        flecha(X, y, X - l, y, '#fde047', g) +
        segmento(x, 330, X, 330, '#fff', 3) +
        segmento(x, 318, x, 342, '#fff', 3) +
        segmento(X, 318, X, 342, '#fff', 3) +
        texto(`${numero(s.r * 384400, 0)} km`, (x + X) / 2, 366, 22, '#fff') +
        texto(`Fuerza × ${numero(s.f, 2)}`, 480, 440, 34, '#fde047')
      );
    },
    nota: 'La fuerza se compara con la que hay de verdad entre la Tierra y la Luna: 1,98 × 10²⁰ newtons. Tamaños y distancia no están a escala.',
    panel: s => ({
      cifra: ['Fuerza', `× ${numero(s.f, 2)}`],
      datos: [
        ['En newtons', `${numero(s.f * 1.98, 2)} × 10²⁰`],
        ['Producto de las masas', `× ${s.a * s.b}`],
        ['Cuadrado de la distancia', `× ${numero(s.r ** 2, 2)}`],
      ],
      texto: 'Las dos flechas son siempre iguales, aunque las masas no lo sean.',
    }),
    misiones: [
      [
        'Haz que la fuerza sea la cuarta parte cambiando solo la distancia.',
        'No hace falta alejarla cuatro veces.',
        'Al doble de distancia, la cuarta parte.',
        s => s.a === 1 && s.b === 1 && s.r === 2,
      ],
      [
        'Haz que sea cuatro veces mayor sin cambiar las masas.',
        'Acércala.',
        'A la mitad de distancia, cuatro veces más.',
        s => s.a === 1 && s.b === 1 && s.r === 0.5,
      ],
      [
        'Aleja la Luna al doble y cambia las masas para que la fuerza sea la de siempre.',
        'Tienes que compensar un 4.',
        'Vale 4 × 1, 1 × 4 y 2 × 2.',
        s => s.r === 2 && s.f === 1,
      ],
      [
        'Pon la Luna al triple de distancia y consigue más fuerza que la real.',
        'El producto de las masas tiene que pasar de 9.',
        'La distancia pesa mucho, porque va al cuadrado.',
        s => s.r === 3 && s.f > 1,
      ],
    ],
  },
};
