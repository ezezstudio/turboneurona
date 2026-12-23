import { lamina } from '../../../motor/dibujo.js';

const ET = [
  ['su', 'Sustantivo'],
  ['ad', 'Adjetivo'],
  ['ve', 'Verbo'],
  ['av', 'Adverbio'],
  ['de', 'Determinante'],
  ['pr', 'Pronombre'],
  ['pp', 'Preposición'],
  ['co', 'Conjunción'],
];

export default {
  titulo: 'Clases de palabras',
  curso: '1.º y 2.º',
  texto: 'Etiqueta cada palabra por lo que es y por cómo se comporta.',
  cursos: {
    1: [
      'Las palabras se clasifican por cómo se comportan. El sustantivo nombra y tiene género. El adjetivo concuerda con él. El verbo se conjuga. El determinante va delante del sustantivo y el pronombre lo sustituye.',
      'El adverbio, la preposición y la conjunción no cambian de forma.',
    ],
    2: [
      'La misma palabra puede ser de clases distintas según la frase: «Bajo la escalera» (verbo), «El niño bajo» (adjetivo), «bajo la mesa» (preposición).',
      'Demostrativos, posesivos e indefinidos son determinantes si acompañan a un sustantivo y pronombres si van solos.',
    ],
    mas1: [
      [
        '¿Adverbio o adjetivo?',
        'Pon la frase en plural. «Corren rápido»: no cambia, es adverbio. «Coches rápidos»: cambia, es adjetivo.',
      ],
    ],
    mas2: [['Las interjecciones', '«¡Ay!», «¡hala!». Son una clase aparte: forman una frase ellas solas.']],
  },
  dibujo: lamina('#fff', d => {
    const c = ['#fde68a', '#bae6fd', '#fecaca', '#bbf7d0', '#ddd6fe', '#fed7aa'];
    for (let i = 0; i < 6; i++) {
      const x = 14 + (i % 3) * 46,
        y = 16 + Math.floor(i / 3) * 32;
      d.caja(x, y, 40, 22, c[i], { r: 5, trazo: '#94a3b8' });
      d.texto(['mar', 'azul', 'ir', 'hoy', 'el', 'con'][i], x + 20, y + 12, 13);
    }
  }),
  taller: {
    pestana: 'Las palabras',
    retos: [
      {
        nombre: 'Etiqueta',
        tipo: 'analiza',
        etiquetas: ET.slice(0, 5),
        mision: [
          'Etiqueta las palabras de tres frases.',
          'Empieza por el verbo y los sustantivos.',
          'Con cinco clases ya se explica casi toda la frase.',
        ],
        textos: [
          [
            ['Aquel', 'de', 'va delante de «barco».'],
            ['barco', 'su', 'nombra una cosa.'],
            ['viejo', 'ad', 'dice cómo es: barcos viejos.'],
            ['navega', 've', 'se conjuga: navego, navegaba.'],
            ['despacio', 'av', 'no cambia: navegan despacio.'],
          ],
          [
            ['Hoy', 'av', 'dice cuándo.'],
            ['vendrán', 've', 'está en futuro.'],
            ['tres', 'de', 'dice cuántas.'],
            ['nadadoras', 'su', 'nombra personas.'],
            ['rapidísimas', 'ad', 'es el superlativo de rápido.'],
          ],
          [
            ['Nuestra', 'de', 'es posesivo y acompaña.'],
            ['amistad', 'su', 'es abstracto, pero es un nombre: la amistad.'],
            ['crecerá', 've', 'se conjuga.'],
            ['mucho', 'av', 'acompaña al verbo.'],
          ],
        ],
      },
      {
        nombre: '¿Acompaña o sustituye?',
        tipo: 'clasifica',
        cajas: [
          ['d', 'Determinante'],
          ['p', 'Pronombre'],
        ],
        mision: [
          'Mira la palabra en mayúsculas.',
          '¿Tiene un sustantivo al lado, o va en su lugar?',
          'Una misma palabra cambia de clase según su compañía.',
        ],
        cosas: [
          ['ESTA mesa cojea', 'd', 'acompaña a mesa.'],
          ['Prefiero ESTA', 'p', 'está en lugar del nombre.'],
          ['ALGUNOS llegaron tarde', 'p', 'va sola.'],
          ['ALGUNOS alumnos cantan', 'd', 'acompaña a alumnos.'],
          ['LA vi ayer', 'p', 'es «a ella».'],
          ['LA vecina canta', 'd', 'es un artículo.'],
          ['Esa bici es MÍA', 'p', 'sustituye al nombre: la mía.'],
          ['Es MI bici', 'd', 'acompaña a bici.'],
        ],
      },
      {
        nombre: 'Las que unen',
        tipo: 'clasifica',
        cajas: [
          ['p', 'Preposición'],
          ['c', 'Conjunción'],
          ['a', 'Adverbio'],
        ],
        mision: [
          'Clasifica ocho palabras que no cambian.',
          'La preposición introduce un nombre. La conjunción une dos partes iguales o dos oraciones.',
          'Son pocas y cortas, y sin ellas no hay frases.',
        ],
        cosas: [
          ['café CON leche', 'p', 'introduce «leche».'],
          ['pan Y agua', 'c', 'une dos nombres.'],
          ['vive LEJOS', 'a', 'dice dónde.'],
          ['lo hizo SIN querer', 'p', 'introduce «querer».'],
          ['quiero ir, PERO llueve', 'c', 'une dos oraciones.'],
          ['llegó TARDE', 'a', 'dice cuándo.'],
          ['viene DE Cuenca', 'p', 'introduce el origen.'],
          ['no vino PORQUE estaba malo', 'c', 'introduce una causa con verbo.'],
          ['está MUY alto', 'a', 'acompaña a un adjetivo.'],
        ],
      },
      {
        nombre: 'Palabras camaleón',
        tipo: 'responde',
        mision: [
          'Di qué es la misma palabra en frases distintas.',
          'No mires la palabra sola: mira qué hace.',
          'La clase no está en la palabra, sino en la frase.',
        ],
        preguntas: [
          {
            cita: 'BAJO al sótano.',
            p: '¿Qué es «bajo»?',
            ops: ['Verbo', 'Preposición', 'Adjetivo'],
            explica: 'Yo bajo, tú bajas.',
          },
          {
            cita: 'El gato duerme BAJO la cama.',
            p: '¿Y aquí?',
            ops: ['Preposición', 'Verbo', 'Adverbio'],
            explica: 'Introduce «la cama».',
          },
          {
            cita: 'Toca el BAJO en un grupo.',
            p: '¿Y aquí?',
            ops: ['Sustantivo', 'Adjetivo', 'Verbo'],
            explica: 'Lleva artículo: es un instrumento.',
          },
          {
            cita: 'Comió MEDIO melón.',
            p: '¿Qué es «medio»?',
            ops: ['Determinante', 'Adverbio', 'Sustantivo'],
            explica: 'Acompaña al nombre: media sandía.',
          },
          {
            cita: 'Está MEDIO dormida.',
            p: '¿Y aquí?',
            ops: ['Adverbio', 'Determinante', 'Adjetivo'],
            explica: 'No cambia, aunque sea «dormida». Por eso «media dormida» es incorrecto.',
          },
        ],
      },
    ],
  },
};
