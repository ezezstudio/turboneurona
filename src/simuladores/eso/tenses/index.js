import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Verb tenses',
  curso: '1.º a 4.º',
  texto: 'Construye frases en inglés con el tiempo que pide la situación.',
  cursos: {
    1: [
      'El present simple sirve para lo habitual: «I play tennis on Mondays». El present continuous, para lo que pasa ahora: «I am playing». En la tercera persona del simple se añade -s.',
      'El past simple cuenta algo terminado: «I played yesterday». Las preguntas llevan do, does o did.',
    ],
    2: [
      'El past continuous describe lo que estaba pasando: «I was sleeping when you called».',
      'Para el futuro: «will» si lo decides ahora o lo predices, «going to» si ya lo tenías planeado.',
    ],
    3: [
      'El present perfect une el pasado con el presente: «I have lost my keys» (y sigo sin ellas). Va con ever, never, just, already, yet, for y since.',
      'Si dices cuándo pasó, usa el past simple: «I lost them yesterday».',
    ],
    4: [
      'El past perfect es el pasado del pasado: «When I arrived, the train had left».',
      'El present perfect continuous insiste en cuánto dura algo: «I have been waiting for an hour».',
    ],
    mas3: [['For y since', 'For, con una duración: for two years. Since, con el momento en que empezó: since 2020.']],
    mas4: [['Verbos que no suelen ir en -ing', 'know, like, want, need, believe… «I am knowing» no se dice.']],
  },
  dibujo: lamina('#fff', d => {
    d.linea(
      [
        [10, 50],
        [150, 50],
      ],
      '#475569',
      3,
    );
    d.circulo(80, 50, 6, '#dc2626');
    d.circulo(38, 50, 6, '#0369a1');
    d.circulo(122, 50, 6, '#15803d');
    d.texto('did', 38, 32, 15, '#0369a1');
    d.texto('do', 80, 32, 15, '#dc2626');
    d.texto('will do', 122, 32, 15, '#15803d');
    d.texto('now', 80, 68, 11, '#475569');
  }),
  taller: {
    pestana: 'Las frases',
    retos: [
      {
        nombre: 'Presente y pasado',
        tipo: 'compone',
        mision: [
          'Construye cinco frases en presente y en pasado.',
          'Busca la palabra de tiempo: every day, now, yesterday.',
          'La palabra de tiempo casi siempre decide.',
        ],
        frases: [
          {
            pide: 'Todos los días va andando al colegio.',
            piezas: ['She', 'walks', 'to school', 'every day'],
            sobran: ['walk', 'is walking'],
            explica: 'Es un hábito, con -s en tercera persona.',
          },
          {
            pide: 'Ahora mismo está lloviendo.',
            piezas: ['It', 'is', 'raining', 'now'],
            sobran: ['rains', 'does'],
            explica: 'Está pasando en este momento.',
          },
          {
            pide: 'No me gusta el café.',
            piezas: ['I', 'don’t', 'like', 'coffee'],
            sobran: ['no', 'am not'],
            explica: 'La negación necesita do.',
          },
          {
            pide: '¿Viste la película ayer?',
            piezas: ['Did', 'you', 'see', 'the film', 'yesterday?'],
            sobran: ['saw', 'Do'],
            explica: 'Con did, el verbo vuelve a su forma base.',
          },
          {
            pide: 'Fuimos a la playa el verano pasado.',
            piezas: ['We', 'went', 'to the beach', 'last summer'],
            sobran: ['goed', 'have gone'],
            explica: 'Go es irregular: went.',
          },
        ],
      },
      {
        nombre: 'Continuo y futuro',
        tipo: 'compone',
        mision: [
          'Construye cuatro frases con was/were, will y going to.',
          '¿Estaba decidido o lo decides ahora?',
          'En inglés, el futuro depende de cuándo lo decidiste.',
        ],
        frases: [
          {
            pide: 'Yo dormía cuando llamaste.',
            piezas: ['I', 'was sleeping', 'when', 'you called'],
            sobran: ['slept', 'were sleeping'],
            vale: [],
            explica: 'La acción larga va en continuo; la que interrumpe, en simple.',
          },
          {
            pide: '(Suena el teléfono) ¡Contesto yo!',
            piezas: ['I', '’ll', 'answer', 'it!'],
            sobran: ['’m going to', 'answering'],
            explica: 'Lo decides en ese instante: will.',
          },
          {
            pide: 'Vamos a visitar Dublín. Ya tenemos los billetes.',
            piezas: ['We', 'are going to', 'visit', 'Dublin'],
            sobran: ['will', 'visiting'],
            explica: 'Es un plan: going to.',
          },
          {
            pide: '¿Qué estabas haciendo a las ocho?',
            piezas: ['What', 'were', 'you', 'doing', 'at eight?'],
            sobran: ['did', 'was'],
            explica: 'Con you, were.',
          },
        ],
      },
      {
        nombre: 'Present perfect',
        tipo: 'responde',
        ayuda: [
          ['for', 'duración'],
          ['since', 'momento de inicio'],
          ['ago, yesterday, last…', 'past simple'],
        ],
        mision: [
          'Elige entre el present perfect y el past simple.',
          '¿Se dice cuándo ocurrió?',
          'Si el tiempo está cerrado, past simple.',
        ],
        preguntas: [
          {
            cita: 'I … to Paris in 2022.',
            p: '¿Cuál va?',
            ops: ['went', 'have gone', 'have been'],
            explica: 'Dice cuándo: 2022.',
          },
          {
            cita: '… you ever … sushi?',
            p: '¿Cuál va?',
            ops: ['Have / eaten', 'Did / eaten', 'Have / ate'],
            explica: 'Es una experiencia, sin fecha.',
          },
          {
            cita: 'She has lived here … 2015.',
            p: '¿Cuál va?',
            ops: ['since', 'for', 'ago'],
            explica: '2015 es el momento de inicio.',
          },
          {
            cita: 'We have known each other … ten years.',
            p: '¿Cuál va?',
            ops: ['for', 'since', 'during'],
            explica: 'Diez años es una duración.',
          },
          {
            cita: 'I haven’t finished my homework …',
            p: '¿Cuál va?',
            ops: ['yet', 'already', 'just'],
            explica: 'Yet va al final en frases negativas y preguntas.',
          },
        ],
      },
      {
        nombre: 'El pasado del pasado',
        tipo: 'compone',
        mision: [
          'Construye tres frases con had y have been.',
          'Ordena primero los hechos en el tiempo.',
          'Con had cuentas historias que saltan hacia atrás.',
        ],
        frases: [
          {
            pide: 'Cuando llegué, el tren ya había salido.',
            piezas: ['When I arrived,', 'the train', 'had', 'already', 'left'],
            sobran: ['has', 'leaved'],
            explica: 'La salida es anterior a tu llegada.',
          },
          {
            pide: 'Llevo una hora esperando.',
            piezas: ['I', '’ve been waiting', 'for', 'an hour'],
            sobran: ['’m waiting', 'since'],
            explica: 'Empezó antes y sigue.',
          },
          {
            pide: 'Nunca había visto la nieve antes de aquel viaje.',
            piezas: ['I', 'had never', 'seen', 'snow', 'before that trip'],
            sobran: ['have never', 'saw'],
            explica: 'Es anterior a otro momento pasado.',
          },
        ],
      },
    ],
  },
};
