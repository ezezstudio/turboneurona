import { cartel } from '../../../motor/dibujo.js';

const f = (pide, frase, explica, sobran) => ({ pide, piezas: frase.split(' '), explica, sobran });

export default {
  titulo: 'Build the sentence',
  curso: '3.º a 6.º',
  texto: 'Ordena palabras en inglés para contar, negar y preguntar.',
  cursos: {
    3: [
      'En inglés se dice siempre quién hace la acción: «I like apples». No se puede quitar el «I».',
      'El adjetivo va delante del nombre: «a red car».',
    ],
    4: [
      'Con he, she o it, el verbo lleva una «s»: «She plays tennis».',
      "Para negar, se usa «don't» o «doesn't»: «I don't like milk», «He doesn't like milk».",
    ],
    5: [
      'Para preguntar, «do» o «does» van delante: «Do you like pizza?».',
      'Lo que pasa ahora mismo se dice con «be» y «-ing»: «They are playing».',
    ],
    6: [
      'El pasado de muchos verbos acaba en «-ed»: played. Otros cambian: go, went; see, saw.',
      'En las preguntas en pasado se usa «did», y el verbo vuelve a su forma normal: «Did you see it?».',
    ],
    mas5: [
      [
        'Cuándo usar cada uno',
        '«I play football on Mondays» es una costumbre. «I am playing football» es ahora mismo.',
      ],
    ],
    mas6: [['El futuro', "Para planes se usa «going to»: «I'm going to visit my grandma»."]],
  },
  dibujo: cartel('#e0f2fe', ['a car red', ['a red car', '#dc2626']]),
  taller: {
    pestana: 'Ayuda',
    retos: [
      {
        nombre: 'I like…',
        tipo: 'compone',
        ayuda: [
          ['I, you, we, they', 'like'],
          ['he, she, it', 'likes'],
          ['Adjetivo', 'delante del nombre'],
        ],
        mision: [
          'Forma frases sencillas en inglés.',
          'Empieza por quién.',
          'Primero quién, después el verbo y luego lo demás.',
        ],
        frases: [
          f('Me gustan las manzanas.', 'I like apples.', 'I like apples.', ['Me']),
          f('Tengo un coche rojo.', 'I have a red car.', '«Red» va delante de «car».'),
          f('Ella juega al tenis.', 'She plays tennis.', 'Con «she», el verbo lleva «s».', ['play']),
        ],
      },
      {
        nombre: 'Decir que no',
        tipo: 'compone',
        ayuda: [
          ['I, you, we, they', "don't"],
          ['he, she, it', "doesn't"],
          ['Con «be»', 'is not, are not'],
        ],
        mision: [
          'Forma tres frases negativas.',
          "Después de «doesn't», el verbo no lleva «s».",
          "La «s» se la queda «doesn't».",
        ],
        frases: [
          f('No me gusta la leche.', "I don't like milk.", "I don't like milk.", ["doesn't"]),
          f('Él no vive aquí.', "He doesn't live here.", "La «s» está en «doesn't».", ['lives']),
          f('No estamos cansados.', 'We are not tired.', 'Con «be» no hace falta «do».', ["don't"]),
        ],
      },
      {
        nombre: 'Preguntar',
        tipo: 'compone',
        ayuda: [
          ['Do you…?', 'yo, tú, nosotros, ellos'],
          ['Does she…?', 'él, ella'],
          ['Con «be»', 'Are you…?'],
        ],
        mision: [
          'Forma tres preguntas.',
          'La palabra con mayúscula va la primera.',
          'En inglés solo se pone el signo del final.',
        ],
        frases: [
          f('¿Te gusta la pizza?', 'Do you like pizza?', '«Do» abre la pregunta.'),
          f('¿Dónde vive ella?', 'Where does she live?', 'Primero la palabra que pregunta, luego «does».', ['lives']),
          f('¿Estás leyendo un libro?', 'Are you reading a book?', 'Ahora mismo: «be» y «-ing».', ['Do']),
        ],
      },
      {
        nombre: 'Ayer',
        tipo: 'compone',
        ayuda: [
          ['play', 'played'],
          ['go', 'went'],
          ['see', 'saw'],
          ['Preguntas y negaciones', "did, didn't"],
        ],
        mision: [
          'Forma frases en pasado.',
          "Con «did» o «didn't», el verbo vuelve a su forma normal.",
          '«Did» ya dice que es pasado: el verbo no lo repite.',
        ],
        frases: [
          f('Ayer jugamos al fútbol.', 'We played football yesterday.', '«Yesterday» suele ir al final.', ['play']),
          f('Ella fue al parque.', 'She went to the park.', '«Went» es el pasado de «go».', ['goed']),
          f('¿Viste la película?', 'Did you see the film?', 'Con «did», se dice «see», no «saw».', ['saw']),
          f('No comí carne.', "I didn't eat meat.", "Con «didn't», se dice «eat».", ['ate']),
        ],
      },
    ],
  },
};
