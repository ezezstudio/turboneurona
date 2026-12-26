import { cartel } from '../../../motor/dibujo.js';

/* Una frase para poner mayúsculas: las palabras que la llevan van con un asterisco delante */
const frase = (t, porques = {}) =>
  t
    .split(' ')
    .map(p =>
      p[0] === '*' ? [p.slice(1), 'm', porques[p.slice(1)] ?? 'Es la primera palabra de la frase.'] : [p, 'n', ''],
    );

export default {
  titulo: 'Mayúsculas y puntos',
  curso: '1.º y 2.º',
  texto: 'Descubre qué palabras empiezan con letra grande y dónde acaba cada frase.',
  cursos: {
    1: [
      'Al empezar a escribir, la primera letra es grande: es una mayúscula.',
      'También llevan mayúscula los nombres de las personas y los de los animales que tienen nombre: Lucía, Toby.',
      'Cuando una frase termina, se pone un punto.',
    ],
    2: [
      'Después de un punto se empieza otra vez con mayúscula.',
      'Llevan mayúscula los nombres propios: personas, países, ciudades, ríos y planetas. Los días, los meses y los animales en general van con minúscula: lunes, enero, perro.',
    ],
    mas2: [
      [
        'Punto y seguido, punto y aparte',
        'Si sigues hablando de lo mismo, escribes al lado: punto y seguido. Si cambias de tema, bajas a otra línea: punto y aparte.',
      ],
      ['Con tilde también', 'Las mayúsculas llevan tilde igual que las minúsculas: Álvaro, África.'],
    ],
  },
  dibujo: cartel('#fef9c3', [['Aa', '#0369a1'], 'Mi perro.'], '#dc2626'),
  taller: {
    pestana: 'La regla',
    retos: [
      {
        nombre: '¿Grande o pequeña?',
        tipo: 'clasifica',
        pide: 'Todas están en minúscula. ¿Cuáles tienen que cambiar?',
        cajas: [
          ['m', 'Con mayúscula'],
          ['n', 'Con minúscula'],
        ],
        ayuda: [
          ['Mayúscula', 'el nombre de una persona, una ciudad, un país o un río'],
          ['Minúscula', 'el nombre de una cosa cualquiera'],
        ],
        cosas: [
          ['lucía', 'm', 'es el nombre de una niña: Lucía.'],
          ['mesa', 'n', 'hay muchas mesas.'],
          ['perú', 'm', 'es un país: Perú.'],
          ['perro', 'n', 'hay muchos perros. Si tiene nombre, como Toby, ese sí lleva mayúscula.'],
          ['sevilla', 'm', 'es una ciudad: Sevilla.'],
          ['martes', 'n', 'los días de la semana van con minúscula.'],
          ['hugo', 'm', 'es el nombre de un niño: Hugo.'],
          ['río', 'n', 'río es una palabra cualquiera. Amazonas es su nombre.'],
          ['amazonas', 'm', 'es el nombre de un río: Amazonas.'],
        ],
        mision: [
          'Separa los nombres propios de las demás palabras.',
          'Pregúntate: ¿es el nombre de alguien o de un lugar?',
          'Los nombres propios empiezan siempre con mayúscula.',
        ],
      },
      {
        nombre: 'Pon las mayúsculas',
        tipo: 'analiza',
        pide: 'Elige «Mayúscula» o «Minúscula» y toca cada palabra.',
        etiquetas: [
          ['m', 'Mayúscula'],
          ['n', 'Minúscula'],
        ],
        falla: 'Mira si empieza la frase o si es un nombre propio.',
        textos: [
          frase('*mi perro se llama *toby.', { toby: '', 'toby.': 'Es el nombre del perro.' }),
          frase('*ayer vino *clara a casa.', { clara: 'Es el nombre de una persona.' }),
          frase('*llueve. *no salimos al patio.', { no: 'Va después de un punto.' }),
        ],
        mision: [
          'Revisa tres textos palabra a palabra.',
          'Hay dos mayúsculas en cada uno.',
          'Al principio, después de punto y en los nombres propios.',
        ],
      },
      {
        nombre: '¿Dónde va el punto?',
        tipo: 'responde',
        pide: 'Lee en voz alta. Donde te paras, va un punto.',
        preguntas: [
          {
            p: '¿Cuál está bien escrita?',
            ops: ['El gato duerme. La niña lee.', 'El gato. duerme la niña lee.', 'El gato duerme la. Niña lee.'],
            explica: 'Son dos frases: una del gato y otra de la niña.',
          },
          {
            p: '¿Cuál está bien escrita?',
            ops: ['Tengo sed. Quiero agua.', 'Tengo sed. quiero agua.', 'tengo sed. Quiero agua.'],
            explica: 'Mayúscula al empezar y después del punto.',
          },
          {
            p: '¿Cuál está bien escrita?',
            ops: ['Mi amiga Nora vive en Chile.', 'Mi amiga nora vive en chile.', 'Mi Amiga Nora vive en Chile.'],
            explica: 'Nora y Chile son nombres propios. Amiga, no.',
          },
          {
            p: '¿Cuántas frases hay? «Hace sol. Vamos al parque. Llevo la pelota.»',
            ops: ['Tres', 'Dos', 'Una'],
            explica: 'Cuenta los puntos: hay tres.',
          },
        ],
        mision: [
          'Elige las frases bien escritas.',
          'Busca primero el punto y mira la letra que viene después.',
          'El punto separa ideas. Así se entiende mejor.',
        ],
      },
      {
        nombre: 'Monta la frase',
        tipo: 'compone',
        pide: 'Toca las palabras en orden.',
        ayuda: [
          ['Primera', 'la que tiene mayúscula'],
          ['Última', 'la que tiene punto'],
        ],
        frases: [
          {
            pide: '¿Qué hace el pez?',
            piezas: ['El', 'pez', 'nada.'],
            explica: '¡Bien! Empieza con mayúscula y acaba con punto.',
          },
          {
            pide: '¿Qué come Martín?',
            piezas: ['Martín', 'come', 'una', 'pera.'],
            explica: 'Martín es la primera palabra y además es un nombre propio.',
          },
          {
            pide: '¿Dónde está mi abuela?',
            piezas: ['Mi', 'abuela', 'está', 'en', 'Cuba.'],
            explica: 'Cuba lleva mayúscula porque es un país.',
          },
        ],
        mision: [
          'Monta tres frases.',
          'La mayúscula te dice cuál va primero.',
          'La mayúscula abre la frase y el punto la cierra.',
        ],
      },
    ],
  },
};
