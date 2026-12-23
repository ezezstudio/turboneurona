import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Falacias',
  curso: '1.º',
  texto: 'Encuentra la trampa en cada argumento.',
  cursos: {
    1: [
      'Una falacia es un argumento que parece bueno y no lo es. Unas fallan por la forma (formales) y otras por el contenido (informales).',
      'Las más comunes: atacar a la persona (ad hominem), apelar a una autoridad que no sabe del tema, apelar a la mayoría o a los sentimientos, deformar lo que dice el otro (hombre de paja), dar solo dos opciones (falso dilema), la pendiente resbaladiza, la generalización apresurada y confundir correlación con causa.',
      'Que un argumento sea falaz no demuestra que la conclusión sea falsa: solo que no la ha demostrado.',
    ],
    mas1: [
      [
        'La carga de la prueba',
        'Quien afirma algo tiene que probarlo. «Nadie ha demostrado que no existan» no prueba que existan.',
      ],
      ['La falacia de la falacia', 'Creer que algo es falso porque alguien lo ha defendido mal también es un error.'],
      [
        'Buena autoridad',
        'Citar a una especialista en su campo, y que además coincide con sus colegas, sí es un buen argumento.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Ponle nombre',
        tipo: 'clasifica',
        cajas: [
          ['ah', 'Ad hominem', 'ataca a la persona'],
          ['au', 'Autoridad', 'cita a quien no sabe del tema'],
          ['ma', 'Mayoría', 'lo hace todo el mundo'],
          ['pa', 'Hombre de paja', 'deforma lo que dice el otro'],
          ['di', 'Falso dilema', 'solo da dos salidas'],
          ['pe', 'Pendiente resbaladiza', 'un paso lleva al desastre'],
        ],
        cosas: [
          [
            '«¿Cómo vas a tener razón sobre el clima si ni siquiera acabaste la carrera?»',
            'ah',
            'Los datos valen lo mismo los diga quien los diga.',
          ],
          ['«O estás conmigo o estás contra mí»', 'di', 'Se puede estar de acuerdo solo en parte.'],
          ['«Este futbolista dice que esa inversión es segura»', 'au', 'Sabe de fútbol.'],
          [
            '«Si dejamos salir hasta las once, acabarán viviendo en la calle»',
            'pe',
            'No se prueba ninguno de los pasos intermedios.',
          ],
          [
            '«Cinco millones de seguidores no pueden equivocarse»',
            'ma',
            'Durante siglos casi todos creyeron que el Sol giraba alrededor de la Tierra.',
          ],
          [
            '—Habría que comer menos carne. —¡O sea, que quieres prohibir la carne!',
            'pa',
            'Menos no es nada, y aconsejar no es prohibir.',
          ],
          [
            '«No le hagáis caso: lo dice porque es rico»',
            'ah',
            'Puede tener interés, pero hay que contestar a su argumento.',
          ],
          ['«O subimos el gasto en armas o nos invaden»', 'di', 'Existen más opciones.'],
          [
            '—Quiero más carriles bici. —Claro, y que las ambulancias no puedan pasar',
            'pa',
            'Contesta a algo que nadie ha dicho.',
          ],
        ],
        mision: [
          'Clasifica los nueve argumentos.',
          'Pregúntate qué hace para no responder a lo que se discute.',
          'Al ponerles nombre es más fácil no caer.',
        ],
      },
      {
        nombre: 'Datos con trampa',
        tipo: 'responde',
        preguntas: [
          {
            p: '«En verano se venden más helados y hay más ahogados. Los helados son peligrosos». ¿Qué falla?',
            ops: ['Confunde correlación con causa', 'Es un ataque personal', 'No falla nada'],
            explica: 'Una tercera causa explica las dos: el calor.',
          },
          {
            p: '«Mi abuelo fumó toda la vida y llegó a los 95». ¿Qué falla?',
            ops: ['Generaliza a partir de un solo caso', 'Es un falso dilema', 'Apela a la mayoría'],
            explica: 'Un caso no dice nada de la probabilidad.',
          },
          {
            p: '«Nadie ha demostrado que los fantasmas no existan, así que existen».',
            ops: [
              'Apela a la ignorancia: la prueba le toca a quien afirma',
              'Es un modus ponens',
              'Es un argumento válido',
            ],
            explica: 'Con esa regla se podría «demostrar» cualquier cosa.',
          },
          {
            p: '«Es verdad porque lo dice este libro, y el libro no miente porque él mismo lo dice».',
            ops: ['Es circular: da por hecho lo que quiere probar', 'Es una pendiente resbaladiza', 'Es una analogía'],
            explica: 'También se llama petición de principio.',
          },
          {
            p: 'Una dentista, basándose en decenas de estudios, recomienda pasta con flúor. ¿Es falacia de autoridad?',
            ops: [
              'No: es una experta en su campo y hay consenso',
              'Sí: toda autoridad es falaz',
              'Sí: porque es una mujer',
            ],
            explica: 'La autoridad pertinente es una buena razón, aunque no una prueba definitiva.',
          },
        ],
        mision: [
          'Contesta a las cinco sin fallos pendientes.',
          'Busca qué salto se ha dado entre los datos y la conclusión.',
          'Una de las cinco no era una falacia. También hay que saber verlo.',
        ],
      },
      {
        nombre: 'Válido o no',
        tipo: 'clasifica',
        pide: 'Fíjate solo en la forma, no en si es verdad.',
        cajas: [
          ['va', 'Válido'],
          ['no', 'No válido'],
        ],
        cosas: [
          ['Si estudio, apruebo. Estudio. Luego apruebo', 'va', 'Modus ponens.'],
          [
            'Si estudio, apruebo. He aprobado. Luego he estudiado',
            'no',
            'Afirmar el consecuente: pudiste tener suerte.',
          ],
          ['Si llueve, hay nubes. No hay nubes. Luego no llueve', 'va', 'Modus tollens.'],
          ['Si llueve, hay nubes. No llueve. Luego no hay nubes', 'no', 'Negar el antecedente.'],
          [
            'Todos los gatos vuelan. Mi mascota es un gato. Luego mi mascota vuela',
            'va',
            'Parte de algo falso, pero la forma es válida.',
          ],
          [
            'Todos los perros son animales. Los gatos son animales. Luego los gatos son perros',
            'no',
            'Que compartan un grupo no los hace iguales.',
          ],
          ['O voy en metro o en bici. No voy en metro. Luego voy en bici', 'va', 'Silogismo disyuntivo.'],
        ],
        mision: [
          'Separa los siete razonamientos.',
          'Cambia las palabras por letras.',
          'Válido quiere decir que, si las premisas son verdad, la conclusión también tiene que serlo.',
        ],
      },
    ],
  },
  dibujo: lamina('#fef9c3', d => {
    d.circulo(50, 40, 26, '#fff');
    d.figura(
      [
        [36, 58],
        [28, 76],
        [50, 64],
      ],
      '#fff',
    );
    d.texto('A → B', 50, 40, 15, '#0f172a');
    d.circulo(112, 46, 26, '#fecaca');
    d.figura(
      [
        [122, 66],
        [134, 82],
        [106, 71],
      ],
      '#fecaca',
    );
    d.texto('?', 112, 47, 36, '#b91c1c');
  }),
};
