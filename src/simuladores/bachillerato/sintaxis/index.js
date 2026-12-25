import { lamina } from '../../../motor/dibujo.js';

const FU = [
  ['su', 'Sujeto'],
  ['cd', 'Complemento directo'],
  ['ci', 'Complemento indirecto'],
  ['cr', 'Complemento de régimen'],
  ['cc', 'Complemento circunstancial'],
  ['at', 'Atributo'],
];

export default {
  titulo: 'Sintaxis de la oración compuesta',
  curso: '1.º y 2.º',
  texto: 'Analiza subordinadas y encuentra su función.',
  cursos: {
    1: [
      'Una oración subordinada hace, dentro de otra, el papel de un sustantivo, de un adjetivo o de un adverbio.',
      'La sustantiva se puede cambiar por «eso»: «Quiero que vengas» → «Quiero eso». La de relativo acompaña a un sustantivo, su antecedente: «El libro que me dejaste». Las adverbiales, hoy llamadas en parte construcciones, expresan tiempo, causa, condición, concesión…',
      'Empieza siempre por los verbos: hay tantas oraciones como verbos en forma personal, más las construcciones de infinitivo, gerundio y participio.',
    ],
    2: [
      'Una subordinada sustantiva puede ser sujeto («Me gusta que rías»), complemento directo («Sé que ríes»), de régimen («Confío en que rías»), atributo o complemento de un nombre («La idea de que rías»).',
      '«Que» es conjunción si solo une, y pronombre relativo si además hace una función en su oración y tiene antecedente. Prueba a cambiarlo por «el cual».',
      'Los relativos sin antecedente expreso forman oraciones sustantivadas: «Quien calla otorga».',
    ],
    mas1: [
      ['El sujeto', 'Concuerda con el verbo. En «Me gustan los lunes», el sujeto es «los lunes».'],
      ['El CD y el CI', 'El directo se cambia por «lo, la, los, las»; el indirecto, por «le, les».'],
    ],
    mas2: [
      [
        'Valores de «se»',
        'Reflexivo, recíproco, parte del verbo, pasiva refleja («Se venden casas»), impersonal («Se vive bien») o sustituto de «le» («Se lo di»).',
      ],
      [
        'Terminología',
        'La Nueva gramática habla de «construcciones» causales, finales, ilativas, condicionales y concesivas. Usa los nombres que se usen en tu clase.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: '¿Qué tipo es?',
        tipo: 'clasifica',
        pide: 'Fíjate en la subordinada de cada oración.',
        cajas: [
          ['s', 'Sustantiva', 'cámbiala por «eso»'],
          ['r', 'De relativo', 'acompaña a un nombre'],
          ['a', 'Adverbial', 'tiempo, causa, condición…'],
        ],
        cosas: [
          ['Me alegra que hayas venido', 's', '«Me alegra eso»: es el sujeto.'],
          ['La casa donde nací ya no existe', 'r', '«Donde» se refiere a «la casa».'],
          ['Cuando llegues, avísame', 'a', 'Dice el momento.'],
          ['No sé si vendrá', 's', '«No sé eso»: interrogativa indirecta.'],
          ['Aunque llueva, saldremos', 'a', 'Es concesiva: un obstáculo que no lo impide.'],
          ['Conozco a la mujer cuyo hijo ganó', 'r', '«Cuyo» tiene como antecedente «la mujer».'],
          ['Dijo que estaba cansada', 's', '«Dijo eso».'],
          ['Se fue porque tenía frío', 'a', 'Es la causa.'],
          ['El día en que te conocí nevaba', 'r', 'El antecedente es «el día».'],
        ],
        mision: [
          'Clasifica las nueve subordinadas.',
          'Prueba primero a cambiarla por «eso». Si no puedes, busca un antecedente.',
          'Dos pruebas bastan para casi todas.',
        ],
      },
      {
        nombre: 'Su función',
        tipo: 'clasifica',
        pide: 'Todas son sustantivas. ¿Qué función hacen?',
        cajas: [
          ['su', 'Sujeto'],
          ['cd', 'Complemento directo'],
          ['cr', 'Complemento de régimen'],
          ['cn', 'Complemento del nombre'],
        ],
        cosas: [
          ['Me molesta que grites', 'su', '«Me molestan esas cosas»: el verbo concuerda.'],
          ['Creo que tienes razón', 'cd', '«Lo creo».'],
          ['Me acuerdo de que llovía', 'cr', 'El verbo pide «de».'],
          ['Tengo la impresión de que mienten', 'cn', 'Acompaña al nombre «impresión».'],
          ['Es necesario que descanses', 'su', '«Eso es necesario».'],
          ['Preguntó cuándo volverías', 'cd', '«Lo preguntó».'],
          ['Insistió en que lo probáramos', 'cr', '«Insistió en ello».'],
          ['El miedo a que se rompa', 'cn', 'Acompaña al nombre «miedo».'],
        ],
        mision: [
          'Encuentra la función de las ocho.',
          'Cámbiala por «eso» y analiza la oración sencilla que queda.',
          'Una subordinada sustantiva hace lo mismo que haría un sustantivo.',
        ],
      },
      {
        nombre: 'Analiza',
        tipo: 'analiza',
        pide: 'Marca la función de cada parte respecto al verbo principal.',
        etiquetas: FU,
        textos: [
          [
            ['A mi hermana', 'ci', '«Le» lo repite.'],
            ['le', null],
            ['encantan', null],
            ['los libros que dan miedo.', 'su', 'Concuerda con «encantan». Lleva dentro una de relativo.'],
          ],
          [
            ['Ayer', 'cc', 'Dice cuándo.'],
            ['la directora', 'su', 'Las directoras dijeron…'],
            ['nos', 'ci', '«Les dijo».'],
            ['dijo', null],
            ['que habría excursión.', 'cd', '«Lo dijo».'],
          ],
          [
            ['El problema', 'su', 'Va delante del verbo «ser».'],
            ['es', null],
            ['que no tenemos entradas.', 'at', '«El problema lo es».'],
          ],
          [
            ['Todos', 'su', '«Todos confiamos».'],
            ['confiamos', null],
            ['en que mejore', 'cr', '«Confiar en».'],
            ['pronto.', 'cc', 'Dice cuándo.'],
          ],
        ],
        mision: [
          'Analiza las cuatro oraciones.',
          'Primero el verbo principal; después, el sujeto.',
          'La subordinada entera cuenta como una sola pieza.',
        ],
      },
      {
        nombre: 'El «que» y el «se»',
        tipo: 'responde',
        preguntas: [
          {
            p: '«Te dije que vinieras». ¿Qué es «que»?',
            ops: ['Conjunción: solo une', 'Pronombre relativo', 'Pronombre interrogativo'],
            explica: 'No tiene antecedente ni función.',
          },
          {
            p: '«El tren que perdimos era el último». ¿Qué función hace «que» en su oración?',
            ops: ['Complemento directo: perdimos el tren', 'Sujeto', 'Ninguna'],
            explica: 'Es un relativo. Cámbialo por su antecedente y analiza.',
          },
          {
            p: '«Se alquilan habitaciones». ¿Qué es «se»?',
            ops: ['Marca de pasiva refleja', 'Marca de impersonal', 'Reflexivo'],
            explica: 'El verbo concuerda con «habitaciones», que es el sujeto.',
          },
          {
            p: '«Se está bien aquí». ¿Y este «se»?',
            ops: ['Marca de impersonal', 'Marca de pasiva refleja', 'Recíproco'],
            explica: 'No hay sujeto, y el verbo va siempre en singular.',
          },
          {
            p: '«Quien llegue tarde no entra». ¿Qué función hace «quien llegue tarde»?',
            ops: ['Sujeto', 'Complemento directo', 'Complemento circunstancial'],
            explica: '«Esa persona no entra». Es una de relativo sin antecedente expreso.',
          },
        ],
        mision: [
          'Contesta a las cinco sin fallos pendientes.',
          'Pon algo en su lugar y mira si la frase se sostiene.',
          'Son las dos palabras más preguntadas en un análisis.',
        ],
      },
    ],
  },
  dibujo: lamina('#e0e7ff', d => {
    d.segmento(80, 14, 40, 38, '#4338ca', 3);
    d.segmento(80, 14, 118, 38, '#4338ca', 3);
    d.segmento(118, 44, 96, 66, '#4338ca', 3);
    d.segmento(118, 44, 140, 66, '#4338ca', 3);
    [
      [80, 14, 'O'],
      [40, 42, 'SN'],
      [118, 42, 'SV'],
      [96, 70, 'V'],
      [140, 70, 'CD'],
    ].forEach(([x, y, t]) => {
      d.caja(x - 14, y - 9, 28, 18, '#fff', { r: 3 });
      d.texto(t, x, y + 1, 12, '#312e81');
    });
  }),
};
