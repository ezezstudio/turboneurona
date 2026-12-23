import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Del óvulo al nacimiento',
  curso: '5.º y 6.º',
  texto: 'Ordena los nueve meses que pasan antes de nacer.',
  cursos: {
    5: [
      'Un bebé empieza cuando un espermatozoide del padre se une a un óvulo de la madre. Se llama fecundación.',
      'La célula nueva crece dentro del útero durante unos nueve meses. Eso es el embarazo.',
    ],
    6: [
      'El óvulo fecundado se llama cigoto. Se divide una y otra vez y llega al útero, donde se pega a la pared. Al principio es un embrión; desde la semana 9 se llama feto.',
      'Recibe el oxígeno y el alimento de su madre por la placenta y el cordón umbilical.',
    ],
    mas6: [
      [
        'Gemelos y mellizos',
        'Si un cigoto se parte en dos, nacen gemelos, casi idénticos. Si se fecundan dos óvulos a la vez, nacen mellizos, que se parecen como dos hermanos cualquiera.',
      ],
      [
        'En fecha',
        'El embarazo dura unas 38 semanas desde la fecundación. Los médicos cuentan 40, porque empiezan en la última regla.',
      ],
    ],
  },
  dibujo: lamina('#fce7f3', d => {
    d.circulo(56, 45, 24, '#fbcfe8', { trazo: '#be185d', g: 2 });
    d.circulo(56, 45, 8, '#db2777');
    d.traza('M88 45c6-5 12-5 12 0s-6 5-12 0z', '#0369a1');
    d.linea(
      [
        [100, 45],
        [108, 40],
        [116, 50],
        [124, 42],
        [134, 47],
      ],
      '#0369a1',
      2,
    );
  }),
  taller: {
    pestana: 'Datos',
    retos: [
      {
        nombre: 'El principio',
        tipo: 'ordena',
        pide: 'Toca lo que pasa, de lo primero a lo último.',
        mision: [
          'Ordena las primeras semanas.',
          'Todo empieza cuando el óvulo sale del ovario.',
          'En pocas semanas, una célula se convierte en un embrión con corazón.',
        ],
        cosas: [
          ['El óvulo sale del ovario', 'Ocurre más o menos una vez al mes.'],
          ['Se une a un espermatozoide', 'Es la fecundación. Ocurre en la trompa.'],
          ['La célula se divide', 'Dos, cuatro, ocho… mientras baja hacia el útero.'],
          ['Se pega a la pared del útero', 'Más o menos una semana después.'],
          ['Empieza a latir el corazón', 'Hacia la tercera o cuarta semana de vida.'],
        ],
      },
      {
        nombre: 'Los nueve meses',
        tipo: 'ordena',
        pide: 'Toca los cambios en orden.',
        mision: [
          'Ordena cómo crece el feto.',
          'Lo último que madura son los pulmones.',
          'Cada órgano tiene su momento.',
        ],
        cosas: [
          ['Mide como una uva', 'Hacia la semana 9 ya se llama feto.'],
          ['Se ve si es niño o niña en la ecografía', 'Alrededor de la semana 18 o 20.'],
          ['La madre nota sus patadas con fuerza', 'Desde el sexto mes son muy claras.'],
          ['Se coloca cabeza abajo', 'Suele ocurrir en el octavo mes.'],
          ['Los pulmones están listos', 'En las últimas semanas.'],
          ['Nace', 'El útero se contrae y el bebé sale. Es el parto.'],
        ],
      },
      {
        nombre: 'Quién hace qué',
        tipo: 'clasifica',
        ayuda: [
          ['Útero', 'donde crece'],
          ['Placenta', 'intercambio con la madre'],
          ['Cordón umbilical', 'une al feto con la placenta'],
        ],
        cajas: [
          ['m', 'Cuerpo de la madre'],
          ['p', 'Cuerpo del padre'],
          ['e', 'Durante el embarazo'],
        ],
        mision: [
          'Pon cada parte en su sitio.',
          'La placenta solo existe durante el embarazo.',
          'Hacen falta las dos células para empezar una vida.',
        ],
        cosas: [
          ['Ovarios', 'm', 'guardan los óvulos.'],
          ['Testículos', 'p', 'fabrican los espermatozoides.'],
          ['Útero', 'm', 'es el músculo hueco donde crece el bebé.'],
          ['Placenta', 'e', 'pasa oxígeno y alimento, y retira desechos.'],
          ['Cordón umbilical', 'e', 'de él queda el ombligo.'],
          ['Espermatozoide', 'p', 'es una célula muy pequeña que nada.'],
          ['Líquido amniótico', 'e', 'protege al feto de los golpes.'],
          ['Óvulo', 'm', 'es de las células más grandes del cuerpo.'],
        ],
      },
    ],
  },
};
