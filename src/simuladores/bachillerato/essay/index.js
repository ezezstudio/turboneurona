import { lamina } from '../../../motor/dibujo.js';

const l = (cita, ops, explica) => ({ cita, p: '¿Qué conector encaja?', ops, explica });

export default {
  titulo: 'Build an essay',
  curso: '1.º y 2.º',
  texto: 'Ordena, enlaza y mejora un texto de opinión en inglés.',
  cursos: {
    1: [
      'Un texto de opinión tiene cuatro partes: presentas el tema, das un argumento a favor y otro en contra, o dos a favor, y cierras con tu opinión.',
      'Cada párrafo desarrolla una sola idea. La primera frase la dice, topic sentence, y las siguientes la explican o ponen un ejemplo.',
      'Los conectores enseñan el camino: firstly, however, for example, in conclusion.',
    ],
    2: [
      'Dos tipos de essay. En el de opinión dices lo que piensas desde el principio y lo defiendes. En el for and against pesas las dos partes y decides al final.',
      'Cuida la gramática del conector. Although une dos frases con sujeto y verbo. Despite va con un nombre o con -ing. However empieza frase nueva y lleva coma.',
      "El registro es formal: do not en lugar de don't, many people en lugar de loads of people.",
    ],
    mas1: [
      [
        'Antes de escribir',
        'Dedica cinco minutos a un esquema con tres o cuatro ideas. Se tarda menos en total, y no te repites.',
      ],
    ],
    mas2: [
      ['No es un puzle de conectores', 'Uno o dos por párrafo bastan. Si los pones en todas las frases, estorban.'],
      [
        'Al terminar',
        'Busca tres errores típicos: la «s» de la tercera persona, sujetos que faltan (is important en vez de it is important) y people con verbo en singular.',
      ],
    ],
  },
  dibujo: lamina('#f1f5f9', d => {
    d.caja(44, 8, 72, 80, '#fff', { trazo: '#94a3b8', g: 2 });
    [
      ['#0369a1', 16, 2],
      ['#d97706', 32, 3],
      ['#15803d', 53, 3],
      ['#7c3aed', 74, 2],
    ].forEach(([c, y, n]) => {
      d.caja(50, y - 2, 4, n * 6, c, { r: 1 });
      for (let i = 0; i < n; i++) d.segmento(60, y + 1 + i * 6, i === n - 1 ? 90 : 109, y + 1 + i * 6, c, 2.5);
    });
  }),
  taller: {
    pestana: 'Toolkit',
    retos: [
      {
        nombre: 'Put it in order',
        tipo: 'ordena',
        pide: 'Should schools start later? Toca las frases en el orden del texto.',
        ayuda: [
          ['1', 'Tema'],
          ['2', 'Primer argumento y su prueba'],
          ['3', 'Lo que dicen los demás, y la respuesta'],
          ['4', 'Conclusión'],
        ],
        cosas: [
          ['Many secondary schools start at eight, but is that a good idea?', 'Presenta el tema.'],
          ['Firstly, teenagers need more sleep than adults.', 'Primer argumento.'],
          [
            'For this reason, many of them are tired in their first lesson.',
            '«This reason» es el sueño de la frase anterior.',
          ],
          ['On the other hand, some parents start work early.', 'Lo que se puede decir en contra.'],
          ['However, schools could open a study room for those students.', 'Contesta a la objeción de los padres.'],
          ['In conclusion, I believe a later start would help most students.', 'La opinión, al final.'],
        ],
        mision: [
          'Ordena el texto sobre el horario de clases.',
          'Busca a qué se refieren «this reason» y «those students».',
          'Los conectores y palabras como «this» o «those» atan unas frases a otras.',
        ],
      },
      {
        nombre: 'What is it for?',
        tipo: 'clasifica',
        pide: '¿Para qué sirve cada conector?',
        cajas: [
          ['a', 'Añadir'],
          ['c', 'Oponer'],
          ['r', 'Consecuencia'],
          ['e', 'Ejemplo'],
        ],
        cosas: [
          ['Furthermore', 'a', 'suma otra idea, en registro formal.'],
          ['In addition', 'a', 'además.'],
          ['What is more', 'a', 'es más.'],
          ['Nevertheless', 'c', 'sin embargo, muy formal.'],
          ['Whereas', 'c', 'mientras que: compara dos cosas.'],
          ['Despite', 'c', 'a pesar de, y detrás un nombre o -ing.'],
          ['Therefore', 'r', 'por lo tanto.'],
          ['As a result', 'r', 'como consecuencia.'],
          ['For instance', 'e', 'es lo mismo que for example.'],
          ['Such as', 'e', 'como, dentro de la frase.'],
        ],
        mision: [
          'Reparte diez conectores.',
          'Hay tres que oponen ideas.',
          'Con dos de cada grupo tienes para cualquier texto.',
        ],
      },
      {
        nombre: 'Link the ideas',
        tipo: 'responde',
        pide: 'Fíjate en el sentido y también en lo que va detrás.',
        ayuda: [
          ['although', 'sujeto + verbo'],
          ['despite, in spite of', 'nombre o -ing'],
          ['however,', 'frase nueva, con coma'],
          ['because', 'sujeto + verbo'],
          ['because of', 'nombre'],
        ],
        preguntas: [
          l(
            '______ it was raining, they finished the race.',
            ['Although', 'Despite', 'However,'],
            'Detrás hay sujeto y verbo: although.',
          ),
          l(
            '______ the rain, they finished the race.',
            ['Despite', 'Although', 'Because of'],
            'The rain es un nombre. Because of diría lo contrario.',
          ),
          l(
            'Electric cars are quiet. ______ they are still expensive.',
            ['However,', 'Although,', 'Despite'],
            'Hay un punto antes: hace falta however con su coma.',
          ),
          l(
            'The match was cancelled ______ the snow.',
            ['because of', 'because', 'so'],
            'Con un nombre detrás, because of.',
          ),
          l(
            'Phones are useful. ______, they can distract us in class.',
            ['On the other hand', 'For instance', 'Therefore'],
            'Se pasa a la otra parte del asunto.',
          ),
        ],
        mision: [
          'Enlaza cinco parejas de ideas.',
          'Mira si detrás del hueco hay un verbo con su sujeto.',
          'El significado no basta: cada conector pide su construcción.',
        ],
      },
      {
        nombre: 'Inside a paragraph',
        tipo: 'analiza',
        etiquetas: [
          ['t', 'Topic sentence'],
          ['r', 'Reason'],
          ['e', 'Example'],
          ['c', 'Closing'],
        ],
        ayuda: [
          ['Topic sentence', 'la idea del párrafo'],
          ['Reason', 'por qué'],
          ['Example', 'un caso concreto'],
          ['Closing', 'cierra o enlaza'],
        ],
        textos: [
          [
            ['Learning to cook at school would be useful.', 't', 'Dice de qué va el párrafo.'],
            ['Young people who cannot cook often depend on ready meals.', 'r', 'Explica por qué sería útil.'],
            [
              'For instance, a simple vegetable soup costs very little and takes twenty minutes.',
              'e',
              'Un caso concreto.',
            ],
            ['In short, a few lessons could improve their health and save them money.', 'c', 'Recoge lo dicho.'],
          ],
          [
            ['There are also good reasons to protect small shops.', 't', '«Also» lo une al párrafo anterior.'],
            ['They keep streets alive, because people stop and talk there.', 'r', 'Lleva because.'],
            [
              'When the bakery in my street closed, the square became empty.',
              'e',
              'Una experiencia propia también es un ejemplo.',
            ],
            ['This is why local councils should support them.', 'c', 'Saca la consecuencia.'],
          ],
        ],
        mision: [
          'Encuentra las partes de dos párrafos.',
          'La topic sentence suele ir la primera.',
          'Idea, razón, ejemplo y cierre: con eso tienes un párrafo.',
        ],
      },
      {
        nombre: 'Make it formal',
        tipo: 'responde',
        pide: 'Elige la versión que pondrías en un examen.',
        preguntas: [
          {
            p: "Kids don't like getting up early.",
            ops: [
              'Many teenagers do not enjoy getting up early.',
              "Kids hate getting up early, don't they?",
              'Kids are not liking getting up early.',
            ],
            explica: 'Sin contracciones y con una palabra más neutra que kids.',
          },
          {
            p: 'There are loads of problems with this.',
            ops: [
              'This raises several problems.',
              'This has got tons of problems.',
              'There is many problems with this.',
            ],
            explica: 'Loads y tons son de conversación.',
          },
          {
            p: 'I think that is important to recycle.',
            ops: [
              'I believe that it is important to recycle.',
              'I think is important to recycle.',
              'In my opinion is important to recycle.',
            ],
            explica: 'En inglés el sujeto no se quita: it is important.',
          },
          {
            p: 'People is worried about prices.',
            ops: [
              'People are worried about prices.',
              'The people is worried about prices.',
              'Peoples are worried about prices.',
            ],
            explica: 'People es plural.',
          },
        ],
        mision: [
          'Mejora cuatro frases.',
          'Busca contracciones, palabras coloquiales y sujetos que faltan.',
          'Son los cuatro arreglos que más suben la nota de un texto.',
        ],
      },
    ],
  },
};
