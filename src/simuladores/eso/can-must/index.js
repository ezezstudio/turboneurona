import { lamina } from '../../../motor/dibujo.js';

const f = (pide, frase, explica, sobran) => ({ pide, piezas: frase.split(' '), explica, sobran });

export default {
  titulo: 'Can, must, should',
  curso: '1.º a 4.º',
  texto: 'Elige el verbo justo para poder, deber o aconsejar en inglés.',
  cursos: {
    1: [
      'Can, must y should son verbos modales. Van delante de otro verbo y son iguales para todos: I can, she can, they can.',
      'El verbo que va detrás no cambia y no lleva «to»: She must go. No se dice «She must to go» ni «She musts go».',
    ],
    2: [
      "Must es obligación y mustn't es prohibición. Should es un consejo: You should drink more water.",
      'Para preguntar, el modal va delante: Can I sit here? Should we wait?',
    ],
    3: [
      'Have to también es obligación, sobre todo si la pone otra persona o una norma. Funciona como un verbo normal: She has to wear a uniform. Do you have to go?',
      "La diferencia grande está en la negación: mustn't es «está prohibido» y don't have to es «no hace falta».",
    ],
    4: [
      "Los modales también dicen lo seguro que estás. It must be true: seguro que es verdad. It might be true: quizá lo sea. It can't be true: es imposible.",
      'En pasado se usan could, para lo que se podía hacer, y had to, para lo que era obligatorio. Must no tiene pasado con ese sentido.',
    ],
    mas3: [['Pedir permiso', 'Can I…? es normal entre amigos. Could I…? es más educado. May I…? es el más formal.']],
    mas4: [['Ought to', 'Quiere decir casi lo mismo que should, pero se usa menos. Es de los pocos que llevan «to».']],
  },
  dibujo: lamina('#fee2e2', d => {
    d.circulo(46, 45, 28, '#fff', { trazo: '#dc2626', g: 7 });
    d.segmento(28, 27, 64, 63, '#dc2626', 7);
    d.texto("mustn't", 118, 32, 18, '#dc2626');
    d.texto('can', 118, 60, 18, '#15803d');
  }),
  taller: {
    pestana: 'Modals',
    retos: [
      {
        nombre: 'What do they mean?',
        tipo: 'clasifica',
        pide: 'Lee cada frase y decide qué quiere decir.',
        cajas: [
          ['o', 'Obligación'],
          ['p', 'Prohibición'],
          ['a', 'Consejo'],
          ['n', 'No hace falta'],
        ],
        ayuda: [
          ['must, have to', 'obligación'],
          ["mustn't, can't", 'prohibición'],
          ['should', 'consejo'],
          ["don't have to", 'no hace falta'],
        ],
        cosas: [
          ['You must stop at a red light.', 'o', 'lo manda la ley.'],
          ['We have to wear a helmet here.', 'o', 'es una norma del sitio.'],
          ["You mustn't feed the animals.", 'p', "mustn't es que está prohibido."],
          ["You can't use your phone in the exam.", 'p', "can't también sirve para lo que no se permite."],
          ['You should go to bed earlier.', 'a', 'es una buena idea, pero nadie te obliga.'],
          ["You shouldn't eat so fast.", 'a', 'un consejo también puede ser de no hacer algo.'],
          ["You don't have to pay. It's free.", 'n', 'puedes pagar o no, pero no hace falta.'],
          ["We don't have to get up early on Sunday.", 'n', 'nadie nos obliga.'],
        ],
        mision: [
          'Reparte las ocho frases según lo que quieren decir.',
          "Mustn't y don't have to no son lo mismo.",
          "Mustn't prohíbe; don't have to deja libertad.",
        ],
      },
      {
        nombre: 'At the pool',
        tipo: 'responde',
        pide: 'Lee la situación y elige la frase.',
        ayuda: [
          ['must', 'es obligatorio'],
          ["mustn't", 'está prohibido'],
          ['can', 'se puede'],
          ["don't have to", 'no hace falta'],
          ['should', 'es mejor'],
        ],
        preguntas: [
          {
            p: 'En el cartel de la piscina hay una persona corriendo, tachada en rojo.',
            ops: ["You mustn't run.", "You don't have to run.", 'You should run.'],
            explica: 'Está prohibido correr.',
          },
          {
            p: 'El gorro de baño es obligatorio.',
            ops: ['You must wear a swimming cap.', 'You can wear a swimming cap.', "You mustn't wear a swimming cap."],
            explica: 'Must: no hay otra opción.',
          },
          {
            p: 'Dejan toallas, así que no es necesario llevar una.',
            ops: ["You don't have to bring a towel.", "You mustn't bring a towel.", "You can't bring a towel."],
            explica: 'Puedes llevarla si quieres.',
          },
          {
            p: 'Hace mucho sol. ¿Qué le aconsejas a tu amiga?',
            ops: [
              'You should put on some sun cream.',
              'You can put on some sun cream.',
              'You should to put on some sun cream.',
            ],
            explica: 'Should da consejos, y detrás no lleva «to».',
          },
          {
            p: 'Tu hermano pequeño ya nada solo.',
            ops: ['He can swim.', 'He cans swim.', 'He can swims.'],
            explica: 'Ni el modal ni el verbo de detrás llevan «s».',
          },
        ],
        mision: [
          'Contesta a las cinco situaciones.',
          'Pregúntate: ¿me obligan, me lo prohíben o me lo aconsejan?',
          'Ya puedes entender los carteles de cualquier piscina.',
        ],
      },
      {
        nombre: 'Build it',
        tipo: 'compone',
        oye: true,
        ayuda: [
          ['Afirmar', 'quién + modal + verbo'],
          ['Negar', "quién + modal + n't + verbo"],
          ['Preguntar', 'modal + quién + verbo'],
        ],
        frases: [
          f('Deberías llamar a tu abuela.', 'You should call your grandma.', 'Should y el verbo, sin «to».', ['to']),
          f('¿Puedo abrir la ventana?', 'Can I open the window?', 'Al preguntar, el modal va delante.', ['Do']),
          f(
            'Ella tiene que llevar uniforme.',
            'She has to wear a uniform.',
            'Have to cambia como un verbo normal: she has to.',
            ['have'],
          ),
          f('No hace falta que esperéis.', "You don't have to wait.", "Don't have to: podéis iros si queréis.", [
            "mustn't",
          ]),
        ],
        mision: [
          'Forma cuatro frases con modales.',
          'Detrás de can, must y should nunca va «to».',
          'Has usado should, can y have to en su sitio.',
        ],
      },
      {
        nombre: 'How sure are you?',
        tipo: 'responde',
        pide: 'Mira las pistas y decide lo seguro que estás.',
        ayuda: [
          ['must be', 'seguro que sí'],
          ['might be, could be', 'quizá'],
          ["can't be", 'seguro que no'],
        ],
        preguntas: [
          {
            p: 'The lights are on and I can hear music in the house.',
            ops: ['They must be at home.', "They can't be at home.", 'They mustn’t be at home.'],
            explica: 'Con esas pistas, seguro que están.',
          },
          {
            p: 'Lucy is in Australia this week. Is that her across the street?',
            ops: ["It can't be Lucy.", 'It must be Lucy.', 'It should be Lucy.'],
            explica: 'Es imposible: está en Australia.',
          },
          {
            p: "My keys aren't in my bag. I don't know where they are.",
            ops: ['They might be in the car.', 'They must be in the car.', "They can't be in the car."],
            explica: 'Es una posibilidad entre otras.',
          },
          {
            p: 'He has run 40 kilometres today.',
            ops: ['He must be tired.', 'He might be tired.', "He can't be tired."],
            explica: 'Después de 40 kilómetros no hay mucha duda.',
          },
        ],
        mision: [
          'Saca cuatro conclusiones a partir de las pistas.',
          'Must es casi seguro. Might es solo quizá.',
          'El mismo must sirve para obligar y para deducir.',
        ],
      },
    ],
  },
};
