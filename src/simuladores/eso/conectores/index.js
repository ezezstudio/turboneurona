import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Conectores',
  curso: '2.º a 4.º',
  texto: 'Une ideas con el conector que dice lo que quieres decir.',
  cursos: {
    2: [
      'Los conectores dicen cómo se relacionan las ideas: suman, se oponen, explican una causa o una consecuencia, ordenan.',
      'Si cambias el conector, cambia el sentido.',
    ],
    3: [
      'Un texto tiene cohesión cuando sus partes están enlazadas: con conectores, con pronombres, con sinónimos. Tiene coherencia cuando trata de un tema y avanza con orden.',
    ],
    4: [
      'En un texto argumentativo, los conectores muestran el camino del razonamiento: «en primer lugar», «no obstante», «por consiguiente», «en definitiva».',
      'Suelen ir entre comas: «Sin embargo, no vino».',
    ],
    mas4: [['No abuses', 'Tres «entonces» seguidos cansan. A veces basta con un punto.']],
  },
  dibujo: lamina('#fff', d => {
    d.caja(8, 30, 52, 30, '#bae6fd', { r: 5 });
    d.caja(100, 30, 52, 30, '#bbf7d0', { r: 5 });
    d.linea(
      [
        [60, 45],
        [100, 45],
      ],
      '#d97706',
      8,
    );
    d.caja(58, 33, 44, 24, '#fed7aa', { r: 12, trazo: '#d97706' });
    d.texto('pero', 80, 46, 15);
  }),
  taller: {
    pestana: 'Los enlaces',
    retos: [
      {
        nombre: '¿Qué relación expresan?',
        tipo: 'clasifica',
        cajas: [
          ['s', 'Suma'],
          ['o', 'Oposición'],
          ['c', 'Consecuencia'],
          ['r', 'Orden'],
        ],
        mision: [
          'Reparte diez conectores.',
          'Imagina una frase antes y otra después.',
          'Hay muchos para cada relación: así no te repites.',
        ],
        cosas: [
          ['además', 's', 'añade algo.'],
          ['sin embargo', 'o', 'contradice lo anterior.'],
          ['por lo tanto', 'c', 'saca un resultado.'],
          ['en primer lugar', 'r', 'empieza una serie.'],
          ['asimismo', 's', 'vale por «también».'],
          ['no obstante', 'o', 'es un «pero» formal.'],
          ['así que', 'c', 'es más de hablar.'],
          ['por último', 'r', 'cierra la serie.'],
          ['en cambio', 'o', 'compara dos cosas distintas.'],
          ['por consiguiente', 'c', 'es muy formal.'],
        ],
      },
      {
        nombre: 'Elige el que encaja',
        tipo: 'responde',
        mision: [
          'Completa cinco frases.',
          'Piensa primero si la segunda idea sigue a la primera o la contradice.',
          'El conector le dice al lector qué esperar.',
        ],
        preguntas: [
          {
            cita: 'Había estudiado toda la semana; …, estaba tranquila.',
            p: '¿Cuál falta?',
            ops: ['por eso', 'sin embargo', 'en cambio'],
            explica: 'Estar tranquila es la consecuencia.',
          },
          {
            cita: 'El piso es pequeño. …, tiene mucha luz.',
            p: '¿Cuál falta?',
            ops: ['Eso sí', 'Por lo tanto', 'Es decir'],
            explica: 'Añade algo bueno frente a lo malo.',
          },
          {
            cita: 'Es un anfibio, …, vive en el agua y en la tierra.',
            p: '¿Cuál falta?',
            ops: ['es decir', 'pero', 'además'],
            explica: 'Explica lo mismo con otras palabras.',
          },
          {
            cita: '… se invirtió más dinero, los resultados no mejoraron.',
            p: '¿Cuál falta?',
            ops: ['A pesar de que', 'Puesto que', 'Para que'],
            explica: 'El dinero no bastó: es una concesión.',
          },
          {
            cita: 'Hace falta reciclar más; …, los vertederos se llenarán.',
            p: '¿Cuál falta?',
            ops: ['de lo contrario', 'por ejemplo', 'asimismo'],
            explica: 'Avisa de lo que pasará si no.',
          },
        ],
      },
      {
        nombre: 'Un texto en orden',
        tipo: 'ordena',
        texto: 'El texto defiende que el instituto abra la biblioteca por las tardes.',
        mision: [
          'Ordena las frases de una argumentación.',
          'Los conectores te dicen qué va primero.',
          'Tesis, argumentos, objeción y conclusión: así se convence.',
        ],
        cosas: [
          ['La biblioteca debería abrir por las tardes.', 'Es la tesis.'],
          ['En primer lugar, no todo el mundo tiene en casa un sitio tranquilo.', 'Es el primer argumento.'],
          ['Además, allí hay libros y ordenadores que por la tarde nadie usa.', 'Es el segundo.'],
          ['Es cierto que haría falta una persona encargada.', 'Reconoce una dificultad.'],
          ['Sin embargo, bastaría con abrir dos tardes por semana.', 'Responde a la dificultad.'],
          ['En definitiva, con poco dinero ganaríamos mucho.', 'Es la conclusión.'],
        ],
      },
    ],
  },
};
