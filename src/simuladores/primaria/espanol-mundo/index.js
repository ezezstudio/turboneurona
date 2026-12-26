import { lamina } from '../../../motor/dibujo.js';
import { pintaMapa } from '../../../motor/mundo.js';

export default {
  titulo: 'El español en el mundo',
  curso: '5.º y 6.º',
  texto: 'Viaja por los países que hablan español y descubre cómo llaman a las mismas cosas.',
  cursos: {
    5: [
      'El español es la lengua oficial de veinte países: España, Guinea Ecuatorial y dieciocho de América. También se habla en Puerto Rico y, mucho, en Estados Unidos.',
      'En cada lugar se habla de una manera. Cambian la música al hablar y algunas palabras, pero nos entendemos todos. Ninguna manera es mejor que otra.',
    ],
    6: [
      'Según el Instituto Cervantes, en 2025 había unos 520 millones de personas con el español como lengua materna, y más de 600 millones si se cuenta a quienes lo estudian o lo hablan un poco.',
      'El español convive con otras lenguas. En España, con el catalán, el gallego y el euskera, entre otras. En América, con cientos de lenguas indígenas: quechua, guaraní, náhuatl, maya…',
      'Muchas palabras que usas todos los días vienen de ellas: chocolate, tomate, canoa, patata o cacao.',
    ],
    mas5: [
      [
        'Tú y vos',
        'En Argentina, Uruguay y otros lugares se dice «vos tenés» en vez de «tú tienes». No es un error: es su forma correcta.',
      ],
    ],
    mas6: [
      [
        'Vosotros y ustedes',
        'En casi toda España se dice «vosotros venís» a los amigos. En América, en Canarias y en parte de Andalucía se dice «ustedes vienen».',
      ],
      [
        'Una ortografía común',
        'Las academias de la lengua de todos los países acuerdan juntas las normas de escritura. Por eso un libro de México se lee sin problema en Chile o en España.',
      ],
    ],
  },
  dibujo: lamina('#dbeafe', d => {
    pintaMapa(d.ctx, -6, -4, 172, '#94a3b8');
    for (const [x, y, c] of [
      [48, 66, '#dc2626'],
      [36, 32, '#d97706'],
      [80, 22, '#7c3aed'],
    ]) {
      d.circulo(x, y, 11, '#fff', { trazo: c, g: 3 });
      d.texto('ñ', x, y, 14, c);
    }
  }),
  taller: {
    pestana: 'El español',
    retos: [
      {
        nombre: 'América en español',
        tipo: 'senala',
        pide: 'Busca el país y toca su número.',
        mapa: [-170, 34, 20, -57],
        puntos: [
          ['México', -102, 24, 'es el país con más hablantes de español del mundo.'],
          ['Cuba', -78, 21.6, 'es una isla del Caribe.'],
          ['Costa Rica', -84.2, 9.9, 'está en América Central, entre dos océanos.'],
          ['Colombia', -73.5, 4.5, 'tiene costa en el Pacífico y en el Caribe.'],
          ['Perú', -75, -9.5, 'también son oficiales el quechua y el aimara.'],
          ['Bolivia', -64.5, -17, 'reconoce más de treinta lenguas indígenas.'],
          ['Paraguay', -58, -23.3, 'casi todo el mundo habla además guaraní.'],
          ['Argentina', -65, -38, 'es el país más grande de los que hablan español.'],
          ['Chile', -71.3, -30, 'es largo y estrecho, junto al Pacífico.'],
        ],
        mision: [
          'Encuentra nueve países americanos que hablan español.',
          'México está al norte. Chile y Argentina, al sur.',
          'El español cruza el continente entero, de México a la Tierra del Fuego.',
        ],
      },
      {
        nombre: 'La misma cosa, otro nombre',
        tipo: 'responde',
        pide: 'Alguien te habla desde otro país. ¿Qué te está diciendo?',
        ayuda: [['Truco', 'Lee la frase entera: el resto te da la pista']],
        preguntas: [
          {
            cita: 'Desde México: «Voy a llegar tarde, se me fue el camión».',
            p: '¿Qué ha perdido?',
            ops: ['El autobús', 'El tren', 'Un juguete'],
            explica: 'En México el autobús es el camión. En Cuba y en Canarias, la guagua. En Argentina, el colectivo.',
          },
          {
            cita: 'Desde Colombia: «Apunta mi número de celular».',
            p: '¿Qué te da?',
            ops: ['El número del móvil', 'El número de su casa', 'El número de una célula'],
            explica: 'En casi toda América se dice celular.',
          },
          {
            cita: 'Desde Argentina: «Hace calor, vamos a la pileta».',
            p: '¿Adónde te invita?',
            ops: ['A la piscina', 'A la cocina', 'A la playa'],
            explica: 'En México la llaman alberca.',
          },
          {
            cita: 'Desde Chile: «Hoy hay porotos para almorzar».',
            p: '¿Qué hay de comer?',
            ops: ['Judías', 'Puerros', 'Pollo'],
            explica: 'Porotos en Chile y Argentina, frijoles en México y América Central, caraotas en Venezuela.',
          },
          {
            cita: 'Desde Perú: «Tráeme la computadora».',
            p: '¿Qué quiere?',
            ops: ['El ordenador', 'La calculadora', 'El mando'],
            explica: 'Ordenador se dice casi solo en España.',
          },
        ],
        mision: [
          'Entiende cinco mensajes de cinco países.',
          'Piensa qué tendría sentido en esa frase.',
          'Con una palabra distinta y todo, te has enterado.',
        ],
      },
      {
        nombre: '¿De dónde viene?',
        tipo: 'clasifica',
        pide: 'Todas son palabras del español. ¿De qué lengua llegaron?',
        cajas: [
          ['a', 'De lenguas de América'],
          ['r', 'Del árabe'],
          ['i', 'Del inglés'],
        ],
        ayuda: [
          ['América', 'plantas, comidas y animales de allí'],
          ['Árabe', 'muchas empiezan por «al-» o «a-»'],
          ['Inglés', 'deportes e informática'],
        ],
        cosas: [
          ['chocolate', 'a', 'viene de México.'],
          ['tomate', 'a', 'del náhuatl «tomatl».'],
          ['canoa', 'a', 'del taíno. Fue de las primeras en llegar.'],
          ['cóndor', 'a', 'del quechua.'],
          ['almohada', 'r', 'como casi todas las que empiezan por «al-».'],
          ['azúcar', 'r', 'llegó con el cultivo de la caña.'],
          ['aceituna', 'r', 'aceite también es árabe.'],
          ['fútbol', 'i', 'de «football».'],
          ['tuit', 'i', 'de «tweet», el sonido de un pájaro.'],
        ],
        mision: [
          'Averigua de dónde vienen nueve palabras.',
          'Piensa quién conoció primero esa cosa.',
          'Las lenguas viajan con las personas, las comidas y los inventos.',
        ],
      },
      {
        nombre: '¿Verdad o tópico?',
        tipo: 'clasifica',
        pide: '¿Es un hecho o es una idea equivocada?',
        cajas: [
          ['v', 'Es verdad'],
          ['t', 'Es un tópico falso'],
        ],
        cosas: [
          [
            'Hay más hablantes de español en América que en España.',
            'v',
            'solo México ya tiene más del doble que España.',
          ],
          [
            'En Brasil la lengua oficial es el portugués.',
            'v',
            'es el país más grande de América del Sur y no habla español.',
          ],
          ['En Guinea Ecuatorial el español es oficial.', 'v', 'está en África.'],
          ['En Estados Unidos hay millones de hablantes de español.', 'v', 'son decenas de millones.'],
          ['El español bueno es solo el de España.', 't', 'cada país tiene su forma correcta.'],
          ['Quien dice «vos tenés» habla mal.', 't', 'es la norma culta en Argentina y Uruguay.'],
          ['Los dialectos son lenguas peores.', 't', 'todos hablamos alguna variedad.'],
        ],
        mision: [
          'Separa los hechos de los tópicos.',
          'Desconfía de las frases que dicen que alguien habla mal.',
          'Una lengua de cientos de millones de personas no tiene un solo dueño.',
        ],
      },
    ],
  },
};
