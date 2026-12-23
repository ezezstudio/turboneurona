import { lamina } from '../../../motor/dibujo.js';

const ET = [
  ['p', 'Prefijo'],
  ['r', 'Raíz'],
  ['s', 'Sufijo'],
  ['f', 'Género y número'],
];

export default {
  titulo: 'Las piezas de las palabras',
  curso: '1.º a 3.º',
  texto: 'Separa raíces, prefijos y sufijos y clasifica las palabras.',
  cursos: {
    1: [
      'Las palabras están hechas de piezas con significado: los morfemas. La raíz lleva el significado principal. Los prefijos van delante y los sufijos, detrás.',
      'Las palabras con la misma raíz forman una familia: mar, marino, marea, submarino.',
    ],
    2: [
      'Una palabra es simple si no lleva prefijos ni sufijos, derivada si los lleva y compuesta si junta dos raíces.',
      'El género y el número también son morfemas, pero no forman una palabra nueva.',
    ],
    3: [
      'Hay parasíntesis cuando se añaden a la vez un prefijo y un sufijo: «atardecer». No existen «atarde» ni «tardecer».',
      'También se crean palabras con siglas (ONU), acrónimos (ovni) y acortamientos (bici).',
    ],
    mas3: [
      [
        'Prefijos cultos',
        'Muchos vienen del griego y del latín: hiper-, bio-, sub-, tele-. Si los conoces, entiendes palabras que no has visto nunca.',
      ],
    ],
  },
  dibujo: lamina('#fff', d => {
    d.caja(12, 30, 38, 30, '#ddd6fe', { r: 4 });
    d.caja(52, 30, 56, 30, '#bae6fd', { r: 4 });
    d.caja(110, 30, 38, 30, '#fed7aa', { r: 4 });
    d.texto('sub', 31, 46, 16);
    d.texto('marin', 80, 46, 16);
    d.texto('ismo', 129, 46, 14);
  }),
  taller: {
    pestana: 'Las piezas',
    retos: [
      {
        nombre: 'Separa las piezas',
        tipo: 'analiza',
        etiquetas: ET,
        mision: [
          'Reconoce las piezas de cinco palabras.',
          'Busca otras palabras de la familia: lo que se repite es la raíz.',
          'Quitar piezas es la mejor manera de encontrar la raíz.',
        ],
        textos: [
          [
            ['des', 'p', 'da la idea contraria.'],
            ['cos', 'r', 'está en coser y cosido.'],
            ['er', null],
          ],
          [
            ['flor', 'r', 'está en florero y florecer.'],
            ['ist', 's', 'indica el oficio.'],
            ['as', 'f', 'es la marca de plural con su vocal.'],
          ],
          [
            ['in', 'p', 'quiere decir «no».'],
            ['mort', 'r', 'está en mortal y mortífero.'],
            ['al', 's', 'forma adjetivos.'],
            ['es', 'f', 'es plural.'],
          ],
          [
            ['pre', 'p', 'quiere decir «antes».'],
            ['histor', 'r', 'está en historia e historiador.'],
            ['ia', 's', 'forma sustantivos.'],
          ],
          [
            ['gat', 'r', 'está en gato y gatear.'],
            ['it', 's', 'es un diminutivo.'],
            ['os', 'f', 'es masculino plural.'],
          ],
        ],
      },
      {
        nombre: '¿Cómo se formó?',
        tipo: 'clasifica',
        cajas: [
          ['s', 'Simple'],
          ['d', 'Derivada'],
          ['c', 'Compuesta'],
          ['p', 'Parasintética'],
        ],
        ayuda: [
          ['Compuesta', 'dos raíces'],
          ['Parasintética', 'prefijo y sufijo a la vez, o composición con sufijo'],
        ],
        mision: [
          'Clasifica diez palabras.',
          'Quita una pieza: ¿lo que queda existe?',
          'La prueba de quitar piezas distingue derivada y parasintética.',
        ],
        cosas: [
          ['sol', 's', 'no lleva más piezas.'],
          ['paraguas', 'c', 'parar y aguas.'],
          ['panadería', 'd', 'de panadero.'],
          ['envejecer', 'p', 'no existen «envejo» ni «vejecer».'],
          ['mesas', 's', 'el plural no forma otra palabra.'],
          ['infeliz', 'd', 'de feliz.'],
          ['sacapuntas', 'c', 'sacar y puntas.'],
          ['aterrizar', 'p', 'no existen «aterra» con ese sentido ni «terrizar».'],
          ['agridulce', 'c', 'agrio y dulce.'],
          ['relectura', 'd', 'de lectura.'],
        ],
      },
      {
        nombre: 'Construye palabras',
        tipo: 'compone',
        junta: '',
        mision: [
          'Forma cuatro palabras con sus piezas.',
          'Lee la definición y busca la raíz.',
          'Con unas pocas piezas se hacen miles de palabras.',
        ],
        frases: [
          {
            pide: 'Que no se puede creer',
            piezas: ['in', 'cre', 'íble'],
            sobran: ['des', 'dor'],
            explica: 'in- es «no» e -ible, «que se puede».',
          },
          {
            pide: 'Persona que cuida un jardín',
            piezas: ['jardin', 'ero'],
            sobran: ['ista', 'pre'],
            explica: '-ero indica oficio.',
          },
          {
            pide: 'Volver a construir',
            piezas: ['re', 'constru', 'ir'],
            sobran: ['des', 'ción'],
            explica: 're- es «otra vez».',
          },
          {
            pide: 'Ponerse rojo',
            piezas: ['en', 'roj', 'ecer'],
            sobran: ['des', 'ura'],
            explica: 'Parasintética: las dos piezas entran a la vez.',
          },
        ],
      },
      {
        nombre: 'Prefijos con sentido',
        tipo: 'responde',
        mision: [
          'Adivina el significado por las piezas.',
          'Piensa en otras palabras que empiecen igual.',
          'Conocer un prefijo abre muchas palabras.',
        ],
        preguntas: [
          {
            p: 'Si «hipertensión» es tensión alta, ¿qué es «hipotensión»?',
            ops: ['Tensión baja', 'Tensión normal', 'Falta de sueño'],
            explica: 'hiper- es por encima e hipo-, por debajo.',
          },
          {
            p: '«Anfibio» viene de «ambos» y «vida». ¿Por qué?',
            ops: ['Porque vive en el agua y en la tierra', 'Porque vive dos veces', 'Porque come de todo'],
            explica: 'Una parte de su vida en cada sitio.',
          },
          {
            p: '¿Qué formó la palabra «ovni»?',
            ops: ['Es un acrónimo', 'Es un acortamiento', 'Es una derivada'],
            explica: 'Objeto Volador No Identificado, leído como una palabra.',
          },
        ],
      },
    ],
  },
};
