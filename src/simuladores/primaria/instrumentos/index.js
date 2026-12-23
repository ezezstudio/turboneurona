import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Familias de instrumentos',
  curso: '1.º a 4.º',
  texto: 'Reparte los instrumentos según cómo suenan.',
  cursos: {
    1: ['Los instrumentos suenan de formas distintas: unos se golpean, otros se soplan y otros tienen cuerdas.'],
    2: [
      'Hay tres familias: cuerda, viento y percusión. En la guitarra suenan las cuerdas; en la flauta, el aire; en el tambor, el golpe.',
    ],
    3: [
      'Las cuerdas se pueden pulsar con los dedos, como en la guitarra; frotar con un arco, como en el violín; o golpear con martillos, como en el piano.',
      'Los de viento son de madera o de metal.',
    ],
    4: [
      'Todo sonido es una vibración. Los instrumentos pequeños suelen sonar agudos, y los grandes, graves: compara un violín con un contrabajo.',
      'En una orquesta, las familias se sientan juntas. La cuerda va delante.',
    ],
    mas4: [
      [
        '¿Metal o madera?',
        'No depende de su material. El saxofón es de metal, pero se cuenta entre los de madera, porque suena con una lengüeta de caña.',
      ],
    ],
  },
  dibujo: lamina('#fff7ed', d => {
    d.circulo(44, 58, 18, '#b45309');
    d.circulo(44, 38, 13, '#b45309');
    d.circulo(44, 48, 5, '#1e293b');
    d.caja(41, 6, 6, 32, '#78350f');
    d.caja(88, 34, 50, 34, '#dc2626', { r: 3 });
    d.caja(86, 30, 54, 7, '#fff', { trazo: '#475569' });
    d.caja(86, 65, 54, 7, '#fff', { trazo: '#475569' });
    d.linea(
      [
        [96, 12],
        [112, 28],
      ],
      '#a16207',
      3,
    );
    d.linea(
      [
        [132, 12],
        [118, 28],
      ],
      '#a16207',
      3,
    );
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'Las tres familias',
        tipo: 'clasifica',
        cajas: [
          ['c', 'Cuerda'],
          ['v', 'Viento'],
          ['p', 'Percusión'],
        ],
        mision: [
          'Reparte los instrumentos en tres familias.',
          'Piensa qué haces para que suene: ¿tocas una cuerda, soplas o golpeas?',
          'La familia depende de qué es lo que vibra.',
        ],
        cosas: [
          ['Guitarra', 'c', 'sus cuerdas se tocan con los dedos.'],
          ['Flauta', 'v', 'soplas y vibra el aire.'],
          ['Tambor', 'p', 'golpeas la piel.'],
          ['Violín', 'c', 'se frota con un arco.'],
          ['Trompeta', 'v', 'los labios hacen vibrar el aire.'],
          ['Maracas', 'p', 'suenan al agitarlas.'],
          ['Arpa', 'c', 'tiene muchas cuerdas de distinta longitud.'],
          ['Triángulo', 'p', 'es un metal que se golpea.'],
        ],
      },
      {
        nombre: 'Cuerdas de tres maneras',
        tipo: 'clasifica',
        cajas: [
          ['pu', 'Pulsada', 'con los dedos'],
          ['fr', 'Frotada', 'con arco'],
          ['pe', 'Percutida', 'con martillos'],
        ],
        mision: [
          'Di cómo se toca cada instrumento de cuerda.',
          'Imagina las manos de quien lo toca.',
          'El piano es de cuerda, aunque se toque con teclas.',
        ],
        cosas: [
          ['Guitarra española', 'pu', 'se tocan las cuerdas con los dedos.'],
          ['Violonchelo', 'fr', 'se toca sentado, con arco.'],
          ['Piano', 'pe', 'cada tecla mueve un martillo.'],
          ['Laúd', 'pu', 'es pariente de la guitarra.'],
          ['Contrabajo', 'fr', 'es el más grave de su grupo.'],
          ['Bandurria', 'pu', 'se toca con púa.'],
        ],
      },
      {
        nombre: '¿Agudo o grave?',
        tipo: 'responde',
        mision: [
          'Compara instrumentos por su tamaño.',
          'Lo pequeño vibra deprisa y lo grande, despacio.',
          'Cuanto más largo o más grueso, más grave.',
        ],
        preguntas: [
          { p: '¿Cuál suena más agudo?', ops: ['El violín', 'El contrabajo'], explica: 'Es mucho más pequeño.' },
          { p: '¿Cuál suena más grave?', ops: ['La tuba', 'La trompeta'], explica: 'Su tubo es mucho más largo.' },
          {
            p: 'En una flauta, si tapas todos los agujeros, el sonido es…',
            ops: ['más grave', 'más agudo'],
            explica: 'El aire que vibra es más largo.',
          },
          {
            p: 'En una guitarra, si pisas una cuerda, el sonido es…',
            ops: ['más agudo', 'más grave'],
            explica: 'La parte que vibra es más corta.',
          },
        ],
      },
    ],
  },
};
