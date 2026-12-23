import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Los cinco reinos',
  curso: '1.º',
  texto: 'Clasifica seres vivos con los criterios que usan los biólogos.',
  cursos: {
    1: [
      'Los seres vivos se agrupan en cinco reinos: animales, plantas, hongos, protoctistas y moneras.',
      'Para clasificarlos se mira si su célula tiene núcleo, si son de una o de muchas células y si fabrican su alimento (autótrofos) o lo toman de otros (heterótrofos).',
    ],
    mas1: [
      [
        'Una clasificación que cambia',
        'Los cinco reinos son un modelo para empezar. Hoy, los biólogos separan las bacterias de las arqueas y reparten a los protoctistas en varios grupos.',
      ],
      ['Los virus', 'Un virus no tiene células. Por eso no está en ningún reino.'],
    ],
  },
  dibujo: lamina('#f0fdf4', d => {
    d.traza('M30 62h10V46a18 13 0 1 0-22 0h2v16z', '#fef3c7');
    d.traza('M10 46a19 17 0 0 1 38 0z', '#dc2626');
    d.linea(
      [
        [80, 66],
        [80, 34],
      ],
      '#15803d',
      4,
    );
    d.traza('M80 48c-16-2-18-14-18-18c14 0 18 8 18 18zM80 42c16-2 18-14 18-18c-14 0-18 8-18 18z', '#22c55e');
    d.caja(112, 38, 34, 16, '#a78bfa', { r: 8 });
    for (const x of [116, 124, 132])
      d.linea(
        [
          [x, 54],
          [x - 3, 64],
        ],
        '#7c3aed',
        1.5,
      );
  }),
  taller: {
    pestana: 'Criterios',
    retos: [
      {
        nombre: 'Los cinco reinos',
        tipo: 'clasifica',
        ayuda: [
          ['Moneras', 'sin núcleo'],
          ['Protoctistas', 'con núcleo, sencillos'],
          ['Hongos', 'no se mueven ni usan la luz'],
          ['Plantas', 'fabrican su alimento'],
          ['Animales', 'comen y se mueven'],
        ],
        cajas: [
          ['m', 'Moneras'],
          ['p', 'Protoctistas'],
          ['h', 'Hongos'],
          ['v', 'Plantas'],
          ['a', 'Animales'],
        ],
        mision: [
          'Pon cada ser vivo en su reino.',
          'Mira primero si tiene núcleo y después cómo se alimenta.',
          'No basta el aspecto: cuenta cómo son sus células.',
        ],
        cosas: [
          ['Bacteria del yogur', 'm', 'su célula no tiene núcleo.'],
          ['Paramecio', 'p', 'es una sola célula con núcleo.'],
          ['Champiñón', 'h', 'no hace la fotosíntesis.'],
          ['Helecho', 'v', 'no tiene flores, pero es una planta.'],
          ['Coral', 'a', 'es una colonia de animales pequeños.'],
          ['Levadura del pan', 'h', 'es un hongo de una sola célula.'],
          ['Alga verde de la playa', 'p', 'no tiene tejidos como las plantas.'],
          ['Esponja de mar', 'a', 'es un animal muy sencillo.'],
          ['Musgo', 'v', 'absorbe agua por toda su superficie.'],
          ['Cianobacteria', 'm', 'hace la fotosíntesis, pero no tiene núcleo.'],
        ],
      },
      {
        nombre: 'Autótrofo o heterótrofo',
        tipo: 'clasifica',
        cajas: [
          ['a', 'Autótrofo', 'fabrica su alimento'],
          ['h', 'Heterótrofo', 'lo toma de otros'],
        ],
        mision: [
          'Separa los seres vivos por su nutrición.',
          '¿Le basta con luz, agua y aire?',
          'Sin autótrofos no habría comida para nadie.',
        ],
        cosas: [
          ['Pino', 'a', 'hace la fotosíntesis.'],
          ['Moho del pan', 'h', 'digiere el pan por fuera y lo absorbe.'],
          ['Lombriz', 'h', 'come restos del suelo.'],
          ['Alga', 'a', 'tiene clorofila.'],
          ['Cianobacteria', 'a', 'fue de las primeras en producir oxígeno.'],
          ['Ameba', 'h', 'rodea a su presa y la engulle.'],
        ],
      },
      {
        nombre: 'Invertebrados',
        tipo: 'clasifica',
        ayuda: [
          ['Artrópodos', 'patas articuladas'],
          ['Moluscos', 'cuerpo blando, a menudo con concha'],
          ['Anélidos', 'cuerpo en anillos'],
          ['Equinodermos', 'simetría de cinco radios'],
        ],
        cajas: [
          ['a', 'Artrópodos'],
          ['m', 'Moluscos'],
          ['n', 'Anélidos'],
          ['e', 'Equinodermos'],
        ],
        mision: [
          'Clasifica estos invertebrados.',
          'Cuenta patas, anillos o radios.',
          'El 95 % de las especies de animales, más o menos, son invertebrados.',
        ],
        cosas: [
          ['Cangrejo', 'a', 'es un crustáceo.'],
          ['Pulpo', 'm', 'perdió la concha a lo largo de su evolución.'],
          ['Lombriz de tierra', 'n', 'se ven bien sus anillos.'],
          ['Estrella de mar', 'e', 'tiene cinco brazos.'],
          ['Araña', 'a', 'tiene ocho patas articuladas.'],
          ['Mejillón', 'm', 'tiene dos valvas.'],
          ['Erizo de mar', 'e', 'también tiene simetría de cinco.'],
          ['Sanguijuela', 'n', 'es pariente de la lombriz.'],
        ],
      },
      {
        nombre: 'Usa la clave',
        tipo: 'responde',
        mision: [
          'Usa una clave de dos salidas para identificar cuatro seres vivos.',
          'Contesta solo a lo que se pregunta y ve descartando.',
          'Una clave dicotómica divide siempre en dos.',
        ],
        preguntas: [
          {
            cita: '1. Sin núcleo: monera. Con núcleo: pasa a 2. 2. Autótrofo con tejidos: planta. Si no: pasa a 3. 3. Con pared de quitina: hongo. Sin ella: animal o protoctista.',
            p: 'Tiene núcleo, no hace la fotosíntesis y su pared es de quitina.',
            ops: ['Hongo', 'Planta', 'Monera'],
            explica: 'Has seguido 1, 2 y 3.',
          },
          {
            p: 'Una sola célula, sin núcleo.',
            ops: ['Monera', 'Protoctista', 'Hongo'],
            explica: 'Se decide en el primer paso.',
          },
          {
            p: 'Con núcleo, autótrofo y con raíz, tallo y hojas.',
            ops: ['Planta', 'Protoctista', 'Monera'],
            explica: 'Tiene tejidos y órganos.',
          },
          {
            p: 'Con núcleo, heterótrofo, sin pared y con muchas células que forman órganos.',
            ops: ['Animal', 'Hongo', 'Planta'],
            explica: 'Los protoctistas no llegan a formar órganos.',
          },
        ],
      },
    ],
  },
};
