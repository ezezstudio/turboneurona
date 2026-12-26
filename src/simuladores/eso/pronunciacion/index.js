import { cartel } from '../../../motor/dibujo.js';

const cual = (palabra, ops, explica) => ({ p: `¿Cómo suena el final de «${palabra}»?`, oye: palabra, ops, explica });

export default {
  titulo: 'How does it sound?',
  curso: '1.º y 2.º',
  texto: 'Descubre los tres sonidos del final «-s» y los tres del final «-ed».',
  cursos: {
    1: [
      'La «-s» del final no suena siempre igual. En cats suena como una «s». En dogs suena como una «s» con vibración, como el zumbido de una abeja: se escribe /z/.',
      'En watches y buses se añade una sílaba: suena /ɪz/. Pasa cuando la palabra ya acaba en un sonido parecido a la «s», porque si no, no se oiría.',
    ],
    2: [
      'El pasado «-ed» también tiene tres sonidos. En worked suena /t/, en played suena /d/ y en wanted se añade una sílaba: /ɪd/.',
      'La regla es la misma en los dos casos. Ponte la mano en la garganta: si el sonido de antes vibra, el final también vibra: /z/ o /d/. Si no vibra, /s/ o /t/.',
      'Solo hay sílaba nueva con «-ed» si el verbo acaba en el sonido /t/ o /d/: want, need, decide.',
    ],
    mas2: [
      [
        'Los corchetes y las barras',
        'Lo que va entre barras, como /ɪd/, son sonidos y no letras. En los diccionarios lo verás al lado de cada palabra.',
      ],
      ['Error típico', 'Decir «work-ed» en dos sílabas. Worked tiene una sola: suena «workt».'],
    ],
  },
  dibujo: cartel(
    '#fae8ff',
    [
      ['cats  /s/', '#0369a1'],
      ['dogs  /z/', '#15803d'],
      ['buses  /ɪz/', '#dc2626'],
    ],
    '#a21caf',
  ),
  taller: {
    pestana: 'Sounds',
    retos: [
      {
        nombre: 'Final -s',
        tipo: 'clasifica',
        pide: 'Di cada palabra en voz alta y llévala a su sonido.',
        cajas: [
          ['s', '/s/', 'como cats'],
          ['z', '/z/', 'como dogs'],
          ['i', '/ɪz/', 'como buses'],
        ],
        ayuda: [
          ['Antes no vibra: p, t, k, f', '/s/'],
          ['Antes vibra: vocales, b, d, g, l, m, n, r, v', '/z/'],
          ['Antes suena s, z, sh, ch o j', '/ɪz/'],
        ],
        cosas: [
          ['books', 's', 'la «k» no vibra.'],
          ['maps', 's', 'la «p» no vibra.'],
          ['laughs', 's', '«gh» suena aquí como una «f», que no vibra.'],
          ['pens', 'z', 'la «n» vibra.'],
          ['plays', 'z', 'las vocales vibran.'],
          ['bags', 'z', 'la «g» vibra.'],
          ['watches', 'i', 'acaba en el sonido «ch» y gana una sílaba.'],
          ['boxes', 'i', 'la «x» suena «ks»: acaba en «s».'],
          ['pages', 'i', 'la «g» suena aquí como en «jeans».'],
        ],
        mision: [
          'Lleva nueve palabras a su sonido.',
          'Ponte los dedos en la garganta y di el último sonido antes de la «s».',
          'Lo que manda es el sonido de antes, no la letra.',
        ],
      },
      {
        nombre: 'Final -ed',
        tipo: 'clasifica',
        pide: 'Di cada verbo en pasado y llévalo a su sonido.',
        cajas: [
          ['t', '/t/', 'como worked'],
          ['d', '/d/', 'como played'],
          ['i', '/ɪd/', 'como wanted'],
        ],
        ayuda: [
          ['Antes no vibra: p, k, f, s, sh, ch', '/t/'],
          ['Antes vibra', '/d/'],
          ['Antes suena t o d', '/ɪd/'],
        ],
        cosas: [
          ['stopped', 't', 'la «p» no vibra.'],
          ['watched', 't', '«ch» no vibra.'],
          ['danced', 't', 'acaba en el sonido «s».'],
          ['opened', 'd', 'la «n» vibra.'],
          ['lived', 'd', 'la «v» vibra.'],
          ['cried', 'd', 'acaba en vocal.'],
          ['needed', 'i', 'acaba en «d», así que hace falta otra sílaba.'],
          ['started', 'i', 'acaba en «t».'],
          ['decided', 'i', 'la «e» de decide no suena: acaba en «d».'],
        ],
        mision: [
          'Lleva nueve verbos a su sonido.',
          'Quita «-ed» y escucha en qué sonido acaba el verbo.',
          'Solo «t» y «d» añaden sílaba.',
        ],
      },
      {
        nombre: 'How many syllables?',
        tipo: 'responde',
        pide: 'Cuenta las sílabas que se dicen, no las que se escriben.',
        ayuda: [
          ['jumped', '1 sílaba'],
          ['want-ed', '2 sílabas'],
          ['wash-es', '2 sílabas'],
        ],
        preguntas: [
          {
            p: '¿Cuántas sílabas tiene «asked»?',
            oye: 'asked',
            ops: ['Una', 'Dos', 'Tres'],
            explica: 'Suena /t/ al final: no hay sílaba nueva.',
          },
          { p: '¿Y «ended»?', oye: 'ended', ops: ['Dos', 'Una', 'Tres'], explica: 'End acaba en «d»: end-ed.' },
          {
            p: '¿Y «changes»?',
            oye: 'changes',
            ops: ['Dos', 'Una', 'Tres'],
            explica: 'Change acaba en un sonido parecido a la «s»: chang-es.',
          },
          { p: '¿Y «loved»?', oye: 'loved', ops: ['Una', 'Dos', 'Tres'], explica: 'La «e» no suena.' },
        ],
        mision: [
          'Cuenta las sílabas de cuatro palabras.',
          'Da una palmada por sílaba.',
          'Casi siempre hay menos sílabas de las que parece al leer.',
        ],
      },
      {
        nombre: 'Final sound',
        tipo: 'responde',
        pide: 'Lee la palabra en voz alta y elige su final.',
        ayuda: [
          ['No vibra', '/s/, /t/'],
          ['Vibra', '/z/, /d/'],
          ['Sílaba nueva', '/ɪz/, /ɪd/'],
        ],
        preguntas: [
          cual('helped', ['/t/', '/d/', '/ɪd/'], 'La «p» no vibra.'),
          cual('goes', ['/z/', '/s/', '/ɪz/'], 'Acaba en vocal, que vibra. Es una sola sílaba.'),
          cual('visited', ['/ɪd/', '/t/', '/d/'], 'Visit acaba en «t».'),
          cual('kisses', ['/ɪz/', '/s/', '/z/'], 'Kiss acaba en «s».'),
          cual('rained', ['/d/', '/t/', '/ɪd/'], 'La «n» vibra.'),
        ],
        mision: [
          'Acierta el final de cinco palabras.',
          'Primero el sonido de antes; después, la regla.',
          'La misma regla sirve para la «-s» y para la «-ed».',
        ],
      },
    ],
  },
};
