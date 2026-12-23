import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Las constituciones españolas',
  curso: '2.º',
  texto: 'Compara soberanía, derechos y voto, de 1812 a 1978.',
  cursos: {
    2: [
      'España ha tenido siete constituciones en vigor: 1812, 1837, 1845, 1869, 1876, 1931 y 1978. El Estatuto Real de 1834 fue una carta otorgada: la concede el rey, no la nación.',
      'La gran pregunta es de quién es el poder. Soberanía nacional o popular: 1812, 1837, 1869, 1931 y 1978. Soberanía compartida entre el rey y las Cortes: 1845 y 1876.',
      'También cambian los derechos, la religión y el voto. El sufragio universal masculino aparece en 1868-69 y vuelve, para siempre, en 1890. Las mujeres votaron por primera vez en unas elecciones generales en 1933.',
    ],
    mas2: [
      [
        'La Pepa',
        'La de 1812 se aprobó en Cádiz el 19 de marzo, día de San José. Estuvo en vigor tres veces: 1812-14, 1820-23 y 1836-37.',
      ],
      [
        'Clara Campoamor',
        'Defendió el voto femenino en las Cortes de 1931, en contra de parte de sus propios compañeros. Se aprobó por 161 votos a 121.',
      ],
      ['Las que no llegaron', 'La de 1856 no se promulgó, y la federal de 1873 se quedó en proyecto.'],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Siete y una más',
        tipo: 'ordena',
        cosas: [
          ['Constitución de Cádiz', '1812'],
          ['Estatuto Real', '1834: carta otorgada'],
          ['Constitución progresista de la regencia', '1837'],
          ['Constitución moderada de Isabel II', '1845'],
          ['Constitución democrática del Sexenio', '1869'],
          ['Constitución de la Restauración', '1876: duró 47 años'],
          ['Constitución de la Segunda República', '1931'],
          ['Constitución actual', '1978'],
        ],
        mision: [
          'Ordena los ocho textos.',
          'El Estatuto Real llega a la muerte de Fernando VII.',
          'Casi cada cambio de régimen trajo la suya.',
        ],
      },
      {
        nombre: '¿De quién es la soberanía?',
        tipo: 'clasifica',
        cajas: [
          ['na', 'De la nación o del pueblo'],
          ['co', 'Compartida entre el rey y las Cortes'],
          ['re', 'Del rey'],
        ],
        cosas: [
          ['1812', 'na', '«La soberanía reside esencialmente en la Nación».'],
          ['1834', 're', 'La concede la regente María Cristina.'],
          ['1837', 'na', 'La reconoce en el preámbulo, aunque da mucho poder a la Corona.'],
          ['1845', 'co', 'Moderantismo: el voto queda para menos del 1 % de la población.'],
          ['1869', 'na', 'La primera democrática.'],
          ['1876', 'co', 'La ideó Cánovas.'],
          ['1931', 'na', '«Los poderes de todos sus órganos emanan del pueblo».'],
          ['1978', 'na', '«La soberanía nacional reside en el pueblo español».'],
        ],
        mision: [
          'Clasifica los ocho textos.',
          'Los moderados y Cánovas prefieren compartir.',
          'Es la primera pregunta que hay que hacerle a una constitución.',
        ],
      },
      {
        nombre: 'Un rasgo, una constitución',
        tipo: 'clasifica',
        pide: '¿A cuál corresponde?',
        cajas: [
          ['12', '1812'],
          ['69', '1869'],
          ['76', '1876'],
          ['31', '1931'],
          ['78', '1978'],
        ],
        cosas: [
          [
            'Religión católica única, «con exclusión de cualquier otra»',
            '12',
            'Fue la concesión de los liberales a los absolutistas.',
          ],
          ['Voto de hombres y mujeres mayores de 23 años', '31', 'La primera que reconoce el voto femenino.'],
          ['Permite otros cultos solo en privado', '76', 'Estado confesional con tolerancia.'],
          ['Reconoce por primera vez la libertad de culto', '69', 'También los derechos de reunión y asociación.'],
          ['Estado sin religión oficial y con divorcio', '31', '«El Estado español no tiene religión oficial».'],
          [
            'Estado de las autonomías',
            '78',
            'En 1931 ya se permitían regiones autónomas; en 1978 se extendió a todo el territorio.',
          ],
          ['Monarquía parlamentaria: el rey no gobierna', '78', 'Sus actos tienen que ir refrendados.'],
          [
            'Senado con miembros por derecho propio y nombrados por el rey',
            '76',
            'Grandes de España, obispos, generales…',
          ],
        ],
        mision: [
          'Relaciona los ocho rasgos.',
          'Fíjate en la religión: separa muy bien unas de otras.',
          'Con religión, voto y soberanía puedes reconocer casi cualquiera.',
        ],
      },
      {
        nombre: 'Comparar',
        tipo: 'responde',
        preguntas: [
          {
            p: '¿Qué diferencia hay entre una constitución y una carta otorgada?',
            ops: [
              'La carta la concede el rey; la constitución la aprueban unas Cortes',
              'La carta es más larga',
              'Ninguna',
            ],
            explica: 'Por eso el Estatuto Real de 1834 no se cuenta entre las constituciones.',
          },
          {
            p: '¿Qué es el sufragio censitario?',
            ops: [
              'Solo votan quienes tienen cierta renta o pagan ciertos impuestos',
              'Votan todos los hombres',
              'Votan solo quienes figuran en el censo de una ciudad',
            ],
            explica: 'Con la ley de 1846 votaba menos del 1 % de la población.',
          },
          {
            p: '¿Por qué se llama «de consenso» a la de 1978?',
            ops: ['La pactaron partidos de ideas muy distintas', 'La aprobó un solo partido', 'La escribió el rey'],
            explica: 'Tuvo siete ponentes y se votó en referéndum el 6 de diciembre de 1978.',
          },
          {
            p: '¿Por qué duró tanto la de 1876?',
            ops: [
              'Era flexible: dejaba muchos asuntos a las leyes de cada Gobierno',
              'Era la más democrática',
              'Nadie la conocía',
            ],
            explica: 'Así podían gobernar con ella conservadores y liberales. La suspendió Primo de Rivera en 1923.',
          },
        ],
        mision: [
          'Contesta a las cuatro sin fallos pendientes.',
          'Fíjate en quién la hace y quién vota.',
          'Comparar es más útil que memorizar una lista de fechas.',
        ],
      },
    ],
  },
  dibujo: lamina('#fee2e2', d => {
    d.caja(46, 10, 68, 74, '#fffbeb', { r: 4 });
    d.caja(46, 10, 12, 74, '#b91c1c', { r: 4 });
    d.texto('1978', 86, 32, 18, '#7f1d1d');
    [46, 55, 64, 73].forEach(y => d.segmento(66, y, 106, y, '#a8a29e', 2));
  }),
};
