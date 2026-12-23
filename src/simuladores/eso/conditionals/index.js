import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Conditionals and passive',
  curso: '3.º y 4.º',
  texto: 'Monta condicionales, pasivas y frases de relativo en inglés.',
  cursos: {
    3: [
      'First conditional, para algo posible: If + present, will. «If it rains, we will stay home». Second, para algo imaginario: If + past, would. «If I had wings, I would fly».',
      'La pasiva se forma con be y participio: «The letter was written by Ana».',
    ],
    4: [
      'Third conditional, para un pasado que ya no se puede cambiar: If + had + participio, would have + participio. «If you had studied, you would have passed».',
      'Relativos: who, para personas; which, para cosas; that, para los dos; where, para lugares; whose, para posesión.',
    ],
    mas3: [
      ['Zero conditional', 'Para lo que siempre es verdad: «If you heat ice, it melts».'],
      ['Were para todos', 'En la segunda condicional se prefiere were: «If I were you, I would say sorry».'],
    ],
    mas4: [
      [
        'Estilo indirecto',
        'Al contar lo que dijo alguien, el tiempo da un paso atrás: «I am tired» pasa a «She said she was tired».',
      ],
    ],
  },
  dibujo: lamina('#ede9fe', d => {
    d.texto('If…', 36, 46, 27, '#7c3aed');
    d.linea(
      [
        [62, 46],
        [92, 46],
      ],
      '#475569',
      4,
    );
    d.linea(
      [
        [92, 46],
        [112, 26],
      ],
      '#15803d',
      4,
    );
    d.linea(
      [
        [92, 46],
        [112, 66],
      ],
      '#dc2626',
      4,
    );
    d.circulo(122, 24, 9, '#15803d');
    d.circulo(122, 68, 9, '#dc2626');
  }),
  taller: {
    pestana: 'Las frases',
    retos: [
      {
        nombre: '¿Posible o imaginario?',
        tipo: 'clasifica',
        cajas: [
          ['1', 'First', 'posible'],
          ['2', 'Second', 'imaginario'],
          ['3', 'Third', 'pasado imposible'],
        ],
        mision: [
          'Clasifica ocho condicionales.',
          'Mira el verbo que va detrás de if.',
          'Cuanto más atrás está el verbo, más lejos de la realidad.',
        ],
        cosas: [
          ['If it rains, I’ll take an umbrella', '1', 'presente y will.'],
          ['If I won the lottery, I would travel', '2', 'pasado y would.'],
          ['If you had called me, I would have helped you', '3', 'ya no tiene remedio.'],
          ['If you don’t hurry, you’ll miss the bus', '1', 'puede pasar.'],
          ['If I were taller, I would play basketball', '2', 'no lo soy.'],
          ['We would have won if we had trained more', '3', 'if también puede ir detrás.'],
          ['If she studies, she’ll pass', '1', 'es posible.'],
          ['What would you do if you were invisible?', '2', 'es imaginación.'],
        ],
      },
      {
        nombre: 'Monta la condición',
        tipo: 'compone',
        mision: [
          'Construye cuatro condicionales.',
          'Detrás de if nunca va will ni would.',
          'If y will no se sientan juntos.',
        ],
        frases: [
          {
            pide: 'Si hace sol mañana, iremos a la piscina.',
            piezas: ['If', 'it is sunny', 'tomorrow,', 'we’ll go', 'to the pool'],
            sobran: ['it will be sunny', 'we would go'],
            explica: 'Presente detrás de if, aunque hable de mañana.',
          },
          {
            pide: 'Yo que tú, pediría perdón.',
            piezas: ['If', 'I were you,', 'I would', 'say sorry'],
            sobran: ['I am you,', 'I will'],
            explica: 'Es la forma de dar un consejo.',
          },
          {
            pide: 'Si hubiera tenido tiempo, te habría llamado.',
            piezas: ['If', 'I had had', 'time,', 'I would have', 'called you'],
            sobran: ['I have had', 'I would'],
            explica: 'Had had es correcto: auxiliar y participio.',
          },
          {
            pide: 'Si calientas hielo, se derrite.',
            piezas: ['If', 'you heat', 'ice,', 'it melts'],
            sobran: ['it would melt', 'you heated'],
            explica: 'Siempre es verdad: presente en los dos lados.',
          },
        ],
      },
      {
        nombre: 'Pasiva',
        tipo: 'compone',
        mision: [
          'Pasa cuatro frases a pasiva.',
          'El objeto pasa a ser el sujeto. Be va en el tiempo del verbo original.',
          'Se usa cuando importa más lo que pasó que quién lo hizo.',
        ],
        frases: [
          {
            pide: 'Picasso painted Guernica.',
            piezas: ['Guernica', 'was', 'painted', 'by Picasso'],
            sobran: ['is', 'paint'],
            explica: 'Painted está en pasado: was.',
          },
          {
            pide: 'They make these shoes in Elche.',
            piezas: ['These shoes', 'are', 'made', 'in Elche'],
            sobran: ['were', 'by they'],
            explica: 'No hace falta decir quién.',
          },
          {
            pide: 'They will open the museum in May.',
            piezas: ['The museum', 'will', 'be', 'opened', 'in May'],
            sobran: ['is', 'open'],
            explica: 'Will be y participio.',
          },
          {
            pide: 'Somebody has stolen my bike.',
            piezas: ['My bike', 'has', 'been', 'stolen'],
            sobran: ['was', 'stole'],
            explica: 'Has been y participio.',
          },
        ],
      },
      {
        nombre: 'Relative clauses',
        tipo: 'responde',
        ayuda: [
          ['who', 'personas'],
          ['which', 'cosas'],
          ['where', 'lugares'],
          ['whose', 'de quien'],
        ],
        mision: [
          'Elige el relativo en cinco frases.',
          '¿De qué se habla: persona, cosa, lugar o posesión?',
          'Con un relativo, dos frases cortas se hacen una.',
        ],
        preguntas: [
          {
            cita: 'The girl … lives next door is a drummer.',
            p: '¿Cuál va?',
            ops: ['who', 'which', 'where'],
            explica: 'Es una persona.',
          },
          {
            cita: 'This is the town … I was born.',
            p: '¿Cuál va?',
            ops: ['where', 'which', 'who'],
            explica: 'Es un lugar: allí nací.',
          },
          {
            cita: 'I know a boy … mother is a pilot.',
            p: '¿Cuál va?',
            ops: ['whose', 'who', 'that'],
            explica: 'La madre del chico: posesión.',
          },
          {
            cita: 'The phone … I bought is broken.',
            p: '¿Cuál no se puede usar?',
            ops: ['who', 'which', 'that'],
            explica: 'Un teléfono no es una persona. Además, aquí se puede quitar el relativo.',
          },
          {
            cita: 'My brother, … lives in Cork, is coming.',
            p: '¿Cuál va, con comas?',
            ops: ['who', 'that', 'which'],
            explica: 'Entre comas no se usa that.',
          },
        ],
      },
    ],
  },
};
