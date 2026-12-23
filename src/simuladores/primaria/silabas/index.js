import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Tren de sílabas',
  curso: '1.º y 2.º',
  texto: 'Engancha las sílabas para formar palabras.',
  cursos: {
    1: [
      'Las palabras se parten en trozos al decirlas despacio. Cada trozo es una sílaba. Da una palmada por cada una: pe-lo-ta.',
      'Si cambias el orden, sale otra palabra, o ninguna.',
    ],
    2: [
      'Hay palabras de una sílaba, como «sol», y otras de muchas, como «bi-ci-cle-ta».',
      'En todas las palabras hay una sílaba que suena más fuerte. En «pe-lo-ta» es «lo».',
    ],
    mas2: [
      [
        'Al final de la línea',
        'Si no cabe una palabra, se corta con un guion entre dos sílabas: «pelo-ta», nunca «pelot-a».',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    [
      ['ga', '#dc2626'],
      ['li', '#0369a1'],
      ['na', '#15803d'],
    ].forEach(([t, c], i) => {
      d.caja(14 + i * 46, 30, 40, 28, c, { r: 4 });
      d.texto(t, 34 + i * 46, 45, 16, '#fff');
      d.circulo(24 + i * 46, 63, 5, '#1e293b');
      d.circulo(44 + i * 46, 63, 5, '#1e293b');
    });
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'Palabras cortas',
        tipo: 'compone',
        junta: '',
        pide: 'Toca las sílabas en orden.',
        mision: ['Forma cuatro palabras.', 'Di las sílabas en voz alta.', 'Cada trozo, una palmada.'],
        frases: [
          { pide: 'Maúlla', piezas: ['ga', 'to'], sobran: ['pe'], explica: 'ga-to' },
          { pide: 'Se toma en verano', piezas: ['he', 'la', 'do'], sobran: ['ca'], explica: 'he-la-do' },
          { pide: 'Vuela con hilo', piezas: ['co', 'me', 'ta'], sobran: ['pa'], explica: 'co-me-ta' },
          { pide: 'Sale de noche', piezas: ['lu', 'na'], sobran: ['ma'], explica: 'lu-na' },
        ],
      },
      {
        nombre: 'Sílabas difíciles',
        tipo: 'compone',
        junta: '',
        pide: 'Toca las sílabas en orden.',
        mision: [
          'Forma palabras con sílabas de tres letras.',
          'Lee despacio las letras que van juntas: bl, tr, pl…',
          'Las letras «bl», «tr» o «pl» no se separan nunca.',
        ],
        frases: [
          {
            pide: 'Sirve para escribir y es de papel',
            piezas: ['li', 'bre', 'ta'],
            sobran: ['be'],
            explica: 'li-bre-ta',
          },
          { pide: 'Crece en la tierra', piezas: ['plan', 'ta'], sobran: ['pan'], explica: 'plan-ta' },
          {
            pide: 'Tiene ruedas y pedales',
            piezas: ['bi', 'ci', 'cle', 'ta'],
            sobran: ['ce'],
            explica: 'bi-ci-cle-ta',
          },
          { pide: 'Se abre cuando llueve', piezas: ['pa', 'ra', 'guas'], sobran: ['gas'], explica: 'pa-ra-guas' },
        ],
      },
      {
        nombre: '¿Cuántas tiene?',
        tipo: 'clasifica',
        cajas: [
          ['1', '1 sílaba'],
          ['2', '2 sílabas'],
          ['3', '3 sílabas'],
          ['4', '4 sílabas'],
        ],
        mision: [
          'Cuenta las sílabas de ocho palabras.',
          'Da una palmada por cada trozo.',
          'Contar sílabas sirve también para hacer poesías.',
        ],
        cosas: [
          ['Sol', '1', 'suena de un golpe.'],
          ['Mesa', '2', 'me-sa.'],
          ['Tomate', '3', 'to-ma-te.'],
          ['Mariposa', '4', 'ma-ri-po-sa.'],
          ['Pan', '1', 'suena de un golpe.'],
          ['Árbol', '2', 'ár-bol.'],
          ['Zapato', '3', 'za-pa-to.'],
          ['Elefante', '4', 'e-le-fan-te.'],
        ],
      },
      {
        nombre: 'Al revés',
        tipo: 'compone',
        junta: '',
        pide: 'Con las mismas sílabas salen dos palabras.',
        mision: [
          'Forma parejas de palabras con las mismas sílabas.',
          'Empieza por la otra sílaba.',
          'El orden cambia el significado.',
        ],
        frases: [
          { pide: 'Da leche', piezas: ['va', 'ca'], explica: 'va-ca' },
          { pide: 'Las mismas, al revés: hace un hoyo', piezas: ['ca', 'va'], explica: 'ca-va' },
          { pide: 'Tiene puertas y ventanas', piezas: ['ca', 'sa'], explica: 'ca-sa' },
          { pide: 'Las mismas, al revés: pone fuera', piezas: ['sa', 'ca'], explica: 'sa-ca' },
        ],
      },
    ],
  },
};
