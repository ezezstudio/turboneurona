import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Grupos de animales',
  curso: '1.º a 3.º',
  texto: 'Separa los animales por lo que comen, cómo nacen y si tienen huesos.',
  cursos: {
    1: [
      'Hay animales con huesos, como el perro y la rana, y animales sin huesos, como la mariposa y el caracol.',
      'Unos comen plantas, otros comen carne y otros, de todo.',
    ],
    2: [
      'Los que tienen huesos se llaman vertebrados. Son los mamíferos, las aves, los reptiles, los anfibios y los peces.',
      'Los mamíferos nacen de su madre y maman. Los demás suelen nacer de huevos.',
    ],
    3: [
      'Los animales sin huesos se llaman invertebrados: insectos, arañas, caracoles, pulpos, gusanos… Son casi todos los animales que existen.',
      'Según lo que comen, son herbívoros, carnívoros u omnívoros.',
    ],
    mas3: [
      [
        'Hay excepciones',
        'El ornitorrinco es un mamífero que pone huevos. La ballena vive en el mar, pero respira aire y da de mamar.',
      ],
    ],
  },
  dibujo: lamina('#dcfce7', d => {
    d.ctx.save();
    d.circulo(46, 48, 20, '#b45309');
    d.figura(
      [
        [30, 36],
        [32, 18],
        [44, 29],
      ],
      '#b45309',
    );
    d.figura(
      [
        [62, 36],
        [60, 18],
        [48, 29],
      ],
      '#b45309',
    );
    d.circulo(39, 45, 2.5, '#fff');
    d.circulo(53, 45, 2.5, '#fff');
    d.circulo(46, 54, 3, '#1e293b');
    d.traza('M92 48C92 34 126 34 130 48C126 62 92 62 92 48Z', '#0369a1');
    d.figura(
      [
        [128, 48],
        [144, 36],
        [144, 60],
      ],
      '#0369a1',
    );
    d.circulo(102, 45, 2.5, '#fff');
    d.ctx.restore();
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: '¿Tiene huesos?',
        tipo: 'clasifica',
        cajas: [
          ['si', 'Con huesos', 'vertebrados'],
          ['no', 'Sin huesos', 'invertebrados'],
        ],
        mision: [
          'Separa los animales con huesos de los que no tienen.',
          'Piensa si tiene una columna en la espalda.',
          'Los que tienen columna se llaman vertebrados.',
        ],
        cosas: [
          ['Gato', 'si', 'tiene columna y costillas.'],
          ['Mariposa', 'no', 'es un insecto.'],
          ['Sardina', 'si', 'sus espinas son su esqueleto.'],
          ['Caracol', 'no', 'la concha no es un hueso.'],
          ['Gorrión', 'si', 'sus huesos son huecos y pesan poco.'],
          ['Araña', 'no', 'su cuerpo está cubierto por una piel dura.'],
          ['Rana', 'si', 'es un anfibio.'],
          ['Pulpo', 'no', 'su cuerpo es blando.'],
        ],
      },
      {
        nombre: '¿Qué come?',
        tipo: 'clasifica',
        cajas: [
          ['h', 'Plantas', 'herbívoro'],
          ['c', 'Animales', 'carnívoro'],
          ['o', 'De todo', 'omnívoro'],
        ],
        mision: [
          'Reparte los animales por lo que comen.',
          'Los dientes y el pico dan pistas.',
          'Cada boca está hecha para su comida.',
        ],
        cosas: [
          ['Vaca', 'h', 'come hierba.'],
          ['Lobo', 'c', 'caza otros animales.'],
          ['Conejo', 'h', 'come hierba y hojas.'],
          ['Cerdo', 'o', 'come raíces, frutos y también animales pequeños.'],
          ['Águila', 'c', 'caza con sus garras.'],
          ['Oso pardo', 'o', 'come frutos, miel y peces.'],
          ['Oveja', 'h', 'pasta en el campo.'],
          ['Tiburón blanco', 'c', 'caza peces y focas.'],
        ],
      },
      {
        nombre: 'Los cinco grupos',
        tipo: 'clasifica',
        ayuda: [
          ['Mamíferos', 'pelo y leche'],
          ['Aves', 'plumas y pico'],
          ['Reptiles', 'escamas; reptan'],
          ['Anfibios', 'piel húmeda'],
          ['Peces', 'aletas y branquias'],
        ],
        cajas: [
          ['m', 'Mamíferos'],
          ['a', 'Aves'],
          ['r', 'Reptiles'],
          ['f', 'Anfibios'],
          ['p', 'Peces'],
        ],
        mision: [
          'Pon cada vertebrado en su grupo.',
          'Fíjate en lo que cubre su piel, no en dónde vive.',
          'Ni volar ni nadar deciden el grupo.',
        ],
        cosas: [
          ['Delfín', 'm', 'respira aire y toma leche de su madre.'],
          ['Pingüino', 'a', 'no vuela, pero tiene plumas.'],
          ['Serpiente', 'r', 'tiene escamas y no tiene patas.'],
          ['Rana', 'f', 'de pequeña vive en el agua como renacuajo.'],
          ['Trucha', 'p', 'respira por branquias.'],
          ['Murciélago', 'm', 'vuela, pero tiene pelo y da de mamar.'],
          ['Tortuga', 'r', 'tiene escamas y caparazón.'],
          ['Salamandra', 'f', 'necesita la piel húmeda.'],
          ['Avestruz', 'a', 'es el ave más grande.'],
          ['Caballito de mar', 'p', 'aunque no lo parezca, es un pez.'],
        ],
      },
    ],
  },
};
