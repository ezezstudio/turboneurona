import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: '¿De qué está hecho?',
  curso: '1.º a 3.º',
  texto: 'Elige el material que mejor sirve para cada objeto.',
  cursos: {
    1: [
      'Las cosas están hechas de materiales: madera, metal, plástico, tela, vidrio, papel…',
      'Cada material es distinto al tocarlo.',
    ],
    2: [
      'Unos materiales son duros y otros, blandos. Unos dejan pasar la luz y otros, no. Se elige el que mejor sirve.',
      'Una ventana de madera no dejaría ver la calle.',
    ],
    3: [
      'Algunos materiales salen de la naturaleza, como la madera, la lana o la piedra. Otros los fabricamos, como el plástico, el papel y el vidrio.',
      'Lo que notamos de un material se llama propiedad: dureza, transparencia, elasticidad…',
    ],
    mas3: [
      [
        'Que no se gasten',
        'Muchos materiales se pueden volver a usar. El vidrio y el metal se reciclan una y otra vez.',
      ],
    ],
  },
  dibujo: lamina('#fef9c3', d => {
    d.caja(16, 26, 34, 40, '#b45309', { r: 2 });
    d.linea(
      [
        [24, 26],
        [24, 66],
      ],
      '#92400e',
      1.5,
    );
    d.linea(
      [
        [36, 26],
        [36, 66],
      ],
      '#92400e',
      1.5,
    );
    d.caja(63, 26, 34, 40, '#bae6fd', { trazo: '#0369a1', r: 2 });
    d.linea(
      [
        [70, 44],
        [82, 32],
      ],
      '#fff',
      3,
    );
    d.caja(110, 26, 34, 40, '#94a3b8', { r: 2 });
    for (const [x, y] of [
      [115, 31],
      [139, 31],
      [115, 61],
      [139, 61],
    ])
      d.circulo(x, y, 2, '#334155');
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: '¿De qué está hecho?',
        tipo: 'clasifica',
        cajas: [
          ['ma', 'Madera'],
          ['me', 'Metal'],
          ['vi', 'Vidrio'],
          ['te', 'Tela'],
        ],
        mision: [
          'Pon cada cosa con su material.',
          'Imagina qué notas al tocarla.',
          'El material se nota en el tacto, el peso y el sonido.',
        ],
        cosas: [
          ['Cuchara', 'me', 'es dura y no se rompe al caer.'],
          ['Camiseta', 'te', 'es suave y se dobla.'],
          ['Ventana', 'vi', 'deja ver a través.'],
          ['Lápiz', 'ma', 'por fuera es madera de árbol.'],
          ['Llave', 'me', 'tiene que ser muy dura.'],
          ['Cortina', 'te', 'cae y se recoge con facilidad.'],
          ['Botella que se rompe', 'vi', 'el vidrio es duro, pero frágil.'],
          ['Tronco', 'ma', 'es madera sin trabajar.'],
        ],
      },
      {
        nombre: 'Elige el mejor',
        tipo: 'responde',
        mision: [
          'Elige el mejor material para cada cosa.',
          'Piensa qué pasaría con cada uno de los otros.',
          'Un buen material es el que hace bien su trabajo.',
        ],
        preguntas: [
          {
            p: 'Un paraguas tiene que parar el agua y doblarse. ¿De qué lo haces?',
            ops: ['Tela impermeable', 'Papel', 'Vidrio'],
            explica: 'El papel se empapa y el vidrio no se dobla.',
          },
          {
            p: '¿Y el mango de una sartén?',
            ops: ['Madera o plástico duro', 'Metal', 'Papel'],
            explica: 'El metal se calienta y quemaría la mano.',
          },
          {
            p: '¿Y las gafas de bucear?',
            ops: ['Un material transparente', 'Madera', 'Tela'],
            explica: 'Hace falta que pase la luz.',
          },
          {
            p: '¿Y una goma del pelo?',
            ops: ['Un material elástico', 'Piedra', 'Vidrio'],
            explica: 'Elástico es lo que se estira y vuelve a su sitio.',
          },
        ],
      },
      {
        nombre: 'Natural o fabricado',
        tipo: 'clasifica',
        cajas: [
          ['n', 'De la naturaleza'],
          ['f', 'Fabricado'],
        ],
        mision: [
          'Separa los materiales naturales de los fabricados.',
          'Pregúntate si lo encontrarías en el campo tal cual.',
          'Lo que fabricamos también empieza en la naturaleza: el papel viene de la madera.',
        ],
        cosas: [
          ['Lana', 'n', 'es el pelo de la oveja.'],
          ['Plástico', 'f', 'se fabrica, casi siempre, a partir del petróleo.'],
          ['Piedra', 'n', 'sale del suelo.'],
          ['Papel', 'f', 'se fabrica con madera.'],
          ['Algodón', 'n', 'sale de una planta.'],
          ['Vidrio', 'f', 'se hace fundiendo arena.'],
          ['Ladrillo', 'f', 'es barro cocido en un horno.'],
          ['Corcho', 'n', 'es la corteza del alcornoque.'],
        ],
      },
    ],
  },
};
