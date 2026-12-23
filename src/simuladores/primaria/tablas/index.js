import { COLORES, rect, circ, texto, serie } from '../../../motor/trazos.js';

export default {
  titulo: 'Las tablas de multiplicar',
  curso: '2.º y 3.º',
  texto: 'Pon filas y columnas de fichas y descubre de dónde salen las tablas.',
  cursos: {
    2: [
      'Multiplicar es sumar lo mismo muchas veces. 3 filas de 4 fichas son 4 + 4 + 4, o sea, 3 × 4.',
      'Si giras las filas, hay las mismas fichas: 3 × 4 y 4 × 3 dan 12.',
    ],
    3: [
      'Los números que multiplicas se llaman factores y el resultado, producto.',
      'Si te sabes la tabla del 5, la del 10 es el doble. Y la del 9 es la del 10 quitando una vez el número.',
    ],
    mas3: [
      [
        'Números con varias tablas',
        'El 12 sale en la tabla del 1, del 2, del 3, del 4 y del 6. El 7 solo sale en la del 1 y en la suya.',
      ],
    ],
  },
  lab: {
    pestana: 'La cuenta',
    inicio: { f: 3, c: 4 },
    mandos: [
      ['f', 'Filas', 1, 10, 1],
      ['c', 'Fichas en cada fila', 1, 10, 1],
      {
        boton: 'Girar',
        icono: 'pi pi-refresh',
        hace: E => {
          [E.f, E.c] = [E.c, E.f];
        },
      },
    ],
    calcula: E => ({ p: E.f * E.c }),
    etiqueta: s => `${s.f} filas de ${s.c} fichas`,
    dibuja: ({ f, c }) =>
      rect(0, 0, 960, 480, '#fefce8') +
      serie(10, i =>
        serie(10, j =>
          circ(270 + j * 44, 42 + i * 44, 15, i < f && j < c ? COLORES[i % 5] : '#fff', {
            trazo: i < f && j < c ? undefined : '#e2e8f0',
            g: 2,
          }),
        ),
      ) +
      serie(
        f,
        i => texto(`${c}`, 215, 50 + i * 44, 22, COLORES[i % 5]) + texto(`${(i + 1) * c}`, 740, 50 + i * 44, 24),
      ),
    nota: 'A la izquierda, lo que suma cada fila. A la derecha, lo que llevas.',
    panel: s => ({
      cifra: ['En total', `${s.f} × ${s.c} = ${s.p}`],
      texto:
        s.f > 1 ? `Es lo mismo que ${Array(s.f).fill(s.c).join(' + ')}.` : 'Con una sola fila, no hay que sumar nada.',
      datos: [['Si lo giras', `${s.c} × ${s.f} = ${s.p}`]],
    }),
    misiones: [
      ['Pon 5 filas de 6 fichas.', 'Usa los dos mandos.', '5 veces 6 son 30.', s => s.f === 5 && s.c === 6],
      [
        'Pon 24 fichas en total.',
        'Prueba con 3 o con 4 filas.',
        '24 sale de varias tablas: 3 × 8, 4 × 6, 6 × 4 y 8 × 3.',
        s => s.p === 24,
      ],
      [
        'Forma un cuadrado de 49 fichas.',
        'En un cuadrado hay las mismas filas que columnas.',
        '7 × 7 = 49. Por eso se dice «siete al cuadrado».',
        s => s.p === 49,
      ],
      [
        'Consigue 40 fichas con más filas que columnas.',
        'Piensa en la tabla del 5 o en la del 10.',
        'Puedes dar la vuelta a cualquier multiplicación.',
        s => s.p === 40 && s.f > s.c,
      ],
    ],
  },
};
