import { lamina } from '../../../motor/dibujo.js';

const M = [
    ['bie', 'Bienestar', 50],
    ['der', 'Derechos', 50],
    ['con', 'Confianza', 50],
  ],
  OK = m => Math.min(m.bie, m.der, m.con) >= 45;

export default {
  titulo: 'Dilemas',
  curso: '2.º y 4.º',
  texto: 'Decide en casos difíciles y mira qué idea hay detrás.',
  cursos: {
    2: [
      'Un dilema moral es una situación en la que hay que elegir y ninguna opción es perfecta. No hay una respuesta única, pero unas razones son mejores que otras.',
      'Pregúntate a quién afecta, qué derechos hay en juego y si te parecería bien que todos hicieran lo mismo.',
    ],
    4: [
      'El utilitarismo busca el mayor bien para el mayor número. La ética del deber, de Kant, dice que hay cosas que no se hacen aunque salgan a cuenta: nadie es solo un medio. La ética de la virtud, de Aristóteles, pregunta qué haría una buena persona.',
      'Los derechos humanos ponen un mínimo que ninguna mayoría puede quitar.',
    ],
    mas4: [
      [
        'La ética del cuidado',
        'Carol Gilligan señaló que también cuentan las relaciones y la responsabilidad con personas concretas, no solo las reglas.',
      ],
    ],
  },
  dibujo: lamina('#ede9fe', d => {
    d.linea(
      [
        [80, 14],
        [80, 74],
      ],
      '#475569',
      4,
    );
    d.linea(
      [
        [34, 30],
        [126, 22],
      ],
      '#475569',
      4,
    );
    d.caja(62, 74, 36, 6, '#475569', { r: 2 });
    for (const [x, y, c] of [
      [34, 30, '#0369a1'],
      [126, 22, '#dc2626'],
    ]) {
      d.linea(
        [
          [x - 16, y + 26],
          [x, y],
          [x + 16, y + 26],
        ],
        '#94a3b8',
        2,
      );
      d.traza(`M${x - 19} ${y + 26}h38q-6 14 -19 14t-19 -14z`, c);
    }
  }),
  taller: {
    pestana: 'Los casos',
    retos: [
      {
        nombre: 'Una semana en clase',
        tipo: 'decide',
        medidores: M,
        meta: OK,
        fin: m =>
          OK(m)
            ? 'Has decidido con cabeza y con respeto.'
            : 'Algo importante ha quedado muy abajo. Mira cuál y prueba otra vez.',
        mision: [
          'Decide en cuatro situaciones sin que nada baje de 45.',
          'Antes de elegir, piensa en quien más pierde.',
          'Casi siempre hay una opción mejor que callar o que castigar.',
        ],
        pasos: [
          {
            texto: 'Un compañero ha copiado en el examen. Solo lo sabes tú.',
            ops: [
              ['Hablo con él para que lo cuente', { con: 10, der: 5, bie: 0 }, 'Le das la oportunidad de arreglarlo.'],
              [
                'Lo digo delante de toda la clase',
                { con: -15, bie: -10, der: -5 },
                'Es verdad, pero lo has humillado.',
              ],
              ['Me callo', { der: -10, con: 5 }, 'Los que estudiaron salen perdiendo.'],
            ],
          },
          {
            texto: 'En el grupo de mensajes circula un montaje de una compañera.',
            ops: [
              [
                'No lo comparto, aviso a un adulto y hablo con ella',
                { bie: 15, der: 15 },
                'Cada reenvío hace más daño, y tú lo has parado.',
              ],
              ['Lo miro y no digo nada', { bie: -15, der: -10 }, 'El silencio también cuenta.'],
            ],
          },
          {
            texto: 'La clase vota ir a un parque de escalada. Un alumno va en silla de ruedas.',
            ops: [
              [
                'Buscamos un plan en el que quepamos todos',
                { der: 15, bie: 5, con: 5 },
                'Una mayoría no puede dejar fuera a nadie.',
              ],
              [
                'Ha ganado la mayoría: vamos',
                { der: -20, bie: 5, con: -5 },
                'Votar está bien, pero no lo decide todo.',
              ],
            ],
          },
          {
            texto: 'Una amiga te cuenta en secreto que no come desde hace días.',
            ops: [
              [
                'Le digo que voy a pedir ayuda, y la pido',
                { bie: 20, con: -5 },
                'Se enfada un poco. Más tarde te lo agradecerá.',
              ],
              ['Guardo el secreto', { bie: -25, con: 5 }, 'Hay secretos que pesan demasiado para dos.'],
            ],
          },
        ],
      },
      {
        nombre: '¿Qué idea hay detrás?',
        tipo: 'clasifica',
        cajas: [
          ['u', 'Utilitarismo', 'las consecuencias'],
          ['k', 'Deber', 'las reglas y la dignidad'],
          ['v', 'Virtud', 'el carácter'],
        ],
        mision: [
          'Relaciona ocho razones con tres teorías.',
          '¿Habla de resultados, de reglas o de cómo ser?',
          'Detrás de casi cualquier discusión hay una de estas ideas.',
        ],
        cosas: [
          ['«Así sufrirá menos gente»', 'u', 'cuenta el resultado.'],
          ['«Mentir está mal, aunque te convenga»', 'k', 'es una norma sin excepciones.'],
          ['«Una persona valiente lo diría»', 'v', 'piensa en el carácter.'],
          ['«Nadie puede ser usado como una herramienta»', 'k', 'es la idea de dignidad de Kant.'],
          ['«Gastemos el dinero donde salve más vidas»', 'u', 'busca el máximo bien.'],
          ['«La generosidad se aprende practicándola»', 'v', 'es de Aristóteles: las virtudes son hábitos.'],
          ['«¿Y si todo el mundo hiciera lo mismo?»', 'k', 'es el imperativo categórico.'],
          ['«Ni cobarde ni temerario: valiente»', 'v', 'es el término medio.'],
        ],
      },
      {
        nombre: 'Casos difíciles',
        tipo: 'responde',
        mision: [
          'Encuentra la razón que mejor encaja con cada postura.',
          'No se pregunta qué harías tú, sino quién diría eso.',
          'Entender al otro no obliga a darle la razón.',
        ],
        preguntas: [
          {
            cita: 'Un tranvía sin frenos va hacia cinco personas. Puedes desviarlo hacia una.',
            p: '¿Qué diría un utilitarista?',
            ops: ['Desviarlo: muere una en vez de cinco', 'No tocar nada nunca', 'Depende de quién mire'],
            explica: 'Cuenta vidas. Muchos no lo ven tan claro si hay que empujar a alguien.',
          },
          {
            cita: 'Un coche sin conductor tiene que elegir a quién proteger.',
            p: '¿Qué pregunta es ética y no técnica?',
            ops: ['¿Vale más quien va dentro que quien cruza?', '¿Cuánto frena?', '¿Qué cámara lleva?'],
            explica: 'Alguien tiene que decidirlo al programarlo.',
          },
          {
            cita: 'Un médico podría salvar a cinco enfermos con los órganos de un sano.',
            p: '¿Por qué casi todos decimos que no?',
            ops: ['Porque nadie es solo un medio para otros', 'Porque es caro', 'Porque son pocos enfermos'],
            explica: 'Los derechos ponen un límite a la suma de beneficios.',
          },
          {
            cita: 'Quieres ser justo y dudas entre ayudar a tu hermano o a un desconocido.',
            p: '¿Qué ética da valor a esa relación?',
            ops: ['La del cuidado', 'El utilitarismo', 'Ninguna'],
            explica: 'Carol Gilligan defendió que los vínculos también cuentan.',
          },
        ],
      },
    ],
  },
};
