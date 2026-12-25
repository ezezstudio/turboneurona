import { lamina } from '../../../motor/dibujo.js';

const M = [
    ['seg', 'Seguridad', 50],
    ['con', 'Confianza', 50],
  ],
  meta = m => m.seg >= 80,
  fin = m =>
    meta(m)
      ? 'Has cuidado tus datos y has pedido ayuda cuando hacía falta.'
      : 'Algún dato tuyo ha acabado donde no debía.';

export default {
  titulo: 'Internet con cabeza',
  curso: '5.º y 6.º',
  texto: 'Contraseñas, mensajes raros y fotos: elige qué harías.',
  cursos: {
    5: [
      'Lo que subes a internet se puede copiar, y luego es muy difícil borrarlo. Tu nombre completo, tu dirección, tu colegio y tus fotos son datos personales.',
      'Si algo te asusta o te hace sentir mal, no contestes: cuéntaselo a una persona adulta de confianza.',
    ],
    6: [
      'Una buena contraseña es larga, distinta en cada sitio y no lleva tu nombre ni tu cumpleaños. Tres o cuatro palabras sueltas valen mejor que una corta con símbolos.',
      'No todo lo que se lee es verdad. Mira quién lo dice, de qué fecha es y si aparece en otros sitios serios.',
    ],
    mas6: [
      [
        'A partir de cuándo',
        'En España, hasta los 14 años hace falta el permiso de tu familia para que una web use tus datos.',
      ],
      [
        'Dónde pedir ayuda',
        'Cuéntaselo a una persona adulta de confianza. En España, además, el teléfono 017 es gratis y confidencial. En otros países hay líneas parecidas.',
      ],
    ],
  },
  dibujo: lamina('#e0e7ff', d => {
    d.caja(56, 40, 48, 36, '#0369a1', { r: 4 });
    d.traza('M66 40V30a14 14 0 0 1 28 0V40', null, '#0369a1', 6);
    d.circulo(80, 55, 5, '#fff');
    d.linea(
      [
        [80, 57],
        [80, 66],
      ],
      '#fff',
      4,
    );
  }),
  taller: {
    pestana: 'Consejos',
    retos: [
      {
        nombre: 'Un día conectado',
        tipo: 'decide',
        medidores: M,
        meta,
        fin,
        mision: [
          'Pasa el día sin regalar tus datos.',
          'Pregúntate: ¿lo diría en medio de la calle?',
          'Parar un momento antes de tocar es la mejor defensa.',
        ],
        pasos: [
          {
            texto: 'Un juego nuevo te pide nombre, dirección y teléfono para darte monedas.',
            ops: [
              [
                'Pregunto en casa antes de seguir',
                { seg: 15, con: 10 },
                'Juntos veis que el juego no necesita esos datos.',
              ],
              ['Los pongo: ¡son muchas monedas!', { seg: -25 }, 'Empiezan a llegar llamadas raras.'],
            ],
          },
          {
            texto: '«Has ganado un teléfono. Pulsa aquí en 5 minutos.»',
            ops: [
              ['Lo cierro sin pulsar', { seg: 15 }, 'Meter prisa es un truco típico de los engaños.'],
              ['Pulso, por si acaso', { seg: -25 }, 'Se instala algo que no habías pedido.'],
            ],
          },
          {
            texto: 'Alguien a quien no conoces en persona te pide una foto.',
            ops: [
              [
                'No la mando y se lo cuento a un adulto',
                { seg: 20, con: 15 },
                'Has hecho lo mejor. No es culpa tuya que te la pidan.',
              ],
              [
                'Se la mando, que parece simpático',
                { seg: -35 },
                'No sabes quién es ni qué hará con ella. Aún estás a tiempo de contarlo.',
              ],
            ],
          },
          {
            texto: 'En el grupo de clase se ríen de una foto de una compañera.',
            ops: [
              [
                'No la reenvío, le escribo a ella y aviso',
                { con: 20, seg: 5 },
                'Sabe que no está sola, y el profesorado puede pararlo.',
              ],
              ['La reenvío con una broma', { con: -30 }, 'Ahora la han visto muchas personas más.'],
              ['No digo nada', { con: -5 }, 'No empeora las cosas, pero ella no sabe que la apoyas.'],
            ],
          },
        ],
      },
      {
        nombre: 'Contraseñas',
        tipo: 'clasifica',
        cajas: [
          ['b', 'Buena'],
          ['m', 'Mala'],
        ],
        ayuda: [
          ['Larga', '12 letras o más'],
          ['Secreta', 'sin nombres ni fechas'],
          ['Única', 'una para cada sitio'],
        ],
        mision: [
          'Separa las contraseñas buenas de las malas.',
          'Piensa si alguien que te conoce la adivinaría.',
          'Ninguna de estas vale ya: ahora son públicas. Inventa las tuyas.',
        ],
        cosas: [
          ['123456', 'm', 'es la más usada del mundo.'],
          ['nube-tigre-sopa-farol', 'b', 'es larga y no significa nada.'],
          ['lucia2015', 'm', 'tiene un nombre y un año.'],
          ['contraseña', 'm', 'es de las primeras que se prueban.'],
          ['Pato!come7lunas?', 'b', 'es larga y rara, pero se recuerda.'],
          ['qwerty', 'm', 'son teclas seguidas.'],
        ],
      },
      {
        nombre: '¿Lo comparto?',
        tipo: 'clasifica',
        cajas: [
          ['si', 'Se puede'],
          ['no', 'Mejor no'],
        ],
        mision: [
          'Decide qué se puede contar en internet.',
          'Imagina que lo lee un desconocido.',
          'Lo que ayuda a encontrarte o a hacerse pasar por ti es privado.',
        ],
        cosas: [
          ['Mi libro favorito', 'si', 'no dice quién eres ni dónde estás.'],
          ['Mi dirección', 'no', 'sirve para encontrarte.'],
          ['Una foto con el uniforme', 'no', 'dice a qué colegio vas.'],
          ['Un dibujo que he hecho', 'si', 'puedes firmarlo con un apodo.'],
          ['Que nos vamos de viaje mañana', 'no', 'dice que tu casa se queda vacía.'],
          ['Una foto de un amigo sin preguntarle', 'no', 'su imagen es suya.'],
          ['Un truco de un juego', 'si', 'no lleva datos personales.'],
        ],
      },
    ],
  },
};
