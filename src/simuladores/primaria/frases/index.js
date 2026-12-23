import { cartel } from '../../../motor/dibujo.js';

export default {
  titulo: 'Ordena la frase',
  curso: '1.º a 3.º',
  texto: 'Coloca las palabras para que la frase diga algo.',
  cursos: {
    1: [
      'Una frase dice algo completo. Empieza con mayúscula y acaba con un punto.',
      'Las palabras tienen que ir en orden para que se entienda.',
    ],
    2: [
      'Una frase puede contar algo, preguntar o mostrar sorpresa. Las preguntas llevan dos signos: ¿ al principio y ? al final.',
      'Entre palabra y palabra se deja un espacio.',
    ],
    3: [
      'Casi siempre se dice primero quién y después qué hace. Pero se puede empezar por otra parte: «Por la tarde, Ana lee».',
      'En una lista, las comas separan las cosas y la última lleva «y».',
    ],
    mas3: [['Afirmar y negar', 'Para negar, se pone «no» justo delante del verbo: «Ana no lee».']],
  },
  dibujo: cartel('#ede9fe', ['gato El duerme.', ['El gato duerme.', '#6d28d9']], '#7c3aed'),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'Frases cortas',
        tipo: 'compone',
        mision: [
          'Ordena tres frases cortas.',
          'Busca la palabra con mayúscula: va la primera.',
          'La mayúscula y el punto marcan el principio y el final.',
        ],
        frases: [
          { pide: '¿Qué hace el gato?', piezas: ['El', 'gato', 'duerme.'], explica: 'Quién y qué hace.' },
          { pide: '¿Qué come Lola?', piezas: ['Lola', 'come', 'una', 'pera.'], explica: 'Quién, qué hace y qué come.' },
          { pide: '¿De qué color es el cielo?', piezas: ['El', 'cielo', 'es', 'azul.'], explica: 'Cómo es.' },
        ],
      },
      {
        nombre: 'Preguntas',
        tipo: 'compone',
        mision: [
          'Ordena preguntas y exclamaciones.',
          'Los signos del principio van pegados a la primera palabra.',
          'En español, los signos se abren y se cierran.',
        ],
        frases: [
          { pide: 'Quieres saber el nombre', piezas: ['¿Cómo', 'te', 'llamas?'], explica: 'Es una pregunta.' },
          {
            pide: 'Quieres saber dónde está tu mochila',
            piezas: ['¿Dónde', 'está', 'mi', 'mochila?'],
            explica: '«Dónde» lleva tilde cuando pregunta.',
          },
          {
            pide: 'Te gusta mucho el pastel',
            piezas: ['¡Qué', 'rico', 'está', 'el', 'pastel!'],
            explica: 'Es una exclamación.',
          },
        ],
      },
      {
        nombre: 'Frases largas',
        tipo: 'compone',
        mision: [
          'Ordena frases con más datos.',
          'Empieza por quién y sigue con qué hace.',
          'Dónde y cuándo suelen ir al final, pero se pueden mover.',
        ],
        frases: [
          {
            pide: 'Di quién, qué hace y dónde',
            piezas: ['Mis', 'primos', 'juegan', 'en', 'el', 'parque.'],
            explica: 'Quién, qué hace y dónde.',
          },
          {
            pide: 'Haz una lista',
            piezas: ['Compré', 'pan,', 'leche', 'y', 'huevos.'],
            explica: 'La coma separa y la «y» cierra la lista.',
          },
          {
            pide: 'Di lo contrario de «Hoy llueve»',
            piezas: ['Hoy', 'no', 'llueve.'],
            explica: 'El «no» va delante del verbo.',
          },
          {
            pide: 'Empieza por cuándo',
            piezas: ['Por', 'la', 'noche,', 'salen', 'las', 'estrellas.'],
            explica: 'Si empiezas por cuándo, puedes poner una coma detrás.',
          },
        ],
      },
    ],
  },
};
