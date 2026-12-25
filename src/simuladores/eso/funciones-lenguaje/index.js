import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Para qué hablamos',
  curso: '1.º a 3.º',
  texto: 'Descubre la función del lenguaje de cada mensaje.',
  cursos: {
    1: [
      'Usamos el lenguaje para cosas distintas: informar, expresar lo que sentimos, pedir algo a alguien…',
      'En toda comunicación hay un emisor, un receptor, un mensaje, un código, un canal y un contexto.',
    ],
    2: [
      'Cada función se centra en un elemento. Representativa: el contexto. Expresiva: el emisor. Apelativa: el receptor. Fática: el canal. Metalingüística: el código. Poética: el mensaje.',
      'Un mismo texto puede tener varias, pero suele mandar una.',
    ],
    3: [
      'La intención manda más que la forma. Según la situación, una misma frase informa, pide, promete o amenaza: son los actos de habla.',
      'La ironía dice lo contrario de lo que se piensa, y el contexto lo aclara.',
    ],
    mas2: [
      [
        'Una pregunta que es una orden',
        '«¿Puedes cerrar la ventana?» no pregunta si eres capaz. Hay que entender la intención, no solo las palabras.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.circulo(26, 52, 12, '#fdba74');
    d.caja(12, 66, 28, 24, '#0369a1', { r: 8 });
    d.circulo(134, 52, 12, '#d6a06a');
    d.caja(120, 66, 28, 24, '#15803d', { r: 8 });
    d.caja(46, 14, 68, 32, '#fff', { r: 8, trazo: '#94a3b8' });
    d.figura(
      [
        [52, 45],
        [66, 45],
        [44, 56],
      ],
      '#fff',
    );
    d.texto('¡Ven!', 80, 31, 19, '#dc2626');
  }),
  taller: {
    pestana: 'Los mensajes',
    retos: [
      {
        nombre: '¿Para qué se dice?',
        tipo: 'clasifica',
        cajas: [
          ['i', 'Informar'],
          ['e', 'Expresar'],
          ['a', 'Hacer que otro actúe'],
        ],
        mision: [
          'Reparte ocho mensajes entre las tres funciones más usadas.',
          '¿Habla del mundo, de quien lo dice o a quien lo oye?',
          'Informar, expresar y pedir: con eso se hace casi todo.',
        ],
        cosas: [
          ['El tren sale a las 8:15', 'i', 'es un dato.'],
          ['¡Qué alegría verte!', 'e', 'muestra un sentimiento.'],
          ['Cierra la puerta', 'a', 'pide una acción.'],
          ['Prueba el nuevo yogur', 'a', 'la publicidad quiere que compres.'],
          ['Madrid tiene más de tres millones de habitantes', 'i', 'se puede comprobar.'],
          ['Uf, estoy agotada', 'e', 'cuenta cómo se siente.'],
          ['¿Me prestas un lápiz?', 'a', 'parece una pregunta, pero es una petición.'],
          ['El agua hierve a 100 °C a nivel del mar', 'i', 'es un dato científico.'],
        ],
      },
      {
        nombre: 'Las otras tres',
        tipo: 'clasifica',
        cajas: [
          ['f', 'Fática', 'comprobar el canal'],
          ['m', 'Metalingüística', 'hablar de la lengua'],
          ['p', 'Poética', 'cuidar la forma'],
        ],
        mision: [
          'Reconoce las tres funciones menos conocidas.',
          'Canal, código o forma del mensaje.',
          'La función poética no está solo en los poemas: también en los anuncios.',
        ],
        cosas: [
          ['¿Hola? ¿Se me oye?', 'f', 'comprueba que funciona el canal.'],
          ['«Ojalá» viene del árabe', 'm', 'habla de una palabra.'],
          ['En abril, aguas mil', 'p', 'juega con la rima.'],
          ['Ajá, ajá… sí', 'f', 'dice que sigues ahí.'],
          ['«Vaca» se escribe con uve', 'm', 'habla de cómo se escribe.'],
          ['Tres tristes tigres', 'p', 'juega con los sonidos.'],
          ['¿Qué significa «efímero»?', 'm', 'pregunta por el código.'],
          ['Buenos días, vecina', 'f', 'abre el contacto.'],
        ],
      },
      {
        nombre: 'La intención',
        tipo: 'responde',
        mision: [
          'Averigua qué se quiere decir de verdad.',
          'Imagina quién habla, a quién y dónde.',
          'Entender es algo más que saber las palabras.',
        ],
        preguntas: [
          {
            cita: 'En casa, con la ventana abierta en enero: «Qué frío hace aquí, ¿no?»',
            p: '¿Qué quiere?',
            ops: ['Que alguien cierre la ventana', 'Hablar del clima', 'Saber la temperatura'],
            explica: 'Por la forma informa; por la intención, pide.',
          },
          {
            cita: 'Una amiga ve tu habitación hecha un desastre: «Qué ordenadita la tienes».',
            p: '¿Qué es?',
            ops: ['Una ironía', 'Un elogio', 'Una pregunta'],
            explica: 'Dice lo contrario de lo que piensa.',
          },
          {
            cita: 'Un cartel: «Piénsalo dos veces antes de tirarme al suelo.»',
            p: '¿Qué función manda?',
            ops: ['Apelativa', 'Representativa', 'Fática'],
            explica: 'Quiere cambiar lo que haces, y usa la forma poética para lograrlo: habla el papel.',
          },
        ],
      },
    ],
  },
};
