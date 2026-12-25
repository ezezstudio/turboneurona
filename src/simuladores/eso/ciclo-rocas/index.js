import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El ciclo de las rocas',
  curso: '1.º',
  texto: 'Descubre qué proceso convierte cada roca en otra.',
  cursos: {
    1: [
      'Las rocas se dividen en tres tipos según cómo se forman. Las ígneas o magmáticas salen del magma que se enfría. Las sedimentarias se forman con restos que se acumulan y se compactan. Las metamórficas cambian por el calor y la presión, sin fundirse.',
      'Ninguna roca es para siempre: con el tiempo, unas se convierten en otras.',
    ],
    mas1: [
      [
        'Rápido o despacio',
        'Si el magma se enfría despacio, bajo tierra, los cristales son grandes, como en el granito. Si se enfría deprisa, en la superficie, son tan pequeños que casi no se ven, como en el basalto.',
      ],
      [
        'En las montañas',
        'El corazón de muchas cordilleras es de granito y de gneis. En las llanuras de alrededor suele haber arcillas, yesos y calizas.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    const p = [
      [80, 18, '#dc2626'],
      [128, 66, '#d97706'],
      [32, 66, '#7c3aed'],
    ];
    for (const [x, y, c] of p)
      d.figura(
        [
          [x - 15, y + 8],
          [x - 11, y - 8],
          [x + 3, y - 12],
          [x + 15, y - 2],
          [x + 11, y + 10],
        ],
        c,
      );
    d.linea(
      [
        [98, 28],
        [116, 48],
      ],
      '#475569',
      3,
    );
    d.linea(
      [
        [110, 70],
        [52, 70],
      ],
      '#475569',
      3,
    );
    d.linea(
      [
        [42, 50],
        [62, 28],
      ],
      '#475569',
      3,
    );
  }),
  taller: {
    pestana: 'El ciclo',
    retos: [
      {
        nombre: 'Tres familias',
        tipo: 'clasifica',
        cajas: [
          ['i', 'Ígnea'],
          ['s', 'Sedimentaria'],
          ['m', 'Metamórfica'],
        ],
        ayuda: [
          ['Cristales entrelazados', 'ígnea'],
          ['Granos, capas o fósiles', 'sedimentaria'],
          ['Láminas o bandas', 'metamórfica'],
        ],
        mision: [
          'Clasifica ocho rocas por lo que se ve en ellas.',
          'Los fósiles no resistirían el calor del magma.',
          'La textura de una roca cuenta cómo se formó.',
        ],
        cosas: [
          ['Granito: cristales grandes, a la vista', 'i', 'se enfrió despacio, bajo tierra.'],
          ['Arenisca: granos de arena unidos', 's', 'es arena que se ha compactado.'],
          ['Pizarra: se parte en láminas', 'm', 'viene de la arcilla, apretada.'],
          ['Basalto: oscuro y de grano muy fino', 'i', 'es lava que se enfrió deprisa.'],
          ['Caliza con conchas', 's', 'se formó en el fondo del mar.'],
          ['Mármol: cristales de calcita soldados', 'm', 'es caliza que se calentó mucho.'],
          ['Pumita: llena de burbujas, flota', 'i', 'los gases escaparon de la lava.'],
          ['Gneis: bandas claras y oscuras', 'm', 'puede venir del granito.'],
        ],
      },
      {
        nombre: '¿Qué ha pasado?',
        tipo: 'responde',
        mision: [
          'Di qué proceso convierte cada roca en otra.',
          'Distingue entre cambiar y fundirse.',
          'Con tres tipos de proceso basta para dar la vuelta completa al ciclo.',
        ],
        preguntas: [
          {
            p: 'Del granito a los granos de arena:',
            ops: ['Meteorización y erosión', 'Fusión', 'Calor y presión'],
            explica: 'El hielo, el agua y el viento lo rompen y lo arrastran.',
          },
          {
            p: 'De la arena a la arenisca:',
            ops: ['Compactación y cementación', 'Enfriamiento', 'Fusión'],
            explica: 'El peso de las capas de encima la aprieta, y las sales del agua la pegan.',
          },
          {
            p: 'De la caliza al mármol:',
            ops: ['Calor y presión, sin fundirse', 'Fusión', 'Erosión'],
            explica: 'Es metamorfismo.',
          },
          {
            p: 'Del gneis al magma:',
            ops: ['Fusión', 'Cementación', 'Erosión'],
            explica: 'Si se funde, deja de ser metamórfica y vuelve a empezar.',
          },
        ],
      },
      {
        nombre: 'La historia de un grano',
        tipo: 'ordena',
        pide: 'Toca lo que le pasa al grano, en orden.',
        mision: [
          'Ordena el viaje de un grano de granito hasta ser magma.',
          'Primero tiene que soltarse de la montaña.',
          'Una vuelta puede durar cientos de millones de años.',
        ],
        cosas: [
          ['El magma se enfría bajo tierra', 'Se forma el granito.'],
          ['La montaña sube y se desgasta', 'El granito queda al aire.'],
          ['El hielo rompe la roca', 'Se suelta un grano de cuarzo.'],
          ['El río lo lleva al mar', 'Se redondea por el camino.'],
          ['Otras capas lo entierran', 'Se forma una arenisca.'],
          ['El calor y la presión lo transforman', 'La arenisca pasa a cuarcita.'],
          ['Se funde', 'Vuelve a ser magma.'],
        ],
      },
    ],
  },
};
