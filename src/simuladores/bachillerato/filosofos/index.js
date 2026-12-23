import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Los filósofos en su tiempo',
  curso: '2.º',
  texto: 'Ordena autores y relaciona cada idea con quien la pensó.',
  cursos: {
    2: [
      'Cada filósofo contesta a los problemas de su tiempo y a los que pensaron antes que él. Aristóteles discute con Platón; Kant, con los racionalistas y los empiristas; Nietzsche, con todos.',
      'Hay preguntas que vuelven siempre: ¿qué es real?, ¿qué podemos conocer?, ¿qué debo hacer?, ¿cómo vivir juntos?',
      'En un comentario de texto conviene decir de qué trata, explicar los conceptos con las palabras del autor, relacionarlo con otros y valorarlo con razones.',
    ],
    mas2: [
      [
        'Racionalismo y empirismo',
        'Para Descartes, la razón tiene ideas innatas. Para Hume, todo conocimiento viene de la experiencia. Kant los une: la experiencia da los datos y la mente les pone la forma.',
      ],
      [
        'Filósofas',
        'Hipatia de Alejandría, Mary Wollstonecraft, Hannah Arendt, Simone de Beauvoir o María Zambrano, primera mujer en recibir el Premio Cervantes, en 1988.',
      ],
      [
        'Los de la sospecha',
        'Paul Ricoeur llamó «maestros de la sospecha» a Marx, Nietzsche y Freud: los tres buscan qué se esconde debajo de lo que creemos.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'En su tiempo',
        tipo: 'ordena',
        cosas: [
          ['Platón', '427-347 a. C.'],
          ['Aristóteles', '384-322 a. C.'],
          ['Agustín de Hipona', '354-430'],
          ['Tomás de Aquino', '1225-1274'],
          ['Descartes', '1596-1650'],
          ['Hume', '1711-1776'],
          ['Kant', '1724-1804'],
          ['Marx', '1818-1883'],
          ['Nietzsche', '1844-1900'],
          ['Hannah Arendt', '1906-1975'],
        ],
        mision: [
          'Ordena a los diez.',
          'Entre Aristóteles y Tomás de Aquino hay casi 1.600 años.',
          'Saber quién va antes ayuda a saber a quién contesta.',
        ],
      },
      {
        nombre: 'Una idea, un autor',
        tipo: 'clasifica',
        cajas: [
          ['pl', 'Platón'],
          ['de', 'Descartes'],
          ['hu', 'Hume'],
          ['ka', 'Kant'],
          ['ma', 'Marx'],
          ['ni', 'Nietzsche'],
        ],
        cosas: [
          ['El mito de la caverna', 'pl', 'Lo que vemos son sombras de las Ideas.'],
          ['«Pienso, luego existo»', 'de', 'La primera verdad de la que no puede dudar.'],
          [
            'No percibimos la causa, solo que una cosa sigue a otra',
            'hu',
            'La costumbre nos hace esperar que se repita.',
          ],
          ['El imperativo categórico', 'ka', 'Una norma que vale sin condiciones.'],
          ['La plusvalía', 'ma', 'El valor que crea el trabajador y se queda el dueño.'],
          ['El eterno retorno y el superhombre', 'ni', 'Vive de forma que quisieras repetirlo todo.'],
          [
            'El alma tiene tres partes, como la ciudad',
            'pl',
            'Razón, ánimo y deseo; gobernantes, guardianes y productores.',
          ],
          ['La duda metódica', 'de', 'Dudar de todo para encontrar algo seguro.'],
          ['La alienación en el trabajo', 'ma', 'El trabajador siente ajeno lo que produce.'],
          ['El espacio y el tiempo los pone el sujeto', 'ka', 'Son formas de la sensibilidad: el «giro copernicano».'],
        ],
        mision: [
          'Relaciona las diez ideas.',
          'Descartes busca certezas; Hume las pone en duda.',
          'Son los conceptos que más salen en los textos.',
        ],
      },
      {
        nombre: '¿Quién contesta a quién?',
        tipo: 'responde',
        preguntas: [
          {
            p: '¿Qué le critica Aristóteles a Platón?',
            ops: [
              'Que separe las Ideas de las cosas: la forma está en ellas',
              'Que confíe demasiado en los sentidos',
              'Que niegue la existencia del alma',
            ],
            explica: 'Para Aristóteles, cada cosa es una unión de materia y forma: el hilemorfismo.',
          },
          {
            p: '¿De quién dijo Kant que lo había despertado del «sueño dogmático»?',
            ops: ['De Hume', 'De Platón', 'De Marx'],
            explica: 'Al leer su crítica de la causalidad se preguntó cómo es posible la ciencia.',
          },
          {
            p: '¿Qué hace Marx con la dialéctica de Hegel?',
            ops: [
              'La lleva de las ideas a las condiciones materiales',
              'La rechaza por completo',
              'La aplica a la naturaleza de Dios',
            ],
            explica: 'La historia no la mueven las ideas, sino la forma de producir y la lucha de clases.',
          },
          {
            p: '¿A qué llama Nietzsche «la muerte de Dios»?',
            ops: [
              'A que los valores absolutos han perdido su fuerza',
              'A un hecho histórico concreto',
              'A una prueba de que Dios no existe',
            ],
            explica: 'De ahí el nihilismo, y la tarea de crear valores nuevos.',
          },
          {
            p: '¿Qué quiere decir Hannah Arendt con «la banalidad del mal»?',
            ops: [
              'Que gente corriente puede hacer un mal enorme por no pararse a pensar',
              'Que el mal no tiene importancia',
              'Que solo los monstruos hacen el mal',
            ],
            explica: 'Lo escribió tras asistir al juicio del nazi Eichmann, en 1961.',
          },
        ],
        mision: [
          'Contesta a las cinco sin fallos pendientes.',
          'La filosofía es una conversación larga.',
          'Relacionar autores es la parte que más puntúa en un comentario.',
        ],
      },
      {
        nombre: 'Analiza un texto',
        tipo: 'analiza',
        pide: 'Marca qué función tiene cada parte del argumento.',
        etiquetas: [
          ['t', 'Tesis'],
          ['r', 'Razón'],
          ['e', 'Ejemplo'],
          ['o', 'Objeción que se plantea'],
        ],
        textos: [
          [
            ['No podemos estar seguros de que el sol salga mañana.', 't', 'Es lo que quiere defender.'],
            ['Que siempre haya salido no demuestra que vaya a salir,', 'r', 'Del pasado no se deduce el futuro.'],
            [
              'igual que un pavo alimentado cada mañana no puede prever la Navidad.',
              'e',
              'La imagen es de Bertrand Russell, que hablaba de un pollo.',
            ],
          ],
          [
            ['Una norma solo es justa si vale para todos.', 't', 'La idea principal.'],
            ['Alguien dirá que a veces mentir evita un daño.', 'o', 'Se adelanta a una crítica.'],
            ['Pero, si cada cual decide cuándo mentir, nadie podrá fiarse de nadie.', 'r', 'Contesta y da el motivo.'],
          ],
        ],
        mision: [
          'Marca las seis partes.',
          'La tesis se puede discutir; las razones la sostienen.',
          'Es el primer paso de un comentario: separar qué dice de por qué lo dice.',
        ],
      },
    ],
  },
  dibujo: lamina('#e7e5e4', d => {
    d.caja(0, 0, 160, 90, '#44403c');
    d.circulo(120, 46, 40, '#fbbf24');
    d.figura(
      [
        [20, 90],
        [20, 56],
        [28, 44],
        [36, 56],
        [36, 90],
      ],
      '#1c1917',
    );
    d.circulo(28, 38, 8, '#1c1917');
    d.figura(
      [
        [52, 90],
        [52, 62],
        [59, 52],
        [66, 62],
        [66, 90],
      ],
      '#1c1917',
    );
    d.circulo(59, 47, 7, '#1c1917');
  }),
};
