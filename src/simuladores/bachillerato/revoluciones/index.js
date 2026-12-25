import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'De las revoluciones a las guerras',
  curso: '1.º',
  texto: 'Ordena causas y hechos de 1776 a 1945.',
  cursos: {
    1: [
      'Entre 1776 y 1848, las revoluciones liberales acabaron con el Antiguo Régimen: súbditos que pasan a ser ciudadanos, soberanía nacional, constituciones y división de poderes.',
      'La industrialización creó dos clases nuevas, la burguesía industrial y el proletariado. El nacionalismo unificó Italia y Alemania. El imperialismo repartió África y Asia y aumentó la rivalidad entre potencias.',
      'Esas tensiones llevaron a la Primera Guerra Mundial. De ella salieron la Revolución rusa, los fascismos y, con la crisis de 1929, la Segunda.',
    ],
    mas1: [
      [
        'Causas y chispa',
        'No confundas las causas profundas de una guerra con el hecho que la enciende. El atentado de Sarajevo fue la chispa; las alianzas y la carrera de armamentos, la pólvora.',
      ],
      ['El siglo corto', 'El historiador Eric Hobsbawm llamó así al periodo de 1914 a 1991.'],
      [
        'Olimpia de Gouges',
        'En 1791 escribió la Declaración de los Derechos de la Mujer y de la Ciudadana. La guillotinaron en 1793.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'De 1776 a 1945',
        tipo: 'ordena',
        cosas: [
          ['Independencia de Estados Unidos', '1776'],
          ['Toma de la Bastilla', '1789'],
          ['Congreso de Viena', '1814-1815'],
          ['Primavera de los Pueblos', '1848'],
          ['Unificación de Alemania', '1871'],
          ['Conferencia de Berlín', '1884-1885'],
          ['Primera Guerra Mundial', '1914'],
          ['Revolución de Octubre en Rusia', '1917'],
          ['Hitler llega al poder', '1933'],
          ['Fin de la Segunda Guerra Mundial', '1945'],
        ],
        mision: [
          'Ordena los diez hechos.',
          'El Congreso de Viena intenta deshacer lo que hizo la Revolución francesa.',
          'Un siglo y medio que cambió quién manda y en nombre de quién.',
        ],
      },
      {
        nombre: 'Causa o consecuencia',
        tipo: 'clasifica',
        pide: 'Respecto a la Primera Guerra Mundial…',
        cajas: [
          ['ca', 'Causa profunda'],
          ['ch', 'Hecho que la desencadenó'],
          ['co', 'Consecuencia'],
        ],
        cosas: [
          ['El sistema de alianzas', 'ca', 'Convirtió un conflicto local en una guerra europea.'],
          ['El atentado de Sarajevo', 'ch', 'El 28 de junio de 1914 mataron al heredero austrohúngaro.'],
          ['La rivalidad por las colonias', 'ca', 'Hubo dos crisis solo por Marruecos.'],
          ['La desaparición de cuatro imperios', 'co', 'El alemán, el austrohúngaro, el ruso y el otomano.'],
          ['La carrera de armamentos', 'ca', 'Sobre todo la naval, entre Alemania y el Reino Unido.'],
          ['El Tratado de Versalles', 'co', 'Puso a Alemania unas condiciones muy duras.'],
          ['El ultimátum de Austria-Hungría a Serbia', 'ch', 'En julio de 1914 puso en marcha las alianzas.'],
          ['La Sociedad de Naciones', 'co', 'Quiso evitar otra guerra y no lo consiguió.'],
          ['Los nacionalismos en los Balcanes', 'ca', 'Se los llamaba «el polvorín de Europa».'],
        ],
        mision: [
          'Clasifica los nueve.',
          'La chispa ocurre en semanas; las causas, en décadas.',
          'Así se responde a una pregunta de causas en un examen.',
        ],
      },
      {
        nombre: '¿Quién lo diría?',
        tipo: 'clasifica',
        pide: '¿Con qué ideología encaja cada frase?',
        cajas: [
          ['li', 'Liberalismo'],
          ['ma', 'Marxismo'],
          ['an', 'Anarquismo'],
          ['fa', 'Fascismo'],
        ],
        cosas: [
          [
            '«La ley debe proteger la propiedad y la libertad de cada persona»',
            'li',
            'Pone al individuo en el centro.',
          ],
          ['«La historia es una lucha de clases»', 'ma', 'Es la idea que abre el Manifiesto comunista, de 1848.'],
          ['«Ni dios, ni patria, ni patrón»', 'an', 'Rechaza cualquier autoridad, también la del Estado.'],
          ['«Todo dentro del Estado, nada contra el Estado»', 'fa', 'Resume una frase de Mussolini.'],
          [
            '«Los trabajadores tienen que conquistar el Estado»',
            'ma',
            'Para llegar después a una sociedad sin clases.',
          ],
          ['«Los poderes deben estar separados»', 'li', 'Viene de Montesquieu.'],
          ['«Hay que abolir el Estado, no conquistarlo»', 'an', 'Fue la gran discusión entre Bakunin y Marx.'],
          ['«La nación necesita un jefe y un solo partido»', 'fa', 'Culto al líder y fin del pluralismo.'],
        ],
        mision: [
          'Clasifica las ocho frases.',
          'Pregúntate qué piensa cada una del Estado.',
          'Marxistas y anarquistas compartían la crítica al capitalismo, no el camino.',
        ],
      },
      {
        nombre: 'Leer una fuente',
        tipo: 'responde',
        preguntas: [
          {
            cita: '«Los hombres nacen y permanecen libres e iguales en derechos.»',
            p: '¿De dónde es?',
            ops: [
              'Declaración de los Derechos del Hombre y del Ciudadano, 1789',
              'Tratado de Versalles, 1919',
              'Congreso de Viena, 1815',
            ],
            explica: 'Es su primer artículo. Acaba con los privilegios de la sociedad estamental.',
          },
          {
            p: 'Un cartel de 1917 pide «paz, pan y tierra». ¿A quién convence?',
            ops: ['A soldados, obreros y campesinos rusos', 'A la burguesía francesa', 'A los nobles prusianos'],
            explica: 'Lo usaron los bolcheviques contra la guerra, el hambre y los latifundios.',
          },
          {
            p: 'Un gráfico enseña que el desempleo en Alemania sube de 1,5 a 6 millones entre 1929 y 1932, y también los votos nazis. ¿Qué puedes afirmar?',
            ops: [
              'Que la crisis ayudó a su ascenso, aunque hubo más causas',
              'Que el desempleo es la única causa',
              'Que no tienen relación',
            ],
            explica: 'Cuentan también Versalles, el miedo al comunismo y el apoyo de las élites.',
          },
        ],
        mision: [
          'Contesta a las tres sin fallos pendientes.',
          'Mira la fecha, el autor y a quién se dirige.',
          'Que dos cosas suban a la vez no demuestra que una sea la única causa de la otra.',
        ],
      },
    ],
  },
  dibujo: lamina('#dbeafe', d => {
    d.segmento(40, 80, 40, 10, '#78350f', 3);
    d.caja(42, 12, 24, 30, '#1d4ed8');
    d.caja(66, 12, 24, 30, '#fff');
    d.caja(90, 12, 24, 30, '#dc2626');
    d.figura(
      [
        [96, 80],
        [102, 58],
        [126, 58],
        [132, 80],
      ],
      '#78716c',
    );
    d.caja(108, 46, 12, 12, '#78716c');
  }),
};
