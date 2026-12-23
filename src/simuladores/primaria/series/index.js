import { GRIS, rect, circ, poli, texto } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const F = {
  c: (x, k) => circ(x, 110, 40, k),
  q: (x, k) => rect(x - 38, 72, 76, 76, k),
  t: (x, k) =>
    poli(
      [
        [x, 66],
        [x + 44, 148],
        [x - 44, 148],
      ],
      k,
    ),
};
const fila = (...l) =>
  l.map(([f, k], i) => F[f](100 + i * 112, k)).join('') +
  rect(60 + l.length * 112, 66, 84, 84, '#fff', { trazo: GRIS, guion: true }) +
  texto('?', 102 + l.length * 112, 124, 44, GRIS);
const R = '#dc2626',
  A = '#0369a1',
  V = '#15803d',
  N = '#d97706';

export default {
  titulo: '¿Qué viene después?',
  curso: '1.º a 3.º',
  texto: 'Encuentra la regla que sigue cada fila y complétala.',
  cursos: {
    1: [
      'Una serie tiene una regla que se repite: rojo, azul, rojo, azul… Si descubres la regla, sabes qué viene después.',
    ],
    2: [
      'También hay series de números. En 2, 4, 6, 8 se suma 2 cada vez.',
      'Para encontrar la regla, mira cuánto cambia de un número al siguiente.',
    ],
    3: [
      'Algunas series bajan y otras crecen cada vez más. En 1, 2, 4, 8 cada número es el doble del anterior.',
      'Comprueba siempre la regla con todos los números, no solo con dos.',
    ],
    mas3: [
      [
        'Series en el calendario',
        'El mismo día de la semana se repite cada 7: si el lunes es día 3, los siguientes son 10, 17 y 24.',
      ],
    ],
  },
  dibujo: lamina('#ecfeff', d => {
    [
      ['#dc2626', 0],
      ['#0369a1', 1],
      ['#dc2626', 2],
      ['#0369a1', 3],
    ].forEach(([c, i]) => (i % 2 ? d.caja(16 + i * 34, 32, 26, 26, c) : d.circulo(29 + i * 34, 45, 13, c)));
  }),
  taller: {
    pestana: 'Cómo se hace',
    retos: [
      {
        nombre: 'Con formas',
        tipo: 'responde',
        alto: 210,
        texto: 'Di en voz alta lo que ves, de izquierda a derecha. Así oirás qué se repite.',
        mision: [
          'Completa las series de formas.',
          'Busca el trozo que se repite.',
          'Has encontrado qué trozo se repite en cada fila.',
        ],
        preguntas: [
          {
            dibujo: fila(['c', R], ['q', A], ['c', R], ['q', A], ['c', R]),
            p: '¿Qué va ahora?',
            ops: ['Un cuadrado azul', 'Un círculo rojo', 'Un triángulo azul'],
            explica: 'Se repite círculo y cuadrado.',
          },
          {
            dibujo: fila(['t', V], ['t', V], ['c', N], ['t', V], ['t', V]),
            p: '¿Y ahora?',
            ops: ['Un círculo naranja', 'Un triángulo verde', 'Un círculo verde'],
            explica: 'Van dos triángulos y un círculo.',
          },
          {
            dibujo: fila(['c', R], ['c', A], ['c', V], ['c', R], ['c', A]),
            p: '¿De qué color es el siguiente?',
            ops: ['Verde', 'Rojo', 'Azul'],
            explica: 'Rojo, azul, verde, y otra vez.',
          },
          {
            dibujo: fila(['q', R], ['t', A], ['q', A], ['t', R], ['q', R], ['t', A]),
            p: 'Mira la forma y también el color.',
            ops: ['Un cuadrado azul', 'Un cuadrado rojo', 'Un triángulo rojo'],
            explica:
              'Las formas van de dos en dos y los colores cambian de otra manera. Había que mirar las dos cosas.',
          },
        ],
      },
      {
        nombre: 'Sumar siempre igual',
        tipo: 'responde',
        ayuda: [
          ['Ejemplo', '3, 6, 9, 12…'],
          ['Regla', 'sumar 3'],
        ],
        mision: [
          'Encuentra el número que sigue.',
          'Resta dos números que estén juntos.',
          'Cuando siempre se suma lo mismo, basta con mirar un salto.',
        ],
        preguntas: [
          { cita: '2, 4, 6, 8, …', p: '¿Qué número sigue?', ops: ['10', '9', '12'], explica: 'Se suma 2.' },
          {
            cita: '5, 10, 15, 20, …',
            p: '¿Qué número sigue?',
            ops: ['25', '21', '30'],
            explica: 'Se suma 5, como en la tabla del 5.',
          },
          {
            cita: '30, 27, 24, 21, …',
            p: 'Esta baja. ¿Cuál sigue?',
            ops: ['18', '20', '24'],
            explica: 'Se quita 3 cada vez.',
          },
          {
            cita: '7, 17, 27, …, 47',
            p: '¿Qué número falta?',
            ops: ['37', '28', '40'],
            explica: 'Se suma 10: solo cambian las decenas.',
          },
        ],
      },
      {
        nombre: 'Reglas con truco',
        tipo: 'responde',
        texto: 'Si no se suma siempre lo mismo, mira si se multiplica o si el salto crece.',
        mision: [
          'Resuelve las series con truco.',
          'Escribe en un papel cuánto se suma en cada paso.',
          'La regla puede ser doblar, o sumar cada vez un poco más.',
        ],
        preguntas: [
          {
            cita: '1, 2, 4, 8, …',
            p: '¿Cuál sigue?',
            ops: ['16', '10', '12'],
            explica: 'Cada número es el doble del anterior.',
          },
          {
            cita: '1, 2, 4, 7, 11, …',
            p: '¿Cuál sigue?',
            ops: ['16', '15', '22'],
            explica: 'Se suma 1, luego 2, luego 3, luego 4 y ahora 5.',
          },
          {
            cita: '100, 50, 25, …\n¿o 100, 50, 0?',
            p: 'Si la regla es «la mitad», ¿qué va después de 100 y 50?',
            ops: ['25', '0', '10'],
            explica: 'La mitad de 50 es 25.',
          },
          {
            cita: '1, 1, 2, 3, 5, 8, …',
            p: 'Pista: suma los dos últimos.',
            ops: ['13', '11', '16'],
            explica: '5 + 8 = 13. Esta serie es famosa: la contó Leonardo de Pisa, llamado Fibonacci.',
          },
        ],
      },
    ],
  },
};
