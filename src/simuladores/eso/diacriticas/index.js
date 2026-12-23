import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Tildes que cambian el sentido',
  curso: '1.º a 3.º',
  texto: 'Elige entre tú y tu, sí y si, mediante la frase.',
  cursos: {
    1: [
      'La tilde diacrítica distingue dos palabras que se escriben igual y significan cosas diferentes: tú y tu, él y el, mí y mi, sí y si, té y te, dé y de, sé y se, más y mas.',
    ],
    2: [
      'Qué, quién, cómo, cuándo, dónde y cuánto llevan tilde en preguntas y exclamaciones, también si son indirectas: «No sé qué quieres».',
    ],
    3: [
      '«Aún» lleva tilde si vale por «todavía», y no la lleva si vale por «incluso». «Solo» y los demostrativos se pueden escribir siempre sin tilde.',
      '«Porqué» es el motivo, un nombre. «Por qué» pregunta. «Porque» responde. «Por que» es «por el que».',
    ],
    mas1: [['Una que no existe', '«Ti» nunca lleva tilde: no hay otro «ti» con el que confundirlo.']],
  },
  dibujo: lamina('#fff', d => {
    d.texto('tu', 42, 48, 36, '#475569');
    d.texto('tú', 116, 48, 36, '#0369a1');
    d.linea(
      [
        [79, 18],
        [79, 74],
      ],
      '#cbd5e1',
      3,
    );
  }),
  taller: {
    pestana: 'Las frases',
    retos: [
      {
        nombre: 'Monosílabos',
        tipo: 'responde',
        mision: [
          'Elige la forma correcta en seis frases.',
          'Cambia la palabra por otra: «tú» por «él», «mí» por «ti», «más» por «menos».',
          'Una rayita y cambia toda la frase.',
        ],
        preguntas: [
          {
            cita: '¿Has traído … cuaderno?',
            p: '¿Qué falta?',
            ops: ['tu', 'tú'],
            explica: 'Acompaña a «cuaderno»: es posesivo.',
          },
          {
            cita: 'Este regalo es para …',
            p: '¿Qué falta?',
            ops: ['mí', 'mi'],
            explica: 'Es el pronombre: para mí, para ti.',
          },
          { cita: 'No … si podré ir.', p: '¿Qué falta?', ops: ['sé', 'se'], explica: 'Es del verbo saber.' },
          { cita: 'Quiero que me … tu opinión.', p: '¿Qué falta?', ops: ['dé', 'de'], explica: 'Es del verbo dar.' },
          {
            cita: 'Lo intentó, … no pudo.',
            p: '¿Qué falta?',
            ops: ['mas', 'más'],
            explica: 'Vale por «pero». Es muy literario.',
          },
          {
            cita: 'A … le gusta el …',
            p: '¿Qué falta?',
            ops: ['él / té', 'el / te', 'él / te'],
            explica: 'Pronombre y bebida: los dos con tilde.',
          },
        ],
      },
      {
        nombre: 'Preguntas escondidas',
        tipo: 'clasifica',
        cajas: [
          ['t', 'Con tilde'],
          ['n', 'Sin tilde'],
        ],
        mision: [
          'Decide si la palabra en mayúsculas lleva tilde.',
          '¿Se está preguntando algo, aunque no haya signos?',
          'La pregunta puede estar dentro de otra frase.',
        ],
        cosas: [
          ['No sé DONDE vive', 't', 'es una pregunta indirecta: dónde.'],
          ['La casa DONDE vive', 'n', 'es relativo: en la que vive.'],
          ['¡QUE bonito!', 't', 'es una exclamación: qué.'],
          ['Dice QUE viene', 'n', 'es conjunción.'],
          ['Dime CUANTO cuesta', 't', 'cuánto.'],
          ['Llámame CUANDO llegues', 'n', 'no pregunta: dice el momento.'],
          ['Me preguntó QUIEN eras', 't', 'quién.'],
          ['Hazlo COMO quieras', 'n', 'vale por «de la manera que».'],
          ['Averigua COMO se hace', 't', 'cómo.'],
        ],
      },
      {
        nombre: 'Porqué, por qué, porque',
        tipo: 'responde',
        ayuda: [
          ['por qué', 'pregunta'],
          ['porque', 'responde'],
          ['el porqué', 'el motivo'],
          ['por que', 'por el que'],
        ],
        mision: [
          'Elige entre las cuatro formas.',
          'Si lleva «el» delante, es un nombre.',
          'Casi todo el mundo duda aquí. Tú ya no.',
        ],
        preguntas: [
          { cita: '¿… no viniste?', p: '¿Cuál es?', ops: ['Por qué', 'Porque', 'Porqué'], explica: 'Es una pregunta.' },
          {
            cita: 'No vine … estaba malo.',
            p: '¿Cuál es?',
            ops: ['porque', 'por qué', 'por que'],
            explica: 'Da la causa.',
          },
          {
            cita: 'Nadie entiende el … de su enfado.',
            p: '¿Cuál es?',
            ops: ['porqué', 'por qué', 'porque'],
            explica: 'Es el motivo: lleva artículo.',
          },
          {
            cita: 'Esa es la razón … te llamé.',
            p: '¿Cuál es?',
            ops: ['por que', 'porque', 'porqué'],
            explica: 'Vale por «por la que».',
          },
          {
            cita: '… no he desayunado, pero ya tengo hambre otra vez.',
            p: 'Y ahora, ¿aún o aun?',
            ops: ['Aún', 'Aun'],
            explica: 'Vale por «todavía».',
          },
          { cita: '… los mayores se rieron.', p: '¿Y aquí?', ops: ['Aun', 'Aún'], explica: 'Vale por «incluso».' },
        ],
      },
    ],
  },
};
