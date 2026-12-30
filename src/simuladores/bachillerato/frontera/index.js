import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, circ, poli, linea, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'La frontera de posibilidades',
  curso: '1.º',
  texto: 'Reparte los recursos y mide el coste de oportunidad.',
  simulador: true,
  cursos: {
    1: [
      'Los recursos son limitados: si se usan para una cosa, no se usan para otra. La frontera de posibilidades de producción une las combinaciones máximas que puede producir una economía.',
      'Dentro de la frontera se desperdician recursos: hay paro o máquinas paradas. Fuera, no se puede llegar. Encima, es eficiente.',
      'El coste de oportunidad es lo que se deja de producir por hacer algo. La curva se abomba porque no todos los recursos valen igual para todo: cada vez cuesta más.',
    ],
    mas1: [
      [
        'Crecer',
        'La frontera se desplaza hacia fuera con más trabajadores, más máquinas, mejor tecnología o más formación.',
      ],
      [
        'También en tu vida',
        'El coste de oportunidad de una tarde de estudio es lo que habrías hecho en ella. Y al revés.',
      ],
    ],
  },
  lab: {
    pestana: 'La economía',
    inicio: { x: 20, y: 40, t: 0, k: 0 },
    muestra: { x: 60, y: 80 },
    mandos: [
      ['x', 'Hospitales', 0, 140, 5, ''],
      ['y', 'Autobuses', 0, 140, 5, ''],
      ['t', 'Mejora la tecnología', 0, 40, 5, '%'],
      ['k', 'Solo en autobuses', 0, 40, 5, '%'],
    ],
    pulsa(E, x, y) {
      const a = Math.round((x - 80) / 3.7 / 5) * 5,
        b = Math.round((430 - y) / 2.8 / 5) * 5;
      if (a >= 0 && a <= 140 && b >= 0 && b <= 140) {
        E.x = a;
        E.y = b;
      }
    },
    calcula(E) {
      const X = 100 * (1 + E.t / 100),
        Y = 100 * (1 + E.t / 100) * (1 + E.k / 100),
        f = x => (x > X ? 0 : Y * Math.sqrt(1 - (x / X) ** 2)),
        r = Math.hypot(E.x / X, E.y / Y),
        en = r <= 1.0001;
      return { XM: X, YM: Y, f, r, en, ef: en && r > 0.975, co: E.x + 5 <= X ? f(E.x) - f(E.x + 5) : null };
    },
    etiqueta: s => (s.ef ? 'Producción eficiente' : s.en ? 'Se desperdician recursos' : 'No se puede alcanzar'),
    dibuja(s) {
      const X = v => 80 + v * 3.7,
        Y = v => 430 - v * 2.8,
        P = Array.from({ length: 81 }, (_, i) => {
          const a = ((i / 80) * Math.PI) / 2;
          return [X(s.XM * Math.sin(a)), Y(s.YM * Math.cos(a))];
        });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        poli([[X(0), Y(0)], ...P], '#bbf7d0') +
        (s.t || s.k
          ? linea(
              Array.from({ length: 61 }, (_, i) => {
                const a = ((i / 60) * Math.PI) / 2;
                return [X(100 * Math.sin(a)), Y(100 * Math.cos(a))];
              }),
              GRIS,
              3,
              { guion: true },
            )
          : '') +
        linea(P, VERDE, 6) +
        linea(
          [
            [80, 20],
            [80, 430],
            [620, 430],
          ],
          TINTA,
          3,
        ) +
        [20, 40, 60, 80, 100, 120, 140]
          .map(v => texto(v, X(v), 454, 17, GRIS) + texto(v, 70, Y(v) + 6, 17, GRIS, 'end'))
          .join('') +
        texto('hospitales', 620, 418, 20, GRIS, 'end') +
        texto('autobuses', 92, 28, 20, GRIS, 'start') +
        linea(
          [
            [X(0), Y(s.y)],
            [X(s.x), Y(s.y)],
            [X(s.x), Y(0)],
          ],
          GRIS,
          2,
          { guion: true },
        ) +
        circ(X(s.x), Y(s.y), 12, s.ef ? VERDE : s.en ? NARANJA : ROJO, { trazo: '#fff', g: 3 }) +
        texto(
          s.ef ? 'Eficiente' : s.en ? 'Ineficiente' : 'Imposible',
          795,
          110,
          36,
          s.ef ? VERDE : s.en ? NARANJA : ROJO,
        ) +
        texto('Hacer 5 hospitales más', 795, 220, 23, GRIS) +
        texto('cuesta renunciar a', 795, 250, 23, GRIS) +
        texto(s.co === null ? '—' : `${numero(s.co, 1)} autobuses`, 795, 302, 32, AZUL) +
        texto('desde la frontera', 795, 338, 19, GRIS)
      );
    },
    nota: 'Toca el dibujo para mover el punto. Cantidades inventadas, en decenas.',
    panel: s => ({
      datos: [
        ['Hospitales', s.x],
        ['Autobuses', s.y],
        ['Máximo de autobuses con esos hospitales', numero(s.f(s.x), 0)],
      ],
    }),
    misiones: [
      [
        'Lleva la economía a un punto eficiente que tenga de las dos cosas.',
        'Acércate a la curva sin pasarte. Prueba con 60 y 80.',
        'Ya no se puede hacer más de una sin hacer menos de la otra.',
        s => s.ef && s.x > 0 && s.y > 0,
      ],
      [
        'Encuentra dónde cuesta más hacer 5 hospitales: más de 20 autobuses.',
        'Cuantos más hospitales haya ya, más cuesta el siguiente.',
        'Coste de oportunidad creciente: tendrías que poner a mecánicos a operar.',
        s => s.co > 20,
      ],
      [
        'Consigue producir 80 hospitales y 80 autobuses.',
        'Con los recursos de hoy es imposible.',
        'Hace falta crecer: tecnología, formación o inversión.',
        s => s.en && s.x === 80 && s.y === 80,
      ],
      [
        'Mejora solo la fábrica de autobuses y consigue también más hospitales que antes: 80 hospitales y 65 autobuses o más.',
        'Sube la mejora de los autobuses.',
        'Al hacer falta menos gente en la fábrica, queda para lo demás.',
        s => s.en && !s.t && s.k > 0 && s.x === 80 && s.y >= 65,
      ],
    ],
  },
};
