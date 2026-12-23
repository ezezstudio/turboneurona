import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La Unión Europea',
  curso: '4.º',
  texto: 'Quién propone, quién aprueba y cómo ha crecido.',
  cursos: {
    4: [
      'La Unión Europea empezó en 1951 como un acuerdo sobre el carbón y el acero entre seis países. La idea era que una nueva guerra entre ellos fuera imposible. Hoy son 27.',
      'La Comisión propone las leyes. El Parlamento, elegido por la ciudadanía, y el Consejo, donde están los ministros de cada país, las aprueban. El Tribunal de Justicia comprueba que se cumplen.',
    ],
    mas4: [
      ['El euro', 'Es la moneda de más de veinte países de la Unión. En España circula desde 2002.'],
      ['Schengen', 'Se puede viajar por gran parte de Europa sin enseñar el pasaporte en cada frontera.'],
      ['El Brexit', 'El Reino Unido salió en 2020. Es el único país que se ha ido.'],
    ],
  },
  dibujo: lamina('#1d4ed8', d => {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 2 * Math.PI,
        x = 80 + 30 * Math.sin(a),
        y = 45 - 30 * Math.cos(a),
        p = [];
      for (let j = 0; j < 10; j++) {
        const r = j % 2 ? 2.3 : 5.5;
        p.push([x + r * Math.sin((j / 10) * 2 * Math.PI), y - r * Math.cos((j / 10) * 2 * Math.PI)]);
      }
      d.figura(p, '#fde047');
    }
  }),
  taller: {
    pestana: 'Instituciones',
    retos: [
      {
        nombre: '¿Quién lo hace?',
        tipo: 'clasifica',
        ayuda: [
          ['Comisión', 'propone'],
          ['Parlamento', 'representa a la ciudadanía'],
          ['Consejo', 'representa a los gobiernos'],
          ['Tribunal', 'juzga'],
        ],
        cajas: [
          ['c', 'Comisión'],
          ['p', 'Parlamento'],
          ['g', 'Consejo'],
          ['t', 'Tribunal'],
        ],
        mision: [
          'Reparte ocho tareas entre las instituciones.',
          'Pregúntate a quién representa cada una.',
          'Ninguna puede hacer una ley ella sola.',
        ],
        cosas: [
          ['Proponer una ley nueva', 'c', 'casi siempre empieza aquí.'],
          ['Se elige cada cinco años por votación', 'p', 'tiene 720 escaños desde 2024.'],
          ['Se reúnen los ministros de Agricultura de los 27', 'g', 'cambian según el tema.'],
          ['Multar a un país que no cumple', 't', 'suele pedirlo la Comisión.'],
          ['Aprobar las leyes en nombre de la ciudadanía', 'p', 'junto con el Consejo.'],
          ['Tiene un comisario por país', 'c', 'cada uno lleva un tema.'],
          ['Aprobar las leyes en nombre de los gobiernos', 'g', 'a menudo, por mayoría cualificada.'],
          ['Aclarar cómo se interpreta una norma europea', 't', 'se lo preguntan los jueces de cada país.'],
        ],
      },
      {
        nombre: 'Cómo ha crecido',
        tipo: 'ordena',
        mision: [
          'Ordena la historia de la Unión.',
          'Del carbón al euro.',
          'Cada paso se decidió entre todos: por eso va despacio.',
        ],
        cosas: [
          ['Comunidad del Carbón y del Acero', '1951, con seis países.'],
          ['Tratado de Roma', '1957: mercado común.'],
          ['Entran Dinamarca, Irlanda y Reino Unido', '1973.'],
          ['Entran España y Portugal', '1986.'],
          ['Tratado de Maastricht', '1992. Nace la Unión Europea.'],
          ['Monedas y billetes de euro', '2002.'],
          ['Entran diez países de golpe', '2004, la mayoría del este.'],
          ['Croacia es el país 28', '2013.'],
          ['Sale el Reino Unido', '2020.'],
        ],
      },
      {
        nombre: 'Una ley de principio a fin',
        tipo: 'ordena',
        mision: [
          'Sigue el camino de una ley europea.',
          'Primero alguien la propone.',
          'Hace falta el sí de las dos partes: ciudadanía y gobiernos.',
        ],
        cosas: [
          ['La Comisión estudia el problema y consulta', 'Se pregunta a expertos y ciudadanos.'],
          ['La Comisión publica la propuesta', 'En todas las lenguas oficiales.'],
          ['El Parlamento la debate y pide cambios', 'Son las enmiendas.'],
          ['El Consejo da su posición', 'Negocian los gobiernos.'],
          ['Parlamento y Consejo acuerdan el mismo texto', 'Si no, no hay ley.'],
          ['Se publica en el Diario Oficial', 'Entra en vigor.'],
          ['Cada país la aplica', 'Si es una directiva, la adapta con una ley propia.'],
        ],
      },
      {
        nombre: '¿Verdad o bulo?',
        tipo: 'responde',
        mision: [
          'Comprueba cuatro frases sobre la Unión.',
          'Busca la institución de la que hablan.',
          'Muchos bulos mezclan una parte de verdad.',
        ],
        preguntas: [
          {
            p: 'Las leyes europeas las deciden funcionarios a los que nadie ha votado.',
            ops: ['Falso', 'Verdadero'],
            explica:
              'La Comisión propone, pero aprueban el Parlamento, elegido, y los ministros de gobiernos elegidos.',
          },
          {
            p: 'Con el DNI español puedes ir a vivir y trabajar a otro país de la Unión.',
            ops: ['Verdadero', 'Falso'],
            explica: 'Es la libre circulación de personas.',
          },
          {
            p: 'Todos los países de la Unión usan el euro.',
            ops: ['Falso', 'Verdadero'],
            explica: 'Suecia o Dinamarca, por ejemplo, tienen su moneda.',
          },
          {
            p: 'Suiza es de la Unión Europea.',
            ops: ['Falso', 'Verdadero'],
            explica: 'Tampoco lo es Noruega. Tienen acuerdos con ella.',
          },
        ],
      },
    ],
  },
};
