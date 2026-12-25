import { lamina } from '../../../motor/dibujo.js';

const M = [
    ['vot', 'Votos', 45],
    ['cal', 'Calidad de la ley', 50],
  ],
  OK = m => m.vot >= 60 && m.cal >= 55;

export default {
  titulo: 'Cómo se hace una ley',
  curso: '4.º',
  texto: 'Lleva una ley española desde la idea hasta que se publica.',
  cursos: {
    4: [
      'En España, una ley la puede proponer el Gobierno (proyecto de ley) o un grupo parlamentario (proposición de ley). También la ciudadanía, con 500.000 firmas. Se debate en el Congreso, pasa al Senado y vuelve si hay cambios.',
      'Al final, el rey la sanciona y se publica en el Boletín Oficial del Estado, el BOE. Las leyes orgánicas, como las de derechos fundamentales, necesitan mayoría absoluta: 176 votos de 350.',
    ],
    mas4: [
      [
        'Si es contraria a la Constitución',
        'El Tribunal Constitucional puede anularla. Se lo pueden pedir, por ejemplo, 50 diputados.',
      ],
      ['El Senado', 'Puede proponer cambios o vetar la ley, pero la última palabra la tiene el Congreso.'],
    ],
  },
  dibujo: lamina('#e0e7ff', d => {
    d.caja(40, 10, 56, 72, '#fff', { trazo: '#475569', r: 2 });
    d.texto('BOE', 68, 24, 15, '#0369a1');
    for (let i = 0; i < 6; i++)
      d.linea(
        [
          [48, 38 + i * 7],
          [i % 3 === 2 ? 74 : 88, 38 + i * 7],
        ],
        '#94a3b8',
        2.5,
      );
    d.circulo(114, 62, 14, '#dc2626');
    d.texto('✓', 114, 63, 17, '#fff');
  }),
  taller: {
    pestana: 'El camino',
    retos: [
      {
        nombre: 'Del papel al BOE',
        tipo: 'ordena',
        mision: [
          'Ordena los pasos de un proyecto de ley.',
          'Empieza en el Consejo de Ministros.',
          'Suele tardar meses: da tiempo a que se oigan todas las voces.',
        ],
        cosas: [
          ['El Consejo de Ministros aprueba el proyecto', 'Lo prepara un ministerio.'],
          ['Se presenta en el Congreso', 'Se publica para que todos lo lean.'],
          ['Los grupos presentan enmiendas', 'Son propuestas de cambio.'],
          ['Una comisión lo estudia', 'Escucha a expertos y redacta un texto.'],
          ['Vota el pleno del Congreso', 'Los 350 diputados.'],
          ['Pasa al Senado', 'Puede cambiarlo o vetarlo.'],
          ['Vuelve al Congreso, si hay cambios', 'Tiene la última palabra.'],
          ['El rey la sanciona', 'Es un acto obligado.'],
          ['Se publica en el BOE', 'Y entra en vigor.'],
        ],
      },
      {
        nombre: 'Tu ley',
        tipo: 'decide',
        medidores: M,
        meta: OK,
        fin: m =>
          OK(m)
            ? 'La ley se aprueba y llega al BOE.'
            : m.vot < 60
              ? 'Faltan votos: la ley cae en el pleno.'
              : 'Se aprueba, pero tan cambiada que casi no sirve.',
        mision: [
          'Saca adelante una ley para que los comedores escolares tiren menos comida.',
          'Para ganar votos hay que ceder, pero no en todo.',
          'En democracia, negociar no es rendirse.',
        ],
        pasos: [
          {
            texto: 'No tienes mayoría. ¿Por dónde empiezas?',
            ops: [
              [
                'Me reúno con cocinas, familias y colegios',
                { cal: 15, vot: 5 },
                'Te cuentan problemas que no conocías.',
              ],
              ['Presento el texto tal cual', { cal: -5 }, 'En comisión te preguntan cosas que no sabes contestar.'],
            ],
          },
          {
            texto: 'Un grupo te da 40 votos si la ley deja fuera a las empresas grandes.',
            ops: [
              [
                'Les propongo un plazo más largo para adaptarse',
                { vot: 15, cal: -5 },
                'No es todo lo que pedían, pero aceptan.',
              ],
              ['Acepto', { vot: 20, cal: -25 }, 'Son las que más comida tiran.'],
              ['Me niego a hablar', { vot: -15 }, 'Se van a votar con los demás.'],
            ],
          },
          {
            texto: 'Otro grupo presenta 30 enmiendas.',
            ops: [
              ['Acepto las que mejoran el texto', { vot: 10, cal: 10 }, 'Ahora la ley también es un poco suya.'],
              ['Las rechazo todas', { vot: -15 }, 'Pierdes a un aliado.'],
            ],
          },
          {
            texto: 'El Senado añade que las multas sean la mitad.',
            ops: [
              ['El Congreso lo rechaza y vota el texto original', { cal: 5, vot: -5 }, 'Tiene la última palabra.'],
              ['Lo acepto para acabar antes', { cal: -10, vot: 5 }, 'Se aprueba esa misma semana.'],
            ],
          },
        ],
      },
      {
        nombre: '¿Qué mayoría hace falta?',
        tipo: 'responde',
        ayuda: [
          ['Diputados', '350'],
          ['Mayoría simple', 'más síes que noes'],
          ['Absoluta', '176'],
          ['Tres quintos', '210'],
        ],
        mision: [
          'Calcula si se aprueba en cuatro votaciones.',
          'Mira primero qué tipo de ley es.',
          'Cuanto más importante es la ley, más acuerdo se pide.',
        ],
        preguntas: [
          {
            cita: 'Ley ordinaria: 150 síes, 140 noes, 60 abstenciones.',
            p: '¿Sale adelante?',
            ops: ['Sí', 'No'],
            explica: 'Hay más síes que noes: basta la mayoría simple.',
          },
          {
            cita: 'Ley orgánica: 170 síes, 120 noes, 60 abstenciones.',
            p: '¿Sale adelante?',
            ops: ['No', 'Sí'],
            explica: 'Necesita 176 síes.',
          },
          {
            cita: 'Reforma normal de la Constitución: 205 síes, 145 noes.',
            p: '¿Sale adelante en el Congreso?',
            ops: ['No', 'Sí'],
            explica: 'Necesita tres quintos: 210.',
          },
          {
            cita: 'Investidura, segunda votación: 171 síes, 165 noes, 14 abstenciones.',
            p: '¿Hay presidente?',
            ops: ['Sí', 'No'],
            explica: 'En la primera hacen falta 176. En la segunda, 48 horas después, más síes que noes.',
          },
        ],
      },
    ],
  },
};
