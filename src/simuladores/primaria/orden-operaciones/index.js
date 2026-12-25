import { cartel } from '../../../motor/dibujo.js';

export default {
  titulo: '¿Qué cuenta va primero?',
  curso: '5.º y 6.º',
  texto: 'Resuelve operaciones combinadas paso a paso.',
  cursos: {
    5: [
      'Si una cuenta tiene varias operaciones, no se hace siempre de izquierda a derecha. Primero van las multiplicaciones y las divisiones; después, las sumas y las restas.',
      'En 3 + 4 × 2 se hace antes 4 × 2. Da 11, no 14.',
    ],
    6: [
      'El orden es este: paréntesis; potencias; multiplicaciones y divisiones; sumas y restas. Si quedan dos del mismo grupo, de izquierda a derecha.',
      'Los paréntesis cambian el resultado: (3 + 4) × 2 = 14.',
    ],
    mas6: [
      [
        'Por qué hay un orden',
        'Sin un acuerdo, cada persona daría un resultado distinto. Las calculadoras científicas y las hojas de cálculo siguen el mismo orden.',
      ],
    ],
  },
  dibujo: cartel('#eff6ff', ['3 + 4 × 2', ['3 + 8', '#475569'], ['11', '#15803d']]),
  taller: {
    pestana: 'El orden',
    retos: [
      {
        nombre: 'Lo primero',
        tipo: 'responde',
        ayuda: [
          ['1.º', 'Paréntesis'],
          ['2.º', 'Potencias'],
          ['3.º', '× y :'],
          ['4.º', '+ y −'],
        ],
        mision: [
          'Di qué operación va primero en cada cuenta.',
          'Busca primero si hay paréntesis.',
          'Antes de calcular, hay que mirar la cuenta entera.',
        ],
        preguntas: [
          {
            cita: '5 + 2 × 6',
            p: '¿Qué haces primero?',
            ops: ['2 × 6', '5 + 2'],
            explica: 'La multiplicación va antes que la suma.',
          },
          { cita: '(9 − 4) × 3', p: '¿Y aquí?', ops: ['9 − 4', '4 × 3'], explica: 'El paréntesis manda.' },
          {
            cita: '20 − 12 : 4',
            p: '¿Qué haces primero?',
            ops: ['12 : 4', '20 − 12'],
            explica: 'La división va antes que la resta.',
          },
          {
            cita: '15 − 6 + 2',
            p: 'Una resta y una suma. ¿Cuál va antes?',
            ops: ['15 − 6', '6 + 2'],
            explica: 'Son del mismo grupo, así que de izquierda a derecha.',
          },
        ],
      },
      {
        nombre: 'El resultado',
        tipo: 'responde',
        ayuda: [
          ['1.º', 'Paréntesis'],
          ['2.º', '× y :'],
          ['3.º', '+ y −'],
        ],
        mision: [
          'Calcula cinco operaciones combinadas.',
          'Escribe la cuenta otra vez, con el primer paso ya hecho.',
          'Yendo paso a paso, las cuentas largas se vuelven cortas.',
        ],
        preguntas: [
          { cita: '5 + 2 × 6', p: '¿Cuánto da?', ops: ['17', '42', '13'], explica: '2 × 6 = 12, y 5 + 12 = 17.' },
          { cita: '(5 + 2) × 6', p: '¿Y con paréntesis?', ops: ['42', '17', '37'], explica: '7 × 6 = 42.' },
          { cita: '18 : 3 + 3', p: '¿Cuánto da?', ops: ['9', '3', '6'], explica: '18 : 3 = 6, y 6 + 3 = 9.' },
          {
            cita: '10 − 2 × 3 + 1',
            p: '¿Cuánto da?',
            ops: ['5', '25', '3'],
            explica: '2 × 3 = 6; 10 − 6 = 4; 4 + 1 = 5.',
          },
          {
            cita: '4 × (7 − 5) + 6 : 2',
            p: '¿Cuánto da?',
            ops: ['11', '7', '26'],
            explica: '4 × 2 = 8; 6 : 2 = 3; 8 + 3 = 11.',
          },
        ],
      },
      {
        nombre: 'Monta la cuenta',
        tipo: 'compone',
        mision: [
          'Coloca las piezas para que salga el resultado que se pide.',
          'Fíjate en qué parte va dentro del paréntesis.',
          'Con los mismos números y otro orden salen resultados distintos.',
        ],
        frases: [
          {
            pide: 'Que dé 20',
            piezas: ['(', '2', '+', '3', ')', '×', '4'],
            vale: ['( 3 + 2 ) × 4'],
            explica: '5 × 4 = 20. Sin paréntesis saldría 14.',
          },
          {
            pide: 'Que dé 14, sin paréntesis',
            piezas: ['2', '+', '3', '×', '4'],
            vale: ['2 + 4 × 3', '3 × 4 + 2', '4 × 3 + 2'],
            explica: '3 × 4 = 12, y 2 más son 14.',
          },
          { pide: 'Que dé 3', piezas: ['12', ':', '(', '6', '−', '2', ')'], explica: '6 − 2 = 4, y 12 : 4 = 3.' },
        ],
      },
      {
        nombre: 'En la vida real',
        tipo: 'responde',
        mision: [
          'Elige la cuenta que resuelve cada problema.',
          'Piensa qué cantidad se repite.',
          'Una sola línea puede contar todo el problema.',
        ],
        preguntas: [
          {
            cita: 'Compras 3 cuadernos de 2 € y un lápiz de 1 €.',
            p: '¿Qué cuenta lo resuelve?',
            ops: ['3 × 2 + 1', '3 × (2 + 1)', '3 + 2 + 1'],
            explica: 'Solo se repiten los cuadernos. Son 7 €.',
          },
          {
            cita: 'En cada bolsa hay 4 caramelos y 2 chicles. Compras 5 bolsas.',
            p: '¿Cuántas golosinas tienes?',
            ops: ['5 × (4 + 2)', '5 × 4 + 2', '5 + 4 + 2'],
            explica: 'Se repite la bolsa entera: 30 golosinas.',
          },
          {
            cita: 'Tienes 20 € y compras 4 entradas de 3 €.',
            p: '¿Cuánto te queda?',
            ops: ['20 − 4 × 3', '(20 − 4) × 3', '20 − 4 − 3'],
            explica: 'Gastas 12 € y te quedan 8 €.',
          },
        ],
      },
    ],
  },
};
