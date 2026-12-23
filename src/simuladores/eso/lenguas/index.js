import { rect } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';
import { sitio, espana } from '../../../motor/espana.js';

export default {
  titulo: 'Las lenguas de España',
  curso: '1.º a 3.º',
  texto: 'Sitúa las lenguas y de dónde vienen.',
  cursos: {
    1: [
      'En España se hablan varias lenguas. El castellano es oficial en todo el país. También son oficiales, en sus comunidades, el catalán o valenciano, el gallego, el euskera y el aranés.',
    ],
    2: [
      'El castellano, el catalán y el gallego vienen del latín, igual que el italiano, el francés o el portugués: son lenguas románicas. El euskera, no: es anterior, y no se conoce su origen.',
      'El asturleonés y el aragonés tienen protección, pero no son oficiales.',
    ],
    3: [
      'Una lengua tiene variedades: dialectos geográficos, como el andaluz o el canario; registros, según la situación; y niveles, según la formación. Ninguna es «peor».',
      'El bilingüismo es usar dos lenguas. Hay diglosia cuando una tiene más prestigio que la otra.',
    ],
    mas2: [
      [
        'Las palabras viajan',
        'Del árabe vienen aceite, azúcar o alcalde. Del euskera, izquierda. Del catalán, paella. Del gallego o del portugués, morriña o mejillón.',
      ],
    ],
    mas3: [
      [
        'El español en el mundo',
        'Casi 500 millones de personas lo tienen como lengua materna. Menos de una de cada diez vive en España.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.texto('Hola', 40, 24, 19, '#b91c1c');
    d.texto('Ola', 118, 22, 17, '#0369a1');
    d.texto('Kaixo', 46, 66, 19, '#15803d');
    d.texto('Hola', 120, 58, 15, '#d97706');
    d.texto('Adiu', 98, 78, 13, '#7c3aed');
  }),
  taller: {
    pestana: 'Las lenguas',
    retos: [
      {
        nombre: 'En el mapa',
        tipo: 'senala',
        dibujo:
          rect(0, 0, 960, 640, '#dbeafe') +
          espana(n =>
            /Catal|Bale|Valenc/.test(n)
              ? '#fed7aa'
              : /Galicia/.test(n)
                ? '#bae6fd'
                : /Vasco|Navarra/.test(n)
                  ? '#bbf7d0'
                  : '#f1f5f9',
          ),
        alto: 640,
        puntos: [
          ['Gallego', ...sitio(-7.9, 42.8), 'es muy parecido al portugués.'],
          ['Euskera', ...sitio(-2.5, 43.1), 'se habla en el País Vasco y en parte de Navarra.'],
          ['Catalán', ...sitio(1.5, 41.6), 'se habla en Cataluña y en Baleares.'],
          ['Valenciano', ...sitio(-0.6, 39.4), 'es el nombre que tiene esta lengua en la Comunidad Valenciana.'],
          ['Aranés', ...sitio(0.8, 42.7), 'es una variedad del occitano, en el Valle de Arán.'],
          ['Asturleonés', ...sitio(-5.9, 43.3), 'tiene protección, pero no es oficial.'],
          ['Aragonés', ...sitio(-0.2, 42.55), 'se conserva en los valles del Pirineo.'],
        ],
        mision: [
          'Sitúa siete lenguas.',
          'Las del norte se reparten de oeste a este.',
          'Cuatro de cada diez españoles viven en una comunidad con dos lenguas oficiales.',
        ],
      },
      {
        nombre: 'De dónde vienen',
        tipo: 'clasifica',
        cajas: [
          ['l', 'Del latín'],
          ['n', 'De otro origen'],
        ],
        mision: [
          'Separa las lenguas románicas del resto.',
          'Compara cómo se dice «agua»: agua, aigua, auga, acqua…',
          'Las lenguas tienen familia, como las personas.',
        ],
        cosas: [
          ['Gallego', 'l', '«auga».'],
          ['Euskera', 'n', '«ur». No se parece a ninguna otra.'],
          ['Catalán', 'l', '«aigua».'],
          ['Italiano', 'l', '«acqua».'],
          ['Alemán', 'n', 'es germánica: «Wasser».'],
          ['Rumano', 'l', '«apă».'],
          ['Árabe', 'n', 'es semítica.'],
          ['Aragonés', 'l', '«augua».'],
          ['Inglés', 'n', 'es germánica, aunque tiene muchas palabras latinas.'],
        ],
      },
      {
        nombre: 'Palabras que vinieron de fuera',
        tipo: 'clasifica',
        cajas: [
          ['a', 'Del árabe'],
          ['i', 'Del inglés'],
          ['m', 'De lenguas de América'],
        ],
        mision: [
          'Averigua de dónde llegaron nueve palabras.',
          'Muchas del árabe empiezan por «al-».',
          'Cada palabra prestada cuenta un encuentro.',
        ],
        cosas: [
          ['almohada', 'a', 'al- es el artículo árabe.'],
          ['chocolate', 'm', 'del náhuatl.'],
          ['fútbol', 'i', 'de football.'],
          ['aceituna', 'a', 'como aceite.'],
          ['tomate', 'm', 'del náhuatl.'],
          ['líder', 'i', 'de leader.'],
          ['alcalde', 'a', 'quería decir «el juez».'],
          ['canoa', 'm', 'del taíno. Es de las primeras que llegaron.'],
          ['cóndor', 'm', 'del quechua.'],
        ],
      },
      {
        nombre: 'Variedades y prejuicios',
        tipo: 'responde',
        mision: [
          'Decide si estas ideas se sostienen.',
          'Separa lo que es distinto de lo que es incorrecto.',
          'Todas las variedades sirven para decirlo todo.',
        ],
        preguntas: [
          {
            p: '«En Andalucía se habla mal.» ¿Qué dices?',
            ops: ['Es un prejuicio: es una variedad del español', 'Es verdad', 'Solo en los pueblos'],
            explica: 'Aspirar las eses o decir «zapato» con ese son rasgos, no errores.',
          },
          {
            p: 'Escribes a la directora: «Ey, ¿qué pasa?». ¿Qué falla?',
            ops: ['El registro', 'La lengua', 'El dialecto'],
            explica: 'La frase vale con amigos, pero no en esa situación.',
          },
          {
            p: '¿Qué es el español de México?',
            ops: ['Una variedad tan correcta como la de España', 'Un español mal aprendido', 'Otra lengua'],
            explica: 'Allí viven más hablantes que en ningún otro país.',
          },
        ],
      },
    ],
  },
};
