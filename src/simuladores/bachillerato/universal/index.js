import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Literatura universal',
  curso: '1.º',
  texto: 'Relaciona grandes obras con su época y su tema.',
  cursos: {
    1: [
      'La literatura universal se estudia por grandes temas y épocas: la epopeya y la tragedia griegas, el amor en Petrarca y Shakespeare, la rebeldía romántica, la novela del siglo XIX y la ruptura del XX.',
      'Comparar es la clave: el mismo tema (la ambición, los celos, el viaje) cambia según quién y cuándo lo escribe.',
      'Las obras se leen traducidas. Cada época vuelve a traducir los clásicos porque también cambia la forma de leerlos.',
    ],
    mas1: [
      ['Mitos literarios', 'Don Juan, Fausto, Frankenstein, Ulises: personajes que saltan de un autor a otro.'],
      [
        'Autoras',
        'Safo, Mary Shelley, Jane Austen, las Brontë, Emily Dickinson, Virginia Woolf, Ajmátova, Toni Morrison. Algunas tuvieron que firmar con nombre de hombre.',
      ],
      [
        'Más allá de Europa',
        '«Gilgamesh», «Las mil y una noches», «Genji monogatari», de Murasaki Shikibu, escrita hacia el año 1000.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'La línea del tiempo',
        tipo: 'ordena',
        cosas: [
          ['«Odisea»', 'Siglo VIII a. C.'],
          ['«Divina comedia», de Dante', 'Principios del siglo XIV'],
          ['«Hamlet», de Shakespeare', 'Hacia 1600'],
          ['«Tartufo», de Molière', '1664'],
          ['«Frankenstein», de Mary Shelley', '1818'],
          ['«Madame Bovary», de Flaubert', '1857'],
          ['«Las flores del mal», segunda edición', '1861'],
          ['«La metamorfosis», de Kafka', '1915'],
          ['«La señora Dalloway», de Virginia Woolf', '1925'],
          ['«Beloved», de Toni Morrison', '1987'],
        ],
        mision: [
          'Ordena las diez obras.',
          'Romanticismo, realismo, simbolismo y, después, el siglo XX.',
          'De la epopeya cantada a la novela que se mete dentro de una cabeza.',
        ],
      },
      {
        nombre: '¿Quién es?',
        tipo: 'clasifica',
        pide: '¿Qué tema representa cada personaje?',
        cajas: [
          ['am', 'La ambición'],
          ['ce', 'Los celos'],
          ['li', 'El deseo de otra vida'],
          ['cu', 'La culpa'],
          ['re', 'La rebeldía contra la ley'],
        ],
        cosas: [
          ['Macbeth', 'am', 'Mata al rey para ocupar su lugar.'],
          ['Otelo', 'ce', 'Yago le hace creer que Desdémona lo engaña.'],
          ['Emma Bovary', 'li', 'Sueña con la vida de sus novelas.'],
          ['Raskólnikov, de «Crimen y castigo»', 'cu', 'Se cree por encima de la ley y no puede con lo que ha hecho.'],
          ['Antígona', 're', 'Entierra a su hermano aunque está prohibido.'],
          ['Nora, de «Casa de muñecas»', 'li', 'Al final se va y cierra la puerta. Fue un escándalo en 1879.'],
          ['Edipo', 'cu', 'Busca al culpable y descubre que es él.'],
          ['Fausto', 'am', 'Pacta con el diablo para saberlo y vivirlo todo.'],
        ],
        mision: [
          'Relaciona los ocho personajes.',
          'Pregúntate qué lo mueve o qué lo destruye.',
          'Por eso se siguen representando: los temas no caducan.',
        ],
      },
      {
        nombre: 'Movimientos',
        tipo: 'clasifica',
        cajas: [
          ['cl', 'Mundo clásico'],
          ['re', 'Renacimiento y siglo XVII'],
          ['ro', 'Romanticismo'],
          ['ra', 'Realismo'],
          ['si', 'Siglo XX'],
        ],
        cosas: [
          ['Un coro comenta la desgracia del héroe, marcada por el destino', 'cl', 'Tragedia griega.'],
          [
            'Un soneto a una amada idealizada, a la vez hielo y fuego',
            're',
            'Petrarca es anterior, pero su modelo triunfa en el Renacimiento.',
          ],
          [
            'Un joven sufre por amor hasta el final y media Europa viste como él',
            'ro',
            '«Werther», de Goethe, que lo anuncia en 1774.',
          ],
          ['Quinientas páginas sobre una familia, su dinero y su ciudad', 'ra', 'Balzac, Dickens, Tolstói.'],
          ['Un monólogo interior sin puntos', 'si', 'El final del «Ulises», de Joyce.'],
          [
            'Dos vagabundos esperan a alguien que no llega',
            'si',
            '«Esperando a Godot», de Beckett: teatro del absurdo.',
          ],
          ['Un héroe tarda diez años en volver a casa', 'cl', 'La «Odisea».'],
          ['Un cuervo repite «nunca más» en plena noche', 'ro', 'Edgar Allan Poe.'],
        ],
        mision: [
          'Clasifica las ocho descripciones.',
          'Fíjate en qué se cuenta y cómo.',
          'La forma también dice la época.',
        ],
      },
      {
        nombre: 'Compara',
        tipo: 'responde',
        preguntas: [
          {
            p: '¿Qué tienen en común Emma Bovary, Ana Karénina y Ana Ozores?',
            ops: [
              'Son mujeres casadas a las que ahoga su sociedad, contadas por hombres',
              'Son detectives',
              'Son reinas',
            ],
            explica: 'Francia, Rusia y España: el mismo conflicto en la novela realista.',
          },
          {
            p: '¿Qué novedad trae la criatura de «Frankenstein»?',
            ops: ['La crea la ciencia, no la magia, y el autor es responsable de ella', 'Es un fantasma', 'Es un dios'],
            explica: 'Muchos la consideran la primera novela de ciencia ficción.',
          },
          {
            p: 'Gregorio Samsa despierta convertido en un insecto. ¿Qué es lo más inquietante?',
            ops: ['Que todos lo tratan como un problema práctico', 'Que sabe volar', 'Que era un sueño'],
            explica: 'De ahí viene «kafkiano»: lo absurdo contado como si fuera normal.',
          },
          {
            p: '¿Qué hace Joyce con la «Odisea»?',
            ops: ['La lleva a un solo día de un hombre corriente en Dublín', 'La traduce', 'La continúa'],
            explica: 'Reescribir los clásicos es una forma de leerlos.',
          },
        ],
        mision: [
          'Contesta a las cuatro sin fallos pendientes.',
          'Busca lo que se repite y lo que cambia.',
          'Eso es la literatura comparada.',
        ],
      },
    ],
  },
  dibujo: lamina('#cffafe', d => {
    d.figura(
      [
        [24, 64],
        [136, 64],
        [120, 80],
        [40, 80],
      ],
      '#92400e',
    );
    d.segmento(80, 64, 80, 10, '#78350f', 3);
    d.figura(
      [
        [80, 12],
        [124, 56],
        [80, 56],
      ],
      '#fff',
    );
    d.figura(
      [
        [76, 18],
        [40, 56],
        [76, 56],
      ],
      '#fecaca',
    );
    d.caja(0, 80, 160, 10, '#0e7490');
  }),
};
