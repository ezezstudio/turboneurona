import { lamina } from '../../../motor/dibujo.js';

const M = [
    ['seg', 'Seguridad', 50],
    ['cal', 'Calma', 60],
  ],
  fin = m => (m.seg >= 80 ? 'Has llegado bien y sin sustos.' : 'Has llegado, pero con algún susto.'),
  meta = m => m.seg >= 80;

export default {
  titulo: 'Por la calle con cuidado',
  curso: '1.º a 3.º',
  texto: 'Ve al colegio a pie, en bici y en coche sin correr peligro.',
  cursos: {
    1: [
      'Para cruzar, busca un paso de cebra. Para, mira a los dos lados y escucha. Cruza cuando los coches se hayan parado.',
      'Verde para peatones: puedes pasar. Rojo: espera.',
    ],
    2: [
      'En la acera, ve por el lado de las casas. En el coche, siéntate en tu silla y abróchate el cinturón.',
      'Las señales redondas con borde rojo prohíben. Las triangulares avisan de un peligro.',
    ],
    3: [
      'En bici hay que llevar casco y hacerse ver. De noche, luces y ropa clara o reflectante.',
      'Un conductor puede no verte si sales entre dos coches estacionados.',
    ],
    mas3: [
      [
        'Hasta cuándo la silla',
        'En España, los menores que miden 1,35 metros o menos tienen que usar una silla adecuada en el coche.',
      ],
    ],
  },
  dibujo: lamina('#e2e8f0', d => {
    d.caja(0, 54, 160, 36, '#475569');
    for (let i = 0; i < 6; i++) d.caja(46 + i * 14, 56, 8, 32, '#fff');
    d.caja(20, 10, 16, 38, '#1e293b', { r: 3 });
    d.circulo(28, 20, 5.5, '#7f1d1d');
    d.circulo(28, 37, 5.5, '#22c55e');
    d.linea(
      [
        [28, 48],
        [28, 60],
      ],
      '#1e293b',
      3,
    );
  }),
  taller: {
    pestana: 'Consejos',
    retos: [
      {
        nombre: 'A pie',
        tipo: 'decide',
        texto: ['Para, mira, escucha y cruza.'],
        medidores: M,
        meta,
        fin,
        mision: [
          'Llega a pie al colegio sin ningún susto.',
          'Lo más rápido no siempre es lo más seguro.',
          'Cruzar bien solo cuesta unos segundos.',
        ],
        pasos: [
          {
            texto: 'Sales de casa. La acera es estrecha y pasan coches.',
            ops: [
              ['Voy por el lado de las casas', { seg: 15 }, 'Así dejas espacio entre los coches y tú.'],
              ['Voy por el bordillo', { seg: -20 }, 'Si tropiezas, caes a la calzada.'],
            ],
          },
          {
            texto: 'El semáforo de peatones está en rojo, pero no viene nadie.',
            ops: [
              ['Espero al verde', { seg: 15, cal: 5 }, 'Podía venir alguien a quien no veías.'],
              ['Cruzo corriendo', { seg: -25, cal: -10 }, 'Aparece una moto y frena de golpe.'],
            ],
          },
          {
            texto: 'Tus amigos te llaman desde el otro lado. El paso de cebra está más lejos.',
            ops: [
              ['Voy hasta el paso de cebra', { seg: 15 }, 'Los coches esperan verte cruzar por ahí.'],
              [
                'Cruzo entre dos coches estacionados',
                { seg: -30 },
                'Ningún conductor puede verte hasta que ya estás en medio.',
              ],
            ],
          },
          {
            texto: 'Estás en el paso de cebra y se acerca un coche.',
            ops: [
              ['Espero a que se pare del todo', { seg: 10, cal: 5 }, 'Y si puedes, mira al conductor.'],
              ['Paso, que tengo preferencia', { seg: -15 }, 'La tienes, pero quizá no te ha visto.'],
            ],
          },
        ],
      },
      {
        nombre: 'En bici',
        tipo: 'decide',
        texto: ['Casco, luces y siempre a la vista.'],
        medidores: M,
        meta,
        fin,
        mision: [
          'Da una vuelta en bici sin peligro.',
          'Piensa si los demás te ven.',
          'En bici también eres un conductor.',
        ],
        pasos: [
          {
            texto: 'Vas a salir un rato y hace calor.',
            ops: [
              ['Me pongo el casco bien atado', { seg: 20 }, 'El casco protege la cabeza si te caes.'],
              ['Lo cuelgo del manillar', { seg: -25 }, 'Ahí no protege nada.'],
            ],
          },
          {
            texto: 'Empieza a oscurecer.',
            ops: [
              ['Enciendo las luces', { seg: 15 }, 'Blanca delante y roja detrás: ves y te ven.'],
              ['Sigo igual, que yo veo bien', { seg: -20 }, 'Tú ves, pero a ti no te ven.'],
            ],
          },
          {
            texto: 'Te escribe una amiga y suena el teléfono.',
            ops: [
              ['Paro en un sitio seguro y lo miro', { seg: 10, cal: 5 }, 'Puede esperar un minuto.'],
              ['Lo leo pedaleando', { seg: -25 }, 'Un segundo sin mirar basta para chocar.'],
            ],
          },
          {
            texto: 'Hay mucha gente en la acera.',
            ops: [
              ['Me bajo y voy a pie con la bici', { seg: 10, cal: 5 }, 'En la acera mandan los peatones.'],
              ['Voy esquivando gente', { seg: -10, cal: -15 }, 'Alguien se asusta y casi lo atropellas.'],
            ],
          },
        ],
      },
      {
        nombre: 'Las señales',
        tipo: 'clasifica',
        cajas: [
          ['o', 'Prohíbe'],
          ['p', 'Avisa de peligro'],
          ['i', 'Informa'],
        ],
        ayuda: [
          ['Redonda con borde rojo', 'prohíbe'],
          ['Triangular con borde rojo', 'peligro'],
          ['Cuadrada azul', 'informa'],
        ],
        mision: [
          'Reparte las señales según lo que dicen.',
          'Fíjate en la forma de cada una.',
          'La forma ya dice mucho, aunque no veas el dibujo.',
        ],
        cosas: [
          ['Redonda, con borde rojo y una bici', 'o', 'por ahí no pueden pasar bicis.'],
          ['Triángulo con niños', 'p', 'cerca hay un colegio.'],
          ['Cuadrada azul con un paso de cebra', 'i', 'dice dónde se cruza.'],
          ['Redonda roja con una raya blanca', 'o', 'nadie puede entrar por ahí.'],
          ['Triángulo con una curva', 'p', 'hay que ir despacio.'],
          ['Cuadrada azul con una P', 'i', 'ahí se puede estacionar.'],
        ],
      },
    ],
  },
};
