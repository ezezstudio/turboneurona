import { lamina } from '../../../motor/dibujo.js';

const M = [
    ['gra', 'Granero', 50],
    ['cam', 'Campesinos', 50],
    ['rey', 'El rey', 50],
  ],
  OK = m => Math.min(m.gra, m.cam, m.rey) >= 45;

export default {
  titulo: 'Un año en el feudo',
  curso: '2.º',
  texto: 'Gobierna un señorío entre la cosecha, los campesinos y el rey.',
  cursos: {
    2: [
      'En la Edad Media, la mayoría de la gente vivía en el campo, en tierras de un señor. El señorío tenía el castillo, la aldea, los bosques y dos clases de tierra: la reserva, que trabajaban para el señor, y los mansos, para los campesinos.',
      'El vasallaje unía a los nobles: el vasallo juraba fidelidad y ayuda militar, y el señor le daba un feudo.',
    ],
    mas2: [
      [
        'Tres órdenes',
        'Se decía que unos rezaban, otros luchaban y otros trabajaban. Los dos primeros grupos no pagaban casi impuestos.',
      ],
      [
        'Siervos y libres',
        'Un siervo no podía dejar la tierra sin permiso. Un campesino libre, sí, pero también pagaba rentas.',
      ],
      ['El barbecho', 'Una parte del campo descansaba cada año para que no se agotara.'],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.caja(0, 62, 160, 28, '#84cc16');
    for (let i = 0; i < 5; i++)
      d.linea(
        [
          [96 + i * 12, 64],
          [84 + i * 16, 90],
        ],
        '#a16207',
        3,
      );
    d.caja(28, 34, 46, 36, '#94a3b8');
    for (const x of [18, 66]) {
      d.caja(x, 22, 17, 48, '#64748b');
      for (let i = 0; i < 3; i++) d.caja(x + i * 6.5, 17, 4, 6, '#64748b');
    }
    d.traza('M44 70V56a7 7 0 0 1 14 0V70Z', '#78350f');
  }),
  taller: {
    pestana: 'El señorío',
    retos: [
      {
        nombre: 'Un año de gobierno',
        tipo: 'decide',
        medidores: M,
        meta: OK,
        fin: m =>
          OK(m)
            ? 'El señorío llega a la primavera en pie.'
            : m.gra < 45
              ? 'El granero está vacío y falta un invierno entero.'
              : m.cam < 45
                ? 'Varias familias han huido a la ciudad.'
                : 'El rey duda de tu lealtad.',
        mision: [
          'Llega al final del año con los tres medidores en 45 o más.',
          'Si aprietas a uno, otro se resiente.',
          'El señor dependía de los campesinos más de lo que parecía.',
        ],
        pasos: [
          {
            texto: 'Primavera. ¿Qué parte del campo siembras?',
            ops: [
              ['Dos tercios, y un tercio en barbecho', { gra: 10 }, 'La tierra descansa por turnos.'],
              [
                'Todo, para sacar más',
                { gra: 20, cam: -15 },
                'Mucho trabajo ahora, y el año que viene la tierra dará menos.',
              ],
            ],
          },
          {
            texto: 'Verano. El rey te llama a la guerra con tus caballeros.',
            ops: [
              ['Acudo, como juré', { rey: 20, gra: -10 }, 'Cumples el vasallaje. Mantener a los hombres cuesta grano.'],
              ['Mando dinero en lugar de ir', { rey: 5, gra: -15 }, 'Se aceptaba a menudo, pero no le gusta.'],
              ['No voy', { rey: -35 }, 'Romper el juramento es felonía: puedes perder el feudo.'],
            ],
          },
          {
            texto: 'La cosecha ha sido mala. Las familias te deben su renta.',
            ops: [
              ['Cobro la mitad', { cam: 15, gra: -5 }, 'Pasarán el invierno, y te lo agradecen.'],
              ['Cobro todo', { cam: -25, gra: 15 }, 'El granero se llena y las despensas se vacían.'],
            ],
          },
          {
            texto: 'Otoño. El molino es tuyo y todos tienen que usarlo.',
            ops: [
              ['Bajo el precio este año', { cam: 10, gra: -5 }, 'Muelen más tranquilos.'],
              ['Subo el precio', { cam: -15, gra: 10 }, 'Algunos muelen a escondidas, en casa.'],
            ],
          },
        ],
      },
      {
        nombre: '¿Quién hace qué?',
        tipo: 'clasifica',
        cajas: [
          ['n', 'Nobleza'],
          ['c', 'Clero'],
          ['p', 'Campesinado'],
        ],
        mision: [
          'Reparte ocho tareas entre los tres grupos.',
          'Rezar, luchar o trabajar.',
          'La sociedad estaba dividida por el nacimiento, no por el mérito.',
        ],
        cosas: [
          ['Copiar libros a mano', 'c', 'lo hacían en los monasterios.'],
          ['Trabajar gratis en la reserva', 'p', 'se llamaban corveas.'],
          ['Impartir justicia en el feudo', 'n', 'el señor era también juez.'],
          ['Pagar el diezmo', 'p', 'la décima parte de la cosecha iba a la Iglesia.'],
          ['Combatir a caballo', 'n', 'caballo y armadura costaban una fortuna.'],
          ['Cobrar el diezmo', 'c', 'también tenía tierras y siervos.'],
          ['Arar con bueyes', 'p', 'más de ocho de cada diez personas vivían del campo.'],
          ['Celebrar un torneo', 'n', 'era entretenimiento y entrenamiento.'],
        ],
      },
      {
        nombre: 'Las partes del señorío',
        tipo: 'responde',
        mision: [
          'Reconoce las palabras del mundo feudal.',
          'Busca para qué servía cada cosa.',
          'Con estas palabras se leen muchos documentos de la época.',
        ],
        preguntas: [
          {
            p: 'La tierra cuya cosecha es para el señor se llama…',
            ops: ['reserva', 'manso', 'barbecho'],
            explica: 'La trabajaban los campesinos con sus corveas.',
          },
          {
            p: 'La ceremonia en que un noble jura fidelidad a otro es…',
            ops: ['el homenaje', 'el diezmo', 'la corvea'],
            explica: 'Se arrodillaba y ponía sus manos entre las del señor.',
          },
          {
            p: '¿Por qué se huía a las ciudades?',
            ops: [
              'Porque allí se podía dejar de ser siervo',
              'Porque no se pagaban impuestos',
              'Porque el rey lo ordenaba',
            ],
            explica: 'En muchas, después de un año y un día quedabas libre.',
          },
        ],
      },
    ],
  },
};
