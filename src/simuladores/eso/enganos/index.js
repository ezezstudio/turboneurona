import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: '¿Me están engañando?',
  curso: '1.º a 4.º',
  texto: 'Distingue mensajes de verdad y trampas, y elige buenas contraseñas.',
  cursos: {
    1: [
      'Muchos engaños llegan por mensaje: te meten prisa, te prometen algo o te asustan, y te piden que toques un enlace. Eso es phishing.',
      'Ante la duda, no toques nada y pregunta a una persona adulta.',
    ],
    2: [
      'Mira la dirección completa. Lo que manda es lo último antes de la primera barra: «banco.es.premio-hoy.com» es de «premio-hoy.com».',
      'Una buena contraseña es larga y distinta en cada sitio. Un gestor de contraseñas te las recuerda.',
    ],
    3: [
      'La verificación en dos pasos pide algo que sabes y algo que tienes. Nunca des a nadie un código que te llegue al teléfono.',
      'Antes de compartir una noticia, busca quién la firma, la fecha y si la cuentan otros medios.',
    ],
    4: [
      'Lo que publicas deja huella. Los metadatos de una foto pueden decir dónde vives. La ley protege tus datos y tu imagen: puedes pedir que se borren.',
      'Hoy se pueden falsificar voces y caras. Si alguien te pide dinero con voz conocida, cuelga y llama tú.',
    ],
    mas3: [
      [
        'Dónde pedir ayuda',
        'Habla con una persona adulta de confianza. En España, el teléfono 017 es gratuito y confidencial; en otros países, pregunta por la línea de ayuda a menores.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.caja(50, 8, 60, 76, '#1e293b', { r: 7 });
    d.caja(55, 15, 50, 60, '#fff', { r: 2 });
    d.figura(
      [
        [80, 24],
        [97, 54],
        [63, 54],
      ],
      '#fde047',
      { trazo: '#b45309', g: 2 },
    );
    d.texto('!', 80, 44, 19, '#b91c1c');
    d.caja(62, 60, 36, 9, '#dc2626', { r: 4 });
  }),
  taller: {
    pestana: 'Los mensajes',
    retos: [
      {
        nombre: '¿Fiable o trampa?',
        tipo: 'clasifica',
        cajas: [
          ['t', 'Trampa'],
          ['f', 'Parece fiable'],
        ],
        mision: [
          'Clasifica ocho mensajes.',
          'Busca prisas, premios, errores y direcciones raras.',
          'Si te mete prisa, es para que no pienses.',
        ],
        cosas: [
          ['«Tu paquete está retenido. Paga 1,99 € en correos-envios.top»', 't', 'la dirección no es la de Correos.'],
          ['«Mañana hay examen de Mates. Traed calculadora», en el grupo de clase', 'f', 'no pide nada raro.'],
          ['«¡Has ganado un teléfono! Solo hoy»', 't', 'no se gana un sorteo en el que no has participado.'],
          ['«Hola, mamá, este es mi número nuevo. Necesito dinero»', 't', 'llama al número de siempre.'],
          ['Un código que llega justo después de que tú inicies sesión', 'f', 'lo has pedido tú. No lo compartas.'],
          ['«Su cuenta será bloqueada en 2 horas. Pulse aquí»', 't', 'los bancos no avisan así.'],
          ['«Somos soporte técnico. Díganos el código que le ha llegado»', 't', 'nadie de fiar te lo pide.'],
          ['La app del centro avisa de una excursión, sin enlaces', 'f', 'es el canal de siempre.'],
        ],
      },
      {
        nombre: 'Lee la dirección',
        tipo: 'responde',
        mision: [
          'Averigua de quién es cada web.',
          'Busca la primera barra y mira lo que hay justo delante.',
          'El dominio de verdad está al final, no al principio.',
        ],
        preguntas: [
          {
            cita: 'https://www.unesco.org/educacion',
            p: '¿De quién es?',
            ops: ['De unesco.org', 'De educacion', 'De www'],
            explica: 'Antes de la primera barra: unesco.org.',
          },
          {
            cita: 'https://mibanco.es.seguro-login.com/entrar',
            p: '¿Y esta?',
            ops: ['De seguro-login.com', 'De mibanco.es', 'De entrar'],
            explica: 'Lo de delante es un señuelo.',
          },
          {
            cita: 'https://www.arnazon.es',
            p: '¿Qué tiene de raro?',
            ops: ['Una «r» y una «n» que parecen una «m»', 'Nada', 'Que lleva www'],
            explica: 'Juntas engañan al ojo.',
          },
          {
            p: '¿El candado del navegador garantiza que la web es honrada?',
            ops: ['No: solo que la conexión va cifrada', 'Sí, siempre', 'Sí, si es verde'],
            explica: 'Una web falsa también puede tener candado.',
          },
        ],
      },
      {
        nombre: 'Contraseñas',
        tipo: 'ordena',
        pide: 'Toca de la más débil a la más fuerte.',
        mision: [
          'Ordena cinco contraseñas.',
          'Cuenta más la longitud que los símbolos.',
          'Cuatro palabras al azar son fáciles de recordar y muy difíciles de adivinar.',
        ],
        cosas: [
          ['123456', 'Es la más usada del mundo.'],
          ['lucia2011', 'Un nombre y un año: se adivina enseguida.'],
          ['Fz7$k', 'Rara, pero muy corta.'],
          ['Fz7$kPq2m', 'Nueve caracteres al azar.'],
          ['nube-tenedor-violeta-canguro-lunes', 'Larguísima y al azar.'],
        ],
      },
      {
        nombre: 'Tu huella',
        tipo: 'decide',
        medidores: [
          ['pri', 'Privacidad', 50],
          ['ami', 'Amistades', 50],
        ],
        meta: m => m.pri >= 55 && m.ami >= 50,
        fin: m =>
          m.pri >= 55 && m.ami >= 50
            ? 'Compartes con quien quieres y guardas lo tuyo.'
            : m.pri < 55
              ? 'Hay desconocidos que ya saben demasiado de ti.'
              : 'Tus datos están a salvo, pero te has quedado al margen.',
        mision: [
          'Pasa una semana en redes sin regalar tus datos ni quedarte fuera.',
          'Compartir no es malo: importa qué, con quién y cuándo.',
          'La privacidad no es esconderse: es decidir tú.',
        ],
        pasos: [
          {
            texto: 'Una app de linternas pide acceso a tus contactos y a tu ubicación.',
            ops: [
              ['Le digo que no', { pri: 10 }, 'Una linterna no necesita saber dónde estás.'],
              ['Acepto todo', { pri: -20 }, 'Quizá vive de vender esos datos.'],
            ],
          },
          {
            texto: 'Estás de vacaciones y tienes una foto preciosa.',
            ops: [
              ['La subo al volver', { pri: 5, ami: 10 }, 'Nadie sabe que la casa está vacía.'],
              ['La subo ahora con la ubicación', { pri: -15, ami: 10 }, 'Has contado que no hay nadie en casa.'],
            ],
          },
          {
            texto: 'Un amigo sale fatal en una foto divertida.',
            ops: [
              ['Le pregunto antes de subirla', { ami: 15, pri: 5 }, 'Es su imagen: decide él.'],
              ['La subo, que es de broma', { ami: -20 }, 'Le ha dolido, y ya la han copiado.'],
            ],
          },
          {
            texto: 'Alguien a quien no conoces te pide pasar a otro chat, en secreto.',
            ops: [
              ['Lo bloqueo y lo cuento en casa', { pri: 15, ami: 5 }, 'Es la señal de alarma más clara que hay.'],
              ['Acepto, parece simpático', { pri: -30 }, 'No sabes quién es. Todavía estás a tiempo de contarlo.'],
            ],
          },
        ],
      },
    ],
  },
};
