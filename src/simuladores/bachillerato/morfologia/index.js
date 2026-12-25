import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Formación de palabras',
  curso: '1.º y 2.º',
  texto: 'Analiza derivadas, compuestas y parasintéticas.',
  cursos: {
    1: [
      'La raíz (o lexema) lleva el significado. Los morfemas flexivos dan género, número, persona y tiempo. Los derivativos, prefijos y sufijos, forman palabras nuevas.',
      'Derivada: una raíz con prefijos o sufijos (deshacer, casero). Compuesta: dos raíces (sacacorchos). Parasintética: prefijo y sufijo a la vez, sin que exista la palabra solo con uno de ellos (enrojecer), o composición y derivación a la vez (quinceañero).',
      'Para separar bien, busca la familia: mar, marino, marea, submarino.',
    ],
    2: [
      'Prueba para la parasíntesis: quita el prefijo y quita el sufijo. Si ninguna de las dos palabras que quedan existe («rojecer», «enrojo»), es parasintética. «Inmoralidad» no lo es: existe «inmoral» y existe «moralidad».',
      'Hay más formas de crear palabras: siglas (ONU), acrónimos (ovni, informática), acortamientos (foto) y préstamos (fútbol).',
      'Al explicar una palabra: categoría, estructura, tipo y significado de cada morfema.',
    ],
    mas1: [['Interfijos', 'Piezas sin significado que unen: pan-ad-ero, polv-ar-eda.']],
    mas2: [
      [
        'Relaciones de significado',
        'Sinonimia, antonimia, polisemia, homonimia, hiperonimia. «Banco» de sentarse y «banco» de dinero comparten historia: es polisemia.',
      ],
      ['Raíces cultas', '«Biblioteca» se forma con dos raíces griegas: es un compuesto culto.'],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Trocea',
        tipo: 'analiza',
        pide: 'Marca cada parte de la palabra.',
        etiquetas: [
          ['p', 'Prefijo'],
          ['r', 'Raíz'],
          ['s', 'Sufijo'],
          ['f', 'Morfema flexivo'],
        ],
        textos: [
          [
            ['des', 'p', 'Indica lo contrario.'],
            ['orden', 'r', 'Como en «ordenar» y «ordenanza».'],
            ['ad', 's', 'Forma el participio, usado como adjetivo.'],
            ['as', 'f', 'Femenino y plural.'],
          ],
          [
            ['in', 'p', 'Es negación.'],
            ['quiet', 'r', 'Como en «quieto» y «quietud».'],
            ['ud', 's', 'Forma nombres de cualidad.'],
            ['es', 'f', 'Plural.'],
          ],
          [
            ['re', 'p', 'Otra vez.'],
            ['constru', 'r', 'Como en «construir».'],
            ['cción', 's', 'La acción y su efecto.'],
          ],
          [
            ['libr', 'r', 'Como en «librero».'],
            ['er', 's', 'Indica el oficio.'],
            ['í', 's', 'Indica el lugar.'],
            ['as', 'f', 'Femenino y plural.'],
          ],
        ],
        mision: [
          'Trocea las cuatro palabras.',
          'Empieza por el final: género y número. Después busca la familia.',
          'Ya no hace falta memorizar: se ve cómo está hecha.',
        ],
      },
      {
        nombre: 'Tipos',
        tipo: 'clasifica',
        cajas: [
          ['d', 'Derivada'],
          ['c', 'Compuesta'],
          ['p', 'Parasintética'],
        ],
        cosas: [
          ['Imposible', 'd', 'In- + posible.'],
          ['Paraguas', 'c', 'Para + aguas.'],
          ['Embellecer', 'p', 'No existen «bellecer» ni «embello».'],
          ['Hierbabuena', 'c', 'Hierba + buena.'],
          ['Panadería', 'd', 'De «pan», con sufijos.'],
          ['Desalmado', 'p', 'No existen «almado» ni «desalma» con ese sentido.'],
          ['Agridulce', 'c', 'Agrio + dulce.'],
          ['Quinceañero', 'p', 'Quince + año + -ero: no existe «quinceaño» ni «añero».'],
          ['Inmoralidad', 'd', 'Existen «inmoral» y «moralidad».'],
          ['Aterrizar', 'p', 'No existen «terrizar» ni «aterra» con ese sentido.'],
        ],
        mision: [
          'Clasifica las diez palabras.',
          'Quita el prefijo; luego, solo el sufijo. ¿Existe lo que queda?',
          'La prueba de quitar es mejor que la intuición.',
        ],
      },
      {
        nombre: 'Construye',
        tipo: 'compone',
        junta: '',
        frases: [
          {
            pide: 'Que no se puede leer',
            piezas: ['i', 'leg', 'ible'],
            sobran: ['des', 'ción'],
            explica: 'El prefijo in- pierde la n delante de l.',
          },
          {
            pide: 'Hacer que algo sea más grande',
            piezas: ['en', 'grand', 'ecer'],
            sobran: ['re', 'eza'],
            explica: 'Es parasintética.',
          },
          {
            pide: 'Hacer algo más moderno',
            piezas: ['modern', 'iz', 'ar'],
            sobran: ['a', 'idad'],
            explica: '-izar forma verbos a partir de adjetivos.',
          },
          {
            pide: 'Aparato para medir la temperatura',
            piezas: ['termó', 'metro'],
            sobran: ['grafo', 'cronó'],
            explica: 'Compuesto culto con dos raíces griegas.',
          },
          {
            pide: 'Que se dedica a limpiar botas',
            piezas: ['limpia', 'botas'],
            sobran: ['dor', 'ero'],
            explica: 'Verbo + nombre: un molde muy frecuente en español.',
          },
        ],
        mision: [
          'Forma las cinco palabras.',
          'Decide primero la raíz.',
          'Con pocas piezas se hacen miles de palabras.',
        ],
      },
      {
        nombre: 'Otras vías',
        tipo: 'clasifica',
        pide: '¿Cómo ha nacido cada palabra?',
        cajas: [
          ['s', 'Sigla o acrónimo'],
          ['a', 'Acortamiento'],
          ['p', 'Préstamo'],
          ['o', 'Onomatopeya'],
        ],
        cosas: [
          ['Ovni', 's', 'Objeto volador no identificado.'],
          ['Bici', 'a', 'De «bicicleta».'],
          ['Túnel', 'p', 'Del inglés «tunnel».'],
          ['Tictac', 'o', 'Imita el reloj.'],
          ['Sida', 's', 'Síndrome de inmunodeficiencia adquirida.'],
          ['Chófer', 'p', 'Del francés «chauffeur».'],
          ['Cine', 'a', 'De «cinematógrafo».'],
          ['Informática', 's', 'De «información» y «automática», a través del francés.'],
          ['Maullar', 'o', 'Viene del sonido del gato.'],
        ],
        mision: [
          'Clasifica las nueve.',
          '¿Son iniciales, un trozo, una palabra de fuera o un sonido?',
          'La lengua no para de fabricar palabras.',
        ],
      },
    ],
  },
  dibujo: lamina('#dcfce7', d => {
    [
      ['en', '#f59e0b', 24],
      ['roj', '#dc2626', 42],
      ['ecer', '#2563eb', 48],
    ].reduce((x, [t, c, w]) => {
      d.caja(x, 28, w - 3, 34, c, { r: 5 });
      d.texto(t, x + w / 2 - 1, 46, 17, '#fff');
      return x + w;
    }, 23);
  }),
};
