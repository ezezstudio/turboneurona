import { cartel } from '../../../motor/dibujo.js';

const w = (pide, piezas, explica, sobran = []) => ({ pide, piezas, explica, sobran });

export default {
  titulo: 'Word formation',
  curso: '1.º y 2.º',
  texto: 'Construye palabras en inglés con prefijos y sufijos, y elige la que pide cada frase.',
  cursos: {
    1: [
      'Una raíz da una familia entera: success, successful, successfully, succeed, unsuccessful. Antes de cambiar una palabra, decide qué hace falta en ese hueco: nombre, verbo, adjetivo o adverbio.',
      'El sufijo dice la clase: -tion, -ment, -ness e -ity dan nombres; -ful, -less, -able e -ous, adjetivos; -ly, casi siempre adverbios; -ise y -en, verbos.',
      'El prefijo cambia el significado, pero casi nunca la clase: happy y unhappy son adjetivos.',
    ],
    2: [
      'Muchas palabras necesitan dos o tres pasos: predict, predictable, unpredictable, unpredictably. Hazlos en orden, de dentro afuera.',
      'La raíz puede cambiar: strong, strength; deep, depth; decide, decision; choose, choice. Esas se aprenden una a una.',
      'Lee la frase entera antes de escribir. Muchas veces la gramática pide un adjetivo, pero el sentido lo quiere negativo.',
    ],
    mas1: [
      [
        'Los prefijos negativos',
        'im- delante de p y m, il- delante de l, ir- delante de r. un-, in- y dis- no tienen una regla fija: unhappy, incorrect, dishonest.',
      ],
      ['Adjetivos en -ly', 'Friendly, lonely y lively acaban en -ly y son adjetivos.'],
    ],
    mas2: [
      [
        '-ed y -ing',
        '-ed cuenta cómo se siente alguien y -ing, qué lo causa: I was bored because the talk was boring.',
      ],
      ['-ise y -ize', 'Las dos valen en inglés británico; en el estadounidense, solo -ize. Elige una y no la mezcles.'],
    ],
  },
  dibujo: cartel(
    '#e0e7ff',
    [
      ['un', '#dc2626'],
      ['predict', '#1e293b'],
      ['able', '#0369a1'],
    ],
    '#4f46e5',
  ),
  taller: {
    pestana: 'Affixes',
    retos: [
      {
        nombre: 'What kind of word?',
        tipo: 'clasifica',
        pide: 'Mira el final de cada palabra y di de qué clase es.',
        cajas: [
          ['n', 'Noun'],
          ['a', 'Adjective'],
          ['v', 'Verb'],
          ['d', 'Adverb'],
        ],
        ayuda: [
          ['Nombre', '-tion, -ment, -ness, -ity, -ship'],
          ['Adjetivo', '-ful, -less, -able, -ous, -ive'],
          ['Verbo', '-en, -ise, -ify'],
          ['Adverbio', '-ly'],
        ],
        cosas: [
          ['darkness', 'n', '-ness hace nombres a partir de adjetivos.'],
          ['friendship', 'n', '-ship hace nombres abstractos.'],
          ['improvement', 'n', '-ment hace nombres a partir de verbos.'],
          ['dangerous', 'a', '-ous hace adjetivos.'],
          ['homeless', 'a', '-less es «sin».'],
          ['friendly', 'a', 'acaba en -ly, pero describe a alguien: a friendly dog.'],
          ['widen', 'v', '-en: hacer algo más ancho.'],
          ['simplify', 'v', '-ify: hacer simple.'],
          ['hardly', 'd', 'es «apenas». «Mucho» o «duro» es hard, sin -ly.'],
          ['carefully', 'd', 'dice cómo se hace algo.'],
        ],
        mision: [
          'Clasifica diez palabras por su final.',
          'Una de las que acaban en -ly no es adverbio.',
          'El sufijo casi siempre delata la clase.',
        ],
      },
      {
        nombre: 'Negative prefixes',
        tipo: 'clasifica',
        pide: '¿Con qué prefijo se niega cada palabra?',
        cajas: [
          ['un', 'un-'],
          ['in', 'in-, im-, il-, ir-'],
          ['dis', 'dis-'],
        ],
        ayuda: [
          ['Con p o m', 'im-'],
          ['Con l', 'il-'],
          ['Con r', 'ir-'],
        ],
        cosas: [
          ['fair', 'un', 'unfair, injusto.'],
          ['reliable', 'un', 'unreliable. Empieza por r, pero no sigue la regla de ir-.'],
          ['known', 'un', 'unknown, desconocido.'],
          ['possible', 'in', 'impossible.'],
          ['legal', 'in', 'illegal.'],
          ['responsible', 'in', 'irresponsible.'],
          ['accurate', 'in', 'inaccurate, inexacto.'],
          ['honest', 'dis', 'dishonest.'],
          ['agree', 'dis', 'disagree, no estar de acuerdo.'],
          ['appear', 'dis', 'disappear, con una sola s y dos pes.'],
        ],
        mision: [
          'Niega diez palabras.',
          'Con los verbos es más frecuente dis-.',
          'Mira la primera letra, pero comprueba en el diccionario.',
        ],
      },
      {
        nombre: 'Step by step',
        tipo: 'compone',
        pide: 'Toca las partes de la palabra en orden.',
        junta: '',
        ayuda: [
          ['Orden', 'prefijo + raíz + sufijos'],
          ['Ortografía', 'La «e» final suele caer delante de vocal: believe, believable'],
        ],
        frases: [
          w('Que no se puede predecir (PREDICT).', ['un', 'predict', 'able'], 'Unpredictable: adjetivo negativo.', [
            'ful',
          ]),
          w(
            'De una manera cuidadosa (CARE).',
            ['care', 'ful', 'ly'],
            'Carefully: primero el adjetivo, careful, y luego el adverbio.',
            ['less'],
          ),
          w(
            'El hecho de ser irresponsable (RESPONSIBLE).',
            ['ir', 'responsibil', 'ity'],
            'Irresponsibility: -ible pasa a -ibil delante de -ity.',
            ['un', 'ness'],
          ),
          w('Entender mal (UNDERSTAND).', ['mis', 'under', 'stand'], 'Misunderstand: mis- es «mal».', ['dis']),
          w('Falta de empleo (EMPLOY).', ['un', 'employ', 'ment'], 'Unemployment: paro.', ['dis', 'er']),
        ],
        mision: [
          'Construye cinco palabras por partes.',
          'Busca primero la raíz.',
          'De dentro afuera: raíz, adjetivo, negación, adverbio.',
        ],
      },
      {
        nombre: 'Fill the gap',
        tipo: 'responde',
        pide: 'Decide primero qué clase de palabra pide el hueco.',
        ayuda: [
          ['Tras a, the, my', 'nombre, o adjetivo y nombre'],
          ['Tras be, seem, look', 'adjetivo'],
          ['Junto a un verbo', 'adverbio'],
        ],
        preguntas: [
          {
            cita: 'The new law was a complete ______. (FAIL)',
            p: '¿Qué va en el hueco?',
            ops: ['failure', 'failing', 'failed'],
            explica: 'Tras «a complete» hace falta un nombre.',
          },
          {
            cita: 'He drove so ______ that we were scared. (CARE)',
            p: '¿Qué va en el hueco?',
            ops: ['carelessly', 'carefully', 'careless'],
            explica: 'Un adverbio, y negativo: si no, no habrían tenido miedo.',
          },
          {
            cita: 'She lifted the box with all her ______. (STRONG)',
            p: '¿Qué va en el hueco?',
            ops: ['strength', 'strongness', 'stronger'],
            explica: 'Strong cambia de vocal: strength.',
          },
          {
            cita: 'The film was so ______ that I fell asleep. (BORE)',
            p: '¿Qué va en el hueco?',
            ops: ['boring', 'bored', 'boredom'],
            explica: 'La película causa el aburrimiento: -ing.',
          },
          {
            cita: 'We need to ______ the bridge. It is too narrow. (WIDE)',
            p: '¿Qué va en el hueco?',
            ops: ['widen', 'width', 'widely'],
            explica: 'Tras «to» va un verbo: widen.',
          },
          {
            cita: 'It is highly ______ that they will win. They have lost every match. (LIKE)',
            p: '¿Qué va en el hueco?',
            ops: ['unlikely', 'likely', 'dislike'],
            explica: 'Los dos encajan en la gramática. El sentido pide el negativo.',
          },
        ],
        mision: [
          'Completa seis frases.',
          'Primero la clase, después el sentido: ¿positivo o negativo?',
          'En dos de las seis, la gramática no bastaba.',
        ],
      },
    ],
  },
};
