import { cartel } from '../../../motor/dibujo.js';

const q = (cita, palabra, ops, explica) => ({ cita, p: `¿Qué quiere decir aquí «${palabra}»?`, ops, explica });

export default {
  titulo: 'False friends',
  curso: '3.º y 4.º',
  texto: 'Palabras inglesas que se parecen a una española y no son lo que parecen.',
  cursos: {
    3: [
      'Muchas palabras inglesas se parecen a las nuestras y quieren decir lo mismo: hospital, music, important. Vienen del latín o del francés.',
      'Otras se parecen y engañan: son falsos amigos. Library no es librería, sino biblioteca. Parents no son parientes, sino los padres.',
    ],
    4: [
      "El contexto te avisa. Si con el significado que se te ocurre la frase queda rara, desconfía: «I'm embarrassed» lo puede decir cualquiera, y quiere decir que le da vergüenza.",
      'Algunos son amigos a medias. Actually quiere decir «en realidad», no «actualmente». Pero animal es siempre animal.',
    ],
    mas3: [
      ['Cómo aprenderlos', 'De dos en dos, y con una frase: «I bought it in a bookshop and read it in the library».'],
    ],
    mas4: [
      [
        'Por qué existen',
        'Dos palabras con el mismo origen cambian de sentido por separado. Assist significó «estar presente» y hoy en inglés es «ayudar».',
      ],
      [
        'Los siguientes',
        'realise, darse cuenta; attend, asistir; assist, ayudar; support, apoyar; success, éxito; exit, salida.',
      ],
    ],
  },
  dibujo: cartel('#ffedd5', ['library', ['≠ librería', '#dc2626'], ['= biblioteca', '#15803d']], '#d97706'),
  taller: {
    pestana: 'Pairs',
    retos: [
      {
        nombre: 'Friend or false friend?',
        tipo: 'clasifica',
        pide: '¿Quiere decir lo que parece?',
        cajas: [
          ['v', 'Sí: amigo de verdad'],
          ['f', 'No: falso amigo'],
        ],
        cosas: [
          ['hospital', 'v', 'es hospital.'],
          ['important', 'v', 'es importante.'],
          ['different', 'v', 'es diferente.'],
          ['animal', 'v', 'es animal.'],
          ['carpet', 'f', 'es alfombra. Carpeta es folder.'],
          ['library', 'f', 'es biblioteca. Librería es bookshop.'],
          ['parents', 'f', 'son los padres. Parientes son relatives.'],
          ['exit', 'f', 'es salida. Éxito es success.'],
          ['constipated', 'f', 'es estreñido. Estar constipado es to have a cold.'],
        ],
        mision: [
          'Separa los amigos de los falsos amigos.',
          'Cuatro son de fiar. Los otros cinco engañan.',
          'Fiarse del parecido acierta muchas veces, pero no siempre.',
        ],
      },
      {
        nombre: 'In context',
        tipo: 'responde',
        pide: 'Lee la frase entera antes de contestar.',
        ayuda: [['Truco', 'Prueba tu respuesta dentro de la frase. ¿Tiene sentido?']],
        preguntas: [
          q(
            'I fell in front of the whole class. I was so embarrassed!',
            'embarrassed',
            ['Con mucha vergüenza', 'Embarazada', 'Enfadada'],
            'Embarazada es pregnant.',
          ),
          q(
            "People think he's Italian. Actually, he's from Greece.",
            'actually',
            ['En realidad', 'Actualmente', 'A veces'],
            'Actualmente es currently o nowadays.',
          ),
          q(
            'She is very sensitive. She cries at sad films.',
            'sensitive',
            ['Sensible', 'Sensata', 'Simpática'],
            'Sensata es sensible, justo al revés.',
          ),
          q(
            "I didn't realise it was so late.",
            'realise',
            ['Darse cuenta', 'Realizar', 'Creer'],
            'Realizar algo es to carry out, o simplemente to do.',
          ),
          q(
            'We attended the meeting on Friday.',
            'attended',
            ['Asistimos', 'Atendimos', 'Anulamos'],
            'To assist, en cambio, es ayudar.',
          ),
          q(
            "I can't support this idea. It's unfair.",
            'support',
            ['Apoyar', 'Soportar', 'Recordar'],
            "No soportar algo es can't stand.",
          ),
        ],
        mision: [
          'Descubre seis falsos amigos por el contexto.',
          'La otra frase suele dar la pista.',
          'Leer la frase entera vale más que buscar una palabra suelta.',
        ],
      },
      {
        nombre: 'Say it right',
        tipo: 'compone',
        pide: 'Forma la frase. Cuidado: hay un falso amigo entre las piezas.',
        ayuda: [
          ['librería', 'bookshop'],
          ['carpeta', 'folder'],
          ['éxito', 'success'],
          ['resfriado', 'cold'],
        ],
        oye: true,
        frases: [
          {
            pide: 'Compré este libro en una librería.',
            piezas: ['I bought', 'this book', 'in a', 'bookshop.'],
            sobran: ['library.'],
            explica: 'En una library los libros se prestan.',
          },
          {
            pide: 'Tus notas están en la carpeta azul.',
            piezas: ['Your notes', 'are in', 'the blue', 'folder.'],
            sobran: ['carpet.'],
            explica: 'Carpet es alfombra.',
          },
          {
            pide: 'La obra fue un éxito.',
            piezas: ['The play', 'was', 'a', 'success.'],
            sobran: ['exit.'],
            explica: 'Exit es la salida, como en las puertas del cine.',
          },
          {
            pide: 'Estoy resfriado.',
            piezas: ['I', 'have got', 'a', 'cold.'],
            sobran: ['constipated.'],
            explica: 'Con constipated dirías otra cosa bien distinta.',
          },
        ],
        mision: [
          'Di cuatro frases sin caer en la trampa.',
          'La pieza que sobra es la que más se parece al español.',
          'Bookshop, folder, success y cold: cuatro que ya no te engañan.',
        ],
      },
      {
        nombre: 'Pairs',
        tipo: 'responde',
        pide: 'Ahora, al revés: del español al inglés.',
        preguntas: [
          {
            p: '¿Cómo se dice «mis parientes»?',
            ops: ['my relatives', 'my parents', 'my familiars'],
            explica: 'My parents son solo tu padre y tu madre.',
          },
          {
            p: '¿Cómo se dice «una persona sensata»?',
            ops: ['a sensible person', 'a sensitive person', 'a sensation person'],
            explica: 'Sensible, en inglés, es quien piensa las cosas.',
          },
          {
            p: '¿Cómo se dice «actualmente vivo aquí»?',
            ops: ['I currently live here.', 'I actually live here.', 'I eventually live here.'],
            explica: 'Eventually tampoco es «eventualmente»: es «al final».',
          },
          {
            p: '¿Cómo se dice «una fábrica»?',
            ops: ['a factory', 'a fabric', 'a fabrication'],
            explica: 'Fabric es tela.',
          },
          {
            p: '¿Cómo se dice «una discusión», si es una pelea con palabras?',
            ops: ['an argument', 'a discussion', 'a dispute of ideas'],
            explica: 'En una discussion se habla con calma. An argument es una pelea.',
          },
        ],
        mision: [
          'Traduce cinco expresiones.',
          'Si se parece demasiado, desconfía.',
          'Ya los reconoces en las dos direcciones.',
        ],
      },
    ],
  },
};
