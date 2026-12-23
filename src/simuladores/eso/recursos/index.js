import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Recursos literarios',
  curso: '1.º a 4.º',
  texto: 'Encuentra metáforas, anáforas y otros juegos en versos de verdad.',
  cursos: {
    1: [
      'Los recursos literarios hacen que el lenguaje diga más, o suene mejor. La comparación usa «como»; la metáfora llama a una cosa con el nombre de otra.',
      'La personificación da vida humana a lo que no la tiene. La hipérbole exagera.',
    ],
    2: [
      'La anáfora repite palabras al principio de los versos. La aliteración repite sonidos. El hipérbaton cambia el orden normal.',
      'La antítesis enfrenta dos ideas contrarias.',
    ],
    3: [
      'La paradoja parece una contradicción, pero encierra una verdad. La metonimia nombra algo por otra cosa cercana: «leer a Cervantes».',
      'El Barroco los llevó al extremo: Góngora, con el culteranismo; Quevedo, con el conceptismo.',
    ],
    4: [
      'Un símbolo es una imagen que vale por una idea en toda una obra: en Machado, el camino es la vida; en Lorca, la luna anuncia la muerte.',
      'La sinestesia mezcla sentidos: «un sonido dulce».',
    ],
    mas4: [
      [
        'Para comentar un texto',
        'No basta con decir «hay una metáfora». Hay que explicar qué une las dos cosas y qué efecto consigue.',
      ],
    ],
  },
  dibujo: lamina('#1e3a8a', d => {
    d.circulo(112, 32, 18, '#fef3c7');
    d.circulo(120, 27, 16, '#1e3a8a');
    for (const [x, y] of [
      [20, 20],
      [50, 12],
      [76, 28],
      [146, 60],
      [34, 44],
    ])
      d.circulo(x, y, 1.6, '#fff');
    d.traza('M10 78C40 66 60 88 90 74S140 70 156 78', null, '#93c5fd', 3);
    d.traza('M34 70c14-20 26-20 30-34c2 18-10 30-26 38z', '#fff');
    d.linea(
      [
        [34, 72],
        [62, 40],
      ],
      '#94a3b8',
      1.5,
    );
  }),
  taller: {
    pestana: 'Los versos',
    retos: [
      {
        nombre: 'Los más usados',
        tipo: 'clasifica',
        cajas: [
          ['c', 'Comparación'],
          ['m', 'Metáfora'],
          ['p', 'Personificación'],
          ['h', 'Hipérbole'],
        ],
        mision: [
          'Clasifica ocho expresiones.',
          '¿Aparece «como»? ¿Actúa una cosa como una persona? ¿Es imposible de tan grande?',
          'También los usas tú cada día.',
        ],
        cosas: [
          ['Es fuerte como un roble', 'c', 'lleva «como».'],
          ['Las perlas de tu boca', 'm', 'son los dientes.'],
          ['El viento susurraba mi nombre', 'p', 'susurrar es de personas.'],
          ['Te lo he dicho un millón de veces', 'h', 'es una exageración.'],
          ['Nuestras vidas son los ríos', 'm', 'es de Jorge Manrique.'],
          ['Tengo un hambre que me comería una vaca', 'h', 'es imposible.'],
          ['La noche se puso íntima', 'p', 'es de Lorca.'],
          ['Tus ojos brillan igual que dos luceros', 'c', '«igual que» también compara.'],
        ],
      },
      {
        nombre: 'En versos de verdad',
        tipo: 'responde',
        mision: [
          'Encuentra el recurso en cinco citas.',
          'Lee primero en voz alta: algunos se oyen.',
          'Llevan siglos funcionando.',
        ],
        preguntas: [
          {
            cita: '«En el silencio solo se escuchaba / un susurro de abejas que sonaba.» (Garcilaso)',
            p: '¿Qué recurso se oye?',
            ops: ['Aliteración', 'Anáfora', 'Hipérbole'],
            explica: 'Las eses imitan el zumbido.',
          },
          {
            cita: '«Del salón en el ángulo oscuro…» (Bécquer)',
            p: '¿Y aquí?',
            ops: ['Hipérbaton', 'Metáfora', 'Paradoja'],
            explica: 'Lo normal sería «en el ángulo oscuro del salón».',
          },
          {
            cita: '«Érase un hombre a una nariz pegado…» (Quevedo)',
            p: '¿Y aquí?',
            ops: ['Hipérbole', 'Comparación', 'Sinestesia'],
            explica: 'Tan grande que el pegado es el hombre.',
          },
          {
            cita: '«Vivo sin vivir en mí…» (Teresa de Jesús)',
            p: '¿Y aquí?',
            ops: ['Paradoja', 'Personificación', 'Aliteración'],
            explica: 'Parece imposible, pero expresa un deseo de otra vida.',
          },
          {
            cita: '«Verde que te quiero verde. / Verde viento. Verdes ramas.» (Lorca)',
            p: '¿Y aquí?',
            ops: ['Repetición y anáfora', 'Hipérbaton', 'Metonimia'],
            explica: 'El color se repite como un estribillo.',
          },
        ],
      },
      {
        nombre: 'Qué efecto hace',
        tipo: 'responde',
        mision: [
          'Explica para qué sirve el recurso.',
          'Pregúntate qué se perdería al decirlo de forma normal.',
          'Un buen comentario explica el efecto, no solo el nombre.',
        ],
        preguntas: [
          {
            cita: '«Nuestras vidas son los ríos / que van a dar en la mar, / que es el morir.» (Manrique)',
            p: '¿Qué aporta la metáfora?',
            ops: [
              'La vida avanza sin parar y todas acaban en el mismo sitio',
              'La vida es fría y húmeda',
              'Hay que vivir cerca del agua',
            ],
            explica: 'Une dos cosas por lo que comparten: fluyen y terminan.',
          },
          {
            cita: '«Caminante, no hay camino, / se hace camino al andar.» (Machado)',
            p: '¿Qué simboliza el camino?',
            ops: ['La vida, que se construye al vivirla', 'Una carretera sin terminar', 'El viaje a Soria'],
            explica: 'Nadie te la da hecha.',
          },
          {
            cita: '«Me gusta leer a Lorca.»',
            p: '¿Qué recurso hay?',
            ops: ['Metonimia: el autor por la obra', 'Hipérbole', 'Personificación'],
            explica: 'Lees sus libros, no a él.',
          },
        ],
      },
    ],
  },
};
