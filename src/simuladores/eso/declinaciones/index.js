import { lamina } from '../../../motor/dibujo.js';

const ET = [
  ['nom', 'Sujeto o atributo'],
  ['ac', 'Directo'],
  ['gen', 'De quién'],
  ['dat', 'A quién'],
  ['abl', 'Circunstancial'],
  ['ve', 'Verbo'],
];

export default {
  titulo: 'Las declinaciones latinas',
  curso: '4.º',
  texto: 'Mira la terminación y di qué hace cada palabra.',
  cursos: {
    4: [
      'En latín, la función de una palabra no depende de su sitio, sino de su terminación. Cada terminación es un caso: nominativo (sujeto), vocativo (para llamar), acusativo (directo), genitivo (de), dativo (a, para) y ablativo (con, en, por…).',
      'La primera declinación acaba en -a: rosa, rosae. La segunda, en -us o en -um: dominus, domini.',
    ],
    mas4: [
      [
        'El orden es libre',
        '«Puella rosam amat», «Rosam puella amat»: las dos dicen que la niña ama la rosa. El verbo suele ir al final.',
      ],
      ['Del latín al español', 'Nuestras palabras vienen casi siempre del acusativo: rosam, rosa.'],
      ['Todavía quedan casos', 'En español los guardan los pronombres: yo, me, mí.'],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.caja(16, 10, 128, 70, '#fff7ed', { trazo: '#b45309', r: 2 });
    [
      ['ros-a', '#0369a1'],
      ['ros-am', '#dc2626'],
      ['ros-ae', '#15803d'],
    ].forEach(([t, c], i) => d.texto(t, 80, 25 + i * 20, 17, c));
  }),
  taller: {
    pestana: 'Las terminaciones',
    retos: [
      {
        nombre: '¿Qué caso es?',
        tipo: 'clasifica',
        cajas: [
          ['n', 'Nominativo', 'sujeto'],
          ['a', 'Acusativo', 'directo'],
          ['g', 'Genitivo', 'de'],
          ['b', 'Ablativo', 'con, en, por'],
        ],
        ayuda: [
          ['1.ª singular', '-a, -am, -ae, -ae, -ā'],
          ['1.ª plural', '-ae, -as, -arum, -is, -is'],
          ['2.ª singular', '-us, -um, -i, -o, -o'],
          ['2.ª plural', '-i, -os, -orum, -is, -is'],
          ['Orden', 'nom., ac., gen., dat., abl.'],
        ],
        mision: [
          'Reconoce el caso por la terminación.',
          'Compara con la tabla de ayuda.',
          'Con diez terminaciones ya lees frases enteras.',
        ],
        cosas: [
          ['domin-us', 'n', '«el señor», sujeto.'],
          ['ros-am', 'a', '«la rosa», directo.'],
          ['domin-orum', 'g', '«de los señores».'],
          ['in silv-ā', 'b', '«en el bosque», con preposición.'],
          ['serv-os', 'a', '«a los esclavos», directo plural.'],
          ['puell-arum', 'g', '«de las niñas».'],
          ['cum amic-o', 'b', '«con el amigo».'],
          ['serv-um', 'a', '«al esclavo».'],
          ['puell-a cantat', 'n', '«la niña canta».'],
        ],
      },
      {
        nombre: 'Analiza la frase',
        tipo: 'analiza',
        etiquetas: ET,
        mision: [
          'Analiza cuatro oraciones latinas.',
          'Busca el verbo: acaba en -t o en -nt. Luego, el nominativo.',
          'El orden no importa: manda la terminación.',
        ],
        textos: [
          [
            ['Puella', 'nom', 'acaba en -a.'],
            ['rosam', 'ac', 'acaba en -am.'],
            ['amat', 've', '«ama».'],
          ],
          [
            ['Dominus', 'nom', 'acaba en -us.'],
            ['servos', 'ac', 'plural en -os.'],
            ['vocat', 've', '«llama».'],
          ],
          [
            ['Filiam', 'ac', 'va delante, pero es directo.'],
            ['agricolae', 'gen', '«del campesino».'],
            ['lupus', 'nom', 'es el sujeto: el lobo.'],
            ['videt', 've', '«ve».'],
          ],
          [
            ['Magister', 'nom', '«el maestro».'],
            ['discipulis', 'dat', '«a los alumnos».'],
            ['fabulam', 'ac', '«una historia».'],
            ['in schola', 'abl', '«en la escuela».'],
            ['narrat', 've', '«cuenta».'],
          ],
        ],
      },
      {
        nombre: 'Traduce',
        tipo: 'compone',
        mision: ['Traduce cuatro oraciones.', 'Verbo, sujeto, directo y lo demás.', 'Ya has leído latín.'],
        frases: [
          {
            pide: 'Agricola terram arat.',
            piezas: ['El campesino', 'ara', 'la tierra'],
            sobran: ['al campesino', 'de la tierra'],
            explica: 'Terram es acusativo.',
          },
          {
            pide: 'Servum dominus vocat.',
            piezas: ['El señor', 'llama', 'al esclavo'],
            sobran: ['El esclavo', 'al señor'],
            explica: 'Dominus es el sujeto, aunque vaya detrás.',
          },
          {
            pide: 'Amici epistulam legunt.',
            piezas: ['Los amigos', 'leen', 'la carta'],
            sobran: ['El amigo', 'lee'],
            explica: 'Legunt es plural: amici, también.',
          },
          {
            pide: 'Magistra pueris librum dat.',
            piezas: ['La maestra', 'da', 'un libro', 'a los niños'],
            sobran: ['los libros', 'del niño'],
            vale: ['La maestra da a los niños un libro'],
            explica: 'Pueris es dativo plural.',
          },
        ],
      },
    ],
  },
};
