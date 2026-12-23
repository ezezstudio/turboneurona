import {
  TINTA,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  camino,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';

const X = (v, m) => 50 + (v * 860) / m;
const datos = E => (E.hasta === 20 ? { a: E.a, b: E.b, m: 20 } : { a: E.A, b: E.B, m: 100 });

export default {
  titulo: 'Saltos en la recta',
  curso: '1.º a 3.º',
  texto: 'Suma y resta dando saltos por la recta de los números.',
  cursos: {
    1: [
      'Sumar es avanzar por la recta. Restar es ir hacia atrás.',
      'Empieza en el primer número y da tantos saltos como diga el segundo.',
    ],
    2: [
      'Para sumar números grandes, salta primero de diez en diez y luego de uno en uno.',
      'Si cambias el orden de una suma, el resultado no cambia. En una resta, sí.',
    ],
    3: [
      'La resta también sirve para saber cuánto falta: de 35 a 50 van 15.',
      'Sumar y restar son contrarias: si 28 + 14 = 42, entonces 42 − 14 = 28.',
    ],
    mas2: [['Un truco', 'Para sumar 9, suma 10 y quita 1.']],
    mas3: [
      ['Comprueba', 'Cuando acabes una resta, suma lo que has quitado al resultado. Tiene que salir el primer número.'],
    ],
  },
  lab: {
    pestana: 'La cuenta',
    inicio: { hasta: 20, op: 'suma', a: 5, b: 3, A: 34, B: 20 },
    titular: {
      id: 'hasta',
      nombre: 'Recta',
      opciones: [
        [20, 'Hasta 20'],
        [100, 'Hasta 100'],
      ],
    },
    mandos: [
      {
        id: 'op',
        nombre: 'Operación',
        opciones: [
          ['suma', 'Sumar'],
          ['resta', 'Restar'],
        ],
      },
      ['a', 'Empiezo en', 0, 20, 1, '', s => s.hasta === 20],
      ['b', 'Doy', 0, 10, 1, v => `${v} saltos`, s => s.hasta === 20],
      ['A', 'Empiezo en', 0, 100, 1, '', s => s.hasta === 100],
      ['B', 'Avanzo', 0, 60, 1, '', s => s.hasta === 100],
    ],
    calcula: E => {
      const { a, b, m } = datos(E),
        sig = E.op === 'suma' ? 1 : -1;
      return { x: a, y: b, m, r: a + sig * b, cabe: a + sig * b >= 0 && a + sig * b <= m };
    },
    etiqueta: s => `Recta de 0 a ${s.m} con saltos desde ${s.x} hasta ${s.r}`,
    dibuja({ x, y, m, r, op, cabe }) {
      const sig = op === 'suma' ? 1 : -1,
        saltos = [];
      let p = x,
        q = y;
      while (q > 0) {
        const d = m === 100 && q >= 10 ? 10 : 1;
        saltos.push([p, p + sig * d, d]);
        p += sig * d;
        q -= d;
      }
      return (
        rect(0, 0, 960, 480, '#f0f9ff') +
        segmento(30, 330, 930, 330, TINTA, 5) +
        serie(
          m === 20 ? 21 : 101,
          i =>
            segmento(X(i, m), 330, X(i, m), i % ((m / 20) * 5) ? 344 : 354, TINTA, i % 10 ? 2 : 4) +
            (m === 20 || i % 10 === 0 ? texto(i, X(i, m), 384, m === 20 ? 22 : 24) : ''),
        ) +
        saltos
          .filter(([, b]) => b >= 0 && b <= m)
          .map(([a, b, d]) => {
            const c = d === 10 ? NARANJA : op === 'suma' ? VERDE : ROJO,
              w = Math.abs(X(b, m) - X(a, m)) / 2;
            return camino(
              `M${X(a, m)} 326A${w} ${Math.min(150, 40 + w * 1.4)} 0 0 ${op === 'suma' ? 1 : 0} ${X(b, m)} 326`,
              'none',
              { trazo: c, g: d === 10 ? 5 : 4 },
            );
          })
          .join('') +
        circ(X(x, m), 330, 13, AZUL) +
        texto('salida', X(x, m), 424, 20, AZUL) +
        (cabe
          ? circ(X(r, m), 330, 13, NARANJA) +
            texto('llegada', X(r, m), r === x ? 448 : Math.abs(r - x) < m / 11 ? 448 : 424, 20, '#b45309')
          : texto('¡Te sales de la recta!', 480, 90, 26, ROJO))
      );
    },
    panel: s => ({
      cifra: [
        'La cuenta es',
        s.cabe
          ? `${s.x} ${s.op === 'suma' ? '+' : '−'} ${s.y} = ${s.r}`
          : `${s.x} ${s.op === 'suma' ? '+' : '−'} ${s.y}`,
      ],
      texto: s.cabe
        ? s.m === 100
          ? 'Los saltos naranjas valen diez.'
          : 'Cada salto vale uno.'
        : 'El resultado no cabe en esta recta. Cambia algún número.',
    }),
    misiones: [
      [
        'Haz una suma que dé 12 en la recta hasta 20.',
        'Mira dónde estás y cuántos saltos faltan hasta el 12.',
        'Hay muchas sumas que dan 12, y todas acaban en el mismo sitio.',
        s => s.m === 20 && s.op === 'suma' && s.r === 12 && s.y > 0,
      ],
      [
        'Empieza en el 15 y llega al 9.',
        'Hay que ir hacia atrás: toca «Restar».',
        'Has restado 6. Restar es volver.',
        s => s.x === 15 && s.r === 9 && s.op === 'resta',
      ],
      [
        'En la recta hasta 100, llega al 75 empezando en el 40.',
        'Da saltos de diez y luego de uno.',
        'Tres saltos de diez y cinco de uno: 35.',
        s => s.m === 100 && s.x === 40 && s.r === 75,
      ],
      [
        'Haz una resta que dé exactamente 0.',
        'Quita lo mismo que tienes.',
        'Un número menos él mismo siempre da cero.',
        s => s.op === 'resta' && s.r === 0 && s.x > 0,
      ],
    ],
  },
};
