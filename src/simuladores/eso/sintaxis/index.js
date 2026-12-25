import { lamina } from '../../../motor/dibujo.js';

const ET = [
  ['s', 'Sujeto'],
  ['n', 'Núcleo del predicado'],
  ['cd', 'Complemento directo'],
  ['ci', 'Complemento indirecto'],
  ['cc', 'Circunstancial'],
];

export default {
  titulo: 'Análisis de oraciones',
  curso: '1.º a 4.º',
  texto: 'Elige una función y busca en la oración quién la hace.',
  cursos: {
    1: [
      'Una oración tiene sujeto y predicado. El sujeto concuerda con el verbo: si cambias uno de singular a plural, cambia el otro.',
      'El verbo es el núcleo del predicado.',
    ],
    2: [
      'El complemento directo se puede cambiar por lo, la, los, las. El indirecto, por le o les. El circunstancial dice dónde, cuándo, cómo o por qué.',
    ],
    3: [
      'El atributo aparece con ser, estar y parecer. El complemento predicativo dice cómo está alguien mientras hace algo: «Llegó cansada». El de régimen lleva la preposición que exige el verbo: «confío en ti».',
    ],
    4: [
      'En la pasiva, el sujeto recibe la acción y quien la hace es el complemento agente, con «por». Hay oraciones sin sujeto: «Llueve», «Hay dos sillas».',
    ],
    mas2: [
      [
        'Un truco para el directo',
        'Pasa la frase a pasiva: el directo se convierte en sujeto. «Ana lee el libro», «el libro es leído por Ana».',
      ],
    ],
    mas4: [
      [
        'Varios valores de «se»',
        '«Se peina» es reflexivo. «Se venden casas» es pasiva refleja. «Se vive bien aquí» es impersonal.',
      ],
    ],
  },
  dibujo: lamina('#fff', d => {
    d.caja(12, 20, 44, 18, '#bae6fd', { r: 3 });
    d.caja(60, 20, 34, 18, '#fecaca', { r: 3 });
    d.caja(98, 20, 50, 18, '#bbf7d0', { r: 3 });
    d.linea(
      [
        [34, 38],
        [34, 54],
        [80, 70],
        [106, 54],
        [106, 46],
      ],
      '#475569',
      2,
    );
    d.linea(
      [
        [77, 38],
        [77, 46],
        [123, 46],
        [123, 38],
      ],
      '#475569',
      2,
    );
    d.circulo(80, 71, 5, '#0369a1');
  }),
  taller: {
    pestana: 'Las oraciones',
    retos: [
      {
        nombre: 'Primeras funciones',
        tipo: 'analiza',
        etiquetas: ET,
        ayuda: [
          ['Sujeto', 'concuerda con el verbo'],
          ['Directo', 'lo, la, los, las'],
          ['Indirecto', 'le, les'],
          ['Circunstancial', 'dónde, cuándo, cómo'],
        ],
        mision: [
          'Analiza tres oraciones.',
          'Empieza por el verbo. Después, busca quién concuerda con él.',
          'El verbo es el centro: todo lo demás cuelga de él.',
        ],
        textos: [
          [
            ['Mi hermana', 's', 'si dices «mis hermanas», el verbo cambia.'],
            ['regaló', 'n', 'es el verbo.'],
            ['un cómic', 'cd', 'lo regaló.'],
            ['a Luis', 'ci', 'le regaló.'],
            ['ayer', 'cc', 'dice cuándo.'],
          ],
          [
            ['En el parque', 'cc', 'dice dónde, aunque vaya delante.'],
            ['juegan', 'n', 'es el verbo.'],
            ['los perros', 's', 'va detrás, pero concuerda: el perro juega.'],
          ],
          [
            ['Nos', 'cd', '«a nosotros»: podrías decir «los invitó».'],
            ['invitó', 'n', 'es el verbo.'],
            ['la directora', 's', 'ella invitó.'],
            ['muy amablemente', 'cc', 'dice cómo.'],
          ],
        ],
      },
      {
        nombre: 'Sujetos escondidos',
        tipo: 'responde',
        mision: [
          'Encuentra el sujeto en cinco oraciones difíciles.',
          'Cambia el verbo a plural o a singular y mira qué palabra tiene que cambiar.',
          'El sujeto no es siempre quien hace la acción: es quien concuerda.',
        ],
        preguntas: [
          {
            cita: 'Me gustan las lentejas.',
            p: '¿Cuál es el sujeto?',
            ops: ['las lentejas', 'me', 'yo'],
            explica: '«Me gusta la lenteja»: cambian los dos.',
          },
          {
            cita: 'Ayer llegaron tarde.',
            p: '¿Cuál es el sujeto?',
            ops: ['Está omitido: ellos o ellas', 'ayer', 'No tiene'],
            explica: 'La terminación del verbo lo dice.',
          },
          {
            cita: 'Hay tres gatos en el tejado.',
            p: '¿Y aquí?',
            ops: ['Es impersonal: no tiene', 'tres gatos', 'el tejado'],
            explica: 'Con «haber» impersonal, «tres gatos» es directo: los hay.',
          },
          {
            cita: 'A mi abuela le duelen los pies.',
            p: '¿Y aquí?',
            ops: ['los pies', 'a mi abuela', 'le'],
            explica: '«Le duele el pie». El sujeto nunca lleva preposición.',
          },
          {
            cita: 'Se venden bicicletas.',
            p: '¿Y aquí?',
            ops: ['bicicletas', 'se', 'No tiene'],
            explica: 'Es pasiva refleja: «se vende una bicicleta».',
          },
        ],
      },
      {
        nombre: 'Más complementos',
        tipo: 'analiza',
        ayuda: [
          ['Atributo', 'con ser, estar, parecer'],
          ['Régimen', 'el verbo exige la preposición'],
          ['Predicativo', 'cómo está mientras lo hace'],
          ['Agente', 'pasiva con «por»'],
        ],
        etiquetas: [
          ['s', 'Sujeto'],
          ['n', 'Núcleo'],
          ['at', 'Atributo'],
          ['re', 'De régimen'],
          ['pr', 'Predicativo'],
          ['ag', 'Agente'],
        ],
        mision: [
          'Reconoce atributo, régimen, predicativo y agente.',
          'Mira qué verbo es y qué preposición lleva.',
          'Cada verbo pide unos acompañantes y rechaza otros.',
        ],
        textos: [
          [
            ['La sopa', 's', 'las sopas están.'],
            ['está', 'n', 'es un verbo copulativo.'],
            ['fría', 'at', 'lo está.'],
          ],
          [
            ['Marta', 's', 'concuerda con el verbo.'],
            ['confía', 'n', 'pide la preposición «en».'],
            ['en sus amigas', 're', 'no se puede quitar: «confía en ellas».'],
          ],
          [
            ['Los corredores', 's', 'concuerda con el verbo.'],
            ['llegaron', 'n', 'no es copulativo.'],
            ['agotados', 'pr', 'concuerda con los corredores: dice cómo estaban al llegar.'],
          ],
          [
            ['El cuadro', 's', 'recibe la acción.'],
            ['fue pintado', 'n', 'está en pasiva.'],
            ['por Velázquez', 'ag', 'es quien lo hizo.'],
          ],
        ],
      },
      {
        nombre: 'Decide y razona',
        tipo: 'responde',
        mision: [
          'Resuelve cuatro casos que se confunden.',
          'Usa las pruebas: cambiar por un pronombre, pasar a pasiva, cambiar el número.',
          'Analizar no es adivinar: cada función tiene su prueba.',
        ],
        preguntas: [
          {
            cita: 'Vi a tu primo.',
            p: '«a tu primo» es…',
            ops: ['complemento directo', 'complemento indirecto', 'sujeto'],
            explica: 'Lo vi. El directo de persona lleva «a».',
          },
          {
            cita: 'El concierto duró dos horas.',
            p: '«dos horas» es…',
            ops: ['circunstancial', 'directo', 'atributo'],
            explica: 'Dice cuánto tiempo y no pasa a pasiva: «dos horas fueron duradas» no existe.',
          },
          {
            cita: 'La casa fue construida por dinero.',
            p: '«por dinero» es…',
            ops: ['circunstancial de causa', 'agente', 'de régimen'],
            explica: 'El dinero no construye. Es el motivo.',
          },
          {
            cita: 'Se vive bien aquí.',
            p: 'Esta oración es…',
            ops: ['impersonal', 'reflexiva', 'pasiva refleja'],
            explica: 'No hay nada con lo que concuerde el verbo.',
          },
        ],
      },
    ],
  },
};
