import { cartel } from '../../../motor/dibujo.js';

const q = (hueco, a, b, explica) => ({ cita: hueco, p: '¿Qué va en el hueco?', ops: [a, b], explica });

export default {
  titulo: '¿Qué letra falta?',
  curso: '2.º a 4.º',
  texto: 'Completa palabras y descubre la regla que las explica.',
  cursos: {
    2: [
      'Hay letras que suenan igual y se escriben distinto. Con «a», «o» y «u» se escribe «c»; con «e» y con «i», «qu»: casa, queso.',
      'Delante de «p» y de «b» se escribe «m»: campo, bomba.',
    ],
    3: [
      'La «g» suena suave en «gato» y fuerte en «gente». Para que suene suave con «e» o «i», se pone una «u»: guitarra. Si esa «u» se pronuncia, lleva dos puntos: pingüino.',
      'La «r» se dobla cuando suena fuerte entre vocales: perro.',
    ],
    4: [
      'Se escriben con «b» las palabras que empiezan por bl- y br-, y los verbos en pasado como «cantaba». Se escriben con «v» muchos adjetivos acabados en -avo, -ivo y -eve.',
      'El verbo «haber» lleva «h»; «a ver», no: es mirar.',
    ],
    mas4: [['Aprender mirando', 'Leer mucho ayuda a recordar cómo es cada palabra. Si dudas, mira el diccionario.']],
  },
  dibujo: cartel('#dcfce7', ['ca_po', ['campo', '#15803d']]),
  taller: {
    pestana: 'Reglas',
    retos: [
      {
        nombre: 'C, qu y z',
        tipo: 'responde',
        ayuda: [
          ['ca, que, qui, co, cu', 'casa, queso'],
          ['za, ce, ci, zo, zu', 'zapato, cena'],
        ],
        mision: [
          'Completa palabras con «c», «qu» o «z».',
          'Mira la vocal que viene detrás.',
          'La vocal decide qué letra se escribe.',
        ],
        preguntas: [
          q('_eso', 'qu', 'c', 'Con «e», el sonido de «casa» se escribe «qu»: queso.'),
          q('_apato', 'z', 'c', 'Con «a» se escribe «z»: zapato.'),
          q('_ielo', 'c', 'z', 'Con «i» se escribe «c»: cielo.'),
          q('par_e', 'qu', 'c', 'Parque.'),
          q('lápi_es', 'c', 'z', 'Lápiz acaba en «z», pero en plural va delante de «e»: lápices.'),
        ],
      },
      {
        nombre: 'M antes de p y b',
        tipo: 'responde',
        ayuda: [
          ['Antes de p y b', 'm'],
          ['Antes de las demás', 'n'],
        ],
        mision: [
          'Decide entre «m» y «n».',
          'Fíjate en la letra que va justo detrás.',
          'Antes de «p» y «b» siempre va «m».',
        ],
        preguntas: [
          q('ca_po', 'm', 'n', 'Detrás hay una «p»: campo.'),
          q('i_vierno', 'n', 'm', 'Detrás hay una «v»: invierno.'),
          q('so_brero', 'm', 'n', 'Detrás hay una «b»: sombrero.'),
          q('ca_tar', 'n', 'm', 'Detrás hay una «t»: cantar.'),
        ],
      },
      {
        nombre: 'G, gu y gü',
        tipo: 'responde',
        ayuda: [
          ['ga, gue, gui, go, gu', 'gato, guitarra'],
          ['güe, güi', 'la u suena: pingüino'],
          ['ge, gi', 'suena fuerte: gente'],
        ],
        mision: [
          'Elige entre «g», «gu» y «gü».',
          'Di la palabra: ¿se oye la «u»?',
          'Los dos puntos de la «ü» se llaman diéresis.',
        ],
        preguntas: [
          q('_itarra', 'gu', 'g', 'La «u» no suena: guitarra.'),
          q('pin_ino', 'gü', 'gu', 'La «u» sí suena: pingüino.'),
          q('_ente', 'g', 'gu', 'Suena fuerte: gente.'),
          q('ju_ete', 'gu', 'gü', 'La «u» no suena: juguete.'),
          q('ci_eña', 'gü', 'gu', 'La «u» suena: cigüeña.'),
        ],
      },
      {
        nombre: 'B, v y h',
        tipo: 'responde',
        ayuda: [
          ['bl, br', 'con b'],
          ['-aba', 'cantaba, con b'],
          ['haber', 'con h'],
        ],
        mision: [
          'Resuelve las dudas entre «b» y «v», y con la «h».',
          'Busca una palabra de la misma familia.',
          'Las palabras de una familia comparten sus letras.',
        ],
        preguntas: [
          q('_lanco', 'b', 'v', '«bl» siempre es con «b»: blanco.'),
          q('salta_a', 'b', 'v', 'Los pasados en -aba son con «b»: saltaba.'),
          q('nue_o', 'v', 'b', 'Nuevo, como «novedad».'),
          q('No _ay nadie', 'h', 'nada', '«Hay» viene de «haber» y lleva «h».'),
          q('Voy _ ver qué pasa', 'a', 'ha', '«A ver» es mirar. No lleva «h».'),
        ],
      },
    ],
  },
};
