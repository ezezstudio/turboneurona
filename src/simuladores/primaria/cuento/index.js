import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: '¿Qué pasó primero?',
  curso: '1.º a 3.º',
  texto: 'Pon en orden lo que ocurre en cada historia.',
  cursos: {
    1: [
      'Las historias tienen un principio, un medio y un final.',
      'Busca pistas: antes de comer un huevo frito, hay que romperlo.',
    ],
    2: [
      'Hay palabras que ayudan a ordenar: primero, después, luego, al final.',
      'Cuando cuentes algo que te ha pasado, empieza por el principio.',
    ],
    3: [
      'Un cuento tiene un planteamiento, un nudo y un desenlace: se presenta a los personajes, aparece un problema y se resuelve.',
      'Las instrucciones, como una receta, también siguen un orden. Si lo cambias, no salen.',
    ],
    mas3: [
      ['Causa y efecto', 'A veces una cosa pasa porque ha pasado otra. Pregúntate «¿por qué?» y tendrás el orden.'],
    ],
  },
  dibujo: lamina('#fef9c3', d => {
    [
      ['1', '#0369a1'],
      ['2', '#d97706'],
      ['3', '#15803d'],
    ].forEach(([t, c], i) => {
      d.caja(14 + i * 47, 24, 38, 42, '#fff', { trazo: c, g: 3, r: 3 });
      d.texto(t, 33 + i * 47, 46, 22, c);
    });
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'Una mañana',
        tipo: 'ordena',
        mision: [
          'Ordena lo que hace Leo antes de ir a clase.',
          '¿Puedes calzarte antes de levantarte?',
          'Cada paso prepara el siguiente.',
        ],
        cosas: [
          ['Suena el despertador', 'Primero.'],
          ['Se levanta de la cama', 'Después.'],
          ['Se viste', 'Luego.'],
          ['Se pone los zapatos', 'Los calcetines, antes.'],
          ['Sale de casa', 'Al final.'],
        ],
      },
      {
        nombre: 'Una semilla',
        tipo: 'ordena',
        mision: [
          'Ordena la vida de una planta.',
          'Todo empieza con la semilla en la tierra.',
          'Al final hay semillas nuevas, y se puede empezar otra vez.',
        ],
        cosas: [
          ['Planto una semilla', 'En tierra húmeda.'],
          ['Sale la raíz', 'Hacia abajo, antes que el tallo.'],
          ['Asoma el tallo', 'Busca la luz.'],
          ['Crecen las hojas', 'Ya fabrica su alimento.'],
          ['Sale la flor', 'Llegan los insectos.'],
          ['Aparecen las vainas', 'Dentro hay semillas nuevas.'],
        ],
      },
      {
        nombre: 'Un cuento',
        tipo: 'ordena',
        texto: 'Principio: los personajes. Medio: el problema. Final: la solución.',
        mision: [
          'Ordena el cuento de los tres cerditos.',
          'El lobo sopla primero la casa más floja.',
          'El problema crece hasta que la casa de ladrillo lo resuelve.',
        ],
        cosas: [
          ['Tres cerditos salen a vivir solos', 'Principio.'],
          ['Cada uno hace una casa', 'De paja, de madera y de ladrillo.'],
          ['El lobo derriba la casa de paja', 'Empieza el problema.'],
          ['El lobo derriba la de madera', 'El problema crece.'],
          ['El lobo no puede con la de ladrillo', 'Por más que sopla.'],
          ['Los tres viven juntos y a salvo', 'Final.'],
        ],
      },
      {
        nombre: 'Causa y efecto',
        tipo: 'responde',
        mision: [
          'Di qué pasó antes en cada caso.',
          'Pregúntate: ¿por qué ha pasado esto?',
          'La causa va antes que el efecto, aunque te lo cuenten al revés.',
        ],
        preguntas: [
          {
            cita: 'El suelo está mojado. Ha llovido.',
            p: '¿Qué pasó primero?',
            ops: ['Llovió', 'Se mojó el suelo'],
            explica: 'La lluvia mojó el suelo.',
          },
          {
            cita: 'Marta llora porque se le ha escapado el globo.',
            p: '¿Qué pasó primero?',
            ops: ['Se escapó el globo', 'Marta lloró'],
            explica: 'El globo es la causa.',
          },
          {
            cita: 'Antes de cenar, nos lavamos las manos.',
            p: '¿Qué hacemos primero?',
            ops: ['Lavarnos las manos', 'Cenar'],
            explica: '«Antes de cenar» habla de lo que va primero, aunque «cenar» se lea antes.',
          },
        ],
      },
    ],
  },
};
