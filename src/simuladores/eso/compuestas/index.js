import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Oraciones compuestas',
  curso: '3.º y 4.º',
  texto: 'Distingue coordinadas y subordinadas, y para qué sirve cada una.',
  cursos: {
    3: [
      'Una oración compuesta tiene más de un verbo. En las coordinadas, las dos partes son iguales y se unen con y, o, pero, así que…',
      'En las subordinadas, una depende de la otra. La sustantiva hace de nombre: se cambia por «eso». La de relativo hace de adjetivo: habla de un nombre anterior.',
    ],
    4: [
      'Las subordinadas adverbiales y las construcciones oracionales dicen el tiempo, la causa, la condición, la finalidad, la concesión o la consecuencia.',
      '«Que» puede ser conjunción («Dijo que vendría») o pronombre relativo («El libro que leí»). Si lo puedes cambiar por «el cual», es relativo.',
    ],
    mas3: [['Yuxtapuestas', 'Van unidas solo por un signo de puntuación: «Llegué, vi, vencí».']],
    mas4: [
      [
        'Especificativas y explicativas',
        '«Los alumnos que estudiaron aprobaron»: solo esos. «Los alumnos, que estudiaron, aprobaron»: todos. La coma cambia el significado.',
      ],
    ],
  },
  dibujo: lamina('#fff', d => {
    d.caja(10, 34, 60, 22, '#bae6fd', { r: 4 });
    d.caja(90, 34, 60, 22, '#fed7aa', { r: 4 });
    d.circulo(80, 45, 14, '#0369a1');
    d.texto('que', 80, 46, 12, '#fff');
    d.linea(
      [
        [40, 34],
        [40, 18],
        [120, 18],
        [120, 34],
      ],
      '#94a3b8',
      2.5,
    );
  }),
  taller: {
    pestana: 'Las oraciones',
    retos: [
      {
        nombre: '¿Qué hace la segunda?',
        tipo: 'clasifica',
        cajas: [
          ['c', 'Coordinada'],
          ['s', 'Sustantiva'],
          ['r', 'De relativo'],
          ['a', 'Adverbial'],
        ],
        ayuda: [
          ['Coordinada', 'ninguna depende'],
          ['Sustantiva', 'se cambia por «eso»'],
          ['De relativo', 'habla de un nombre'],
          ['Adverbial', 'cuándo, por qué, para qué…'],
        ],
        mision: [
          'Clasifica nueve oraciones.',
          'Prueba primero con «eso». Si funciona, es sustantiva.',
          'La prueba importa más que la conjunción.',
        ],
        cosas: [
          ['Me dijo que venía', 's', 'me dijo eso.'],
          ['Canta y baila', 'c', 'las dos valen lo mismo.'],
          ['El perro que ladra es mío', 'r', 'habla del perro.'],
          ['Llegué cuando comían', 'a', 'dice el momento.'],
          ['Quiere ganar, pero no entrena', 'c', 'es adversativa.'],
          ['Me gusta que cantes', 's', 'me gusta eso: es el sujeto.'],
          ['Te llamo para que vengas', 'a', 'dice la finalidad.'],
          ['La casa donde nací', 'r', '«donde» habla de la casa.'],
          ['Si llueve, no salimos', 'a', 'es una condición.'],
        ],
      },
      {
        nombre: 'El significado',
        tipo: 'clasifica',
        cajas: [
          ['ca', 'Causa'],
          ['co', 'Condición'],
          ['ce', 'Concesión'],
          ['cs', 'Consecuencia'],
          ['fi', 'Finalidad'],
        ],
        mision: [
          'Di qué relación hay entre las dos partes.',
          'La concesión es un obstáculo que no impide nada: «aunque».',
          'Elegir bien el nexo es elegir bien la idea.',
        ],
        cosas: [
          ['Aunque nevaba, salimos', 'ce', 'la nieve no lo impidió.'],
          ['No fui porque estaba enferma', 'ca', 'es el motivo.'],
          ['Como no vengas, me enfado', 'co', 'vale por «si no vienes».'],
          ['Como llovía, no salimos', 'ca', 'vale por «porque llovía».'],
          ['Llovió tanto que se inundó', 'cs', 'es el resultado.'],
          ['Ahorra para viajar', 'fi', 'es el objetivo.'],
          ['Iré a condición de que vengas', 'co', 'pone una condición.'],
          ['Por mucho que grites, no te oye', 'ce', 'gritar no basta.'],
        ],
      },
      {
        nombre: '¿Qué «que»?',
        tipo: 'responde',
        mision: [
          'Distingue los dos «que» y lo que cambia una coma.',
          'Cambia «que» por «el cual» o «la cual».',
          'Una coma puede dejar fuera a la mitad de la clase.',
        ],
        preguntas: [
          {
            cita: 'Creo QUE va a llover.',
            p: '¿Qué es?',
            ops: ['Conjunción', 'Pronombre relativo'],
            explica: 'No habla de ningún nombre anterior.',
          },
          {
            cita: 'La película QUE vimos era larga.',
            p: '¿Y aquí?',
            ops: ['Pronombre relativo', 'Conjunción'],
            explica: '«La cual vimos». Se refiere a la película.',
          },
          {
            cita: 'Los jugadores, que estaban cansados, se fueron.',
            p: '¿Cuántos se fueron?',
            ops: ['Todos', 'Solo los cansados'],
            explica: 'Entre comas, solo añade una explicación.',
          },
          {
            cita: 'Los jugadores que estaban cansados se fueron.',
            p: '¿Y ahora?',
            ops: ['Solo los cansados', 'Todos'],
            explica: 'Sin comas, elige a una parte.',
          },
        ],
      },
      {
        nombre: 'Une las dos',
        tipo: 'compone',
        mision: [
          'Convierte dos oraciones en una.',
          'Lee la relación que se pide y elige el nexo.',
          'Con buenas oraciones compuestas se escribe mejor.',
        ],
        frases: [
          {
            pide: 'Causa: No salí. Llovía.',
            piezas: ['No salí', 'porque', 'llovía'],
            sobran: ['aunque', 'para que'],
            explica: 'La lluvia es el motivo.',
          },
          {
            pide: 'Relativo: Tengo un amigo. El amigo toca el arpa.',
            piezas: ['Tengo', 'un amigo', 'que', 'toca el arpa'],
            sobran: ['cuyo', 'donde'],
            explica: '«Que» sustituye a «el amigo».',
          },
          {
            pide: 'Relativo con posesión: Vi a la autora. Leí su libro.',
            piezas: ['Vi a la autora', 'cuyo', 'libro', 'leí'],
            sobran: ['que su', 'el cual'],
            explica: '«Cuyo» quiere decir «de la que» y concuerda con «libro».',
          },
          {
            pide: 'Concesión: Estudió mucho. No aprobó.',
            piezas: ['Aunque', 'estudió mucho,', 'no aprobó'],
            sobran: ['Como', 'así que'],
            explica: 'El esfuerzo no bastó esta vez.',
          },
        ],
      },
    ],
  },
};
