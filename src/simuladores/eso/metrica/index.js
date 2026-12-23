import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Medir versos',
  curso: '1.º a 4.º',
  texto: 'Cuenta sílabas, busca sinalefas y reconoce la estrofa.',
  cursos: {
    1: [
      'Medir un verso es contar sus sílabas. Si acaba en palabra aguda, se suma una; si acaba en esdrújula, se resta una.',
      'Si una palabra termina en vocal y la siguiente empieza por vocal, se unen en una sílaba: es la sinalefa. «Verde orilla» son cuatro: ver-deo-ri-lla.',
    ],
    2: [
      'Los versos de ocho sílabas o menos son de arte menor, y las rimas se marcan con minúscula. Los de nueve o más, de arte mayor, con mayúscula.',
      'La rima es consonante si coinciden todos los sonidos desde la última vocal acentuada, y asonante si coinciden solo las vocales.',
    ],
    3: [
      'El soneto tiene 14 endecasílabos: dos cuartetos y dos tercetos. La lira combina versos de siete y once. El romance es una serie de octosílabos con rima asonante en los pares.',
    ],
    4: [
      'Los poetas modernos usan también el verso libre, sin rima ni medida fija, pero con ritmo: repeticiones, pausas, acentos.',
      'El alejandrino, de 14 sílabas, volvió con el Modernismo.',
    ],
    mas3: [
      ['Licencias', 'La diéresis separa un diptongo («rü-i-do») y la sinéresis une dos vocales que irían separadas.'],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    for (let i = 0; i < 4; i++) {
      d.linea(
        [
          [18, 22 + i * 15],
          [[112, 96, 112, 96][i], 22 + i * 15],
        ],
        '#475569',
        3,
      );
      d.texto(['A', 'B', 'B', 'A'][i], 134, 22 + i * 15, 14, ['#0369a1', '#dc2626', '#dc2626', '#0369a1'][i]);
    }
    for (let i = 0; i < 11; i++) d.circulo(20 + i * 9, 80, 3, '#d97706');
  }),
  taller: {
    pestana: 'Los versos',
    retos: [
      {
        nombre: 'Cuenta las sílabas',
        tipo: 'responde',
        ayuda: [
          ['Aguda al final', '+ 1'],
          ['Llana', 'no cambia'],
          ['Esdrújula', '− 1'],
          ['Sinalefa', 'vocal con vocal: una'],
        ],
        mision: [
          'Mide cinco versos.',
          'Di el verso en voz alta y da una palmada por sílaba.',
          'El oído cuenta mejor que los dedos.',
        ],
        preguntas: [
          {
            cita: '«En abril, las aguas mil»',
            p: '¿Cuántas sílabas métricas tiene?',
            ops: ['8', '7', '9'],
            explica: 'En-a-bril-las-a-guas-mil: 7, y acaba en aguda: + 1. No hay sinalefa entre «En» y «abril».',
          },
          {
            cita: '«Volverán las oscuras golondrinas» (Bécquer)',
            p: '¿Cuántas?',
            ops: ['11', '10', '12'],
            explica: 'Vol-ve-rán-las-os-cu-ras-go-lon-dri-nas. Es un endecasílabo.',
          },
          {
            cita: '«La princesa está triste…» (Rubén Darío)',
            p: '¿Cuántas?',
            ops: ['7', '8', '6'],
            explica: 'La-prin-ce-saes-tá-tris-te: hay una sinalefa. Es medio alejandrino.',
          },
          {
            cita: '«Caminante, no hay camino» (Antonio Machado)',
            p: '¿Cuántas?',
            ops: ['8', '9', '7'],
            explica: 'Ca-mi-nan-te-nohay-ca-mi-no: la hache no impide la sinalefa.',
          },
          {
            cita: '«En tanto que de rosa y azucena» (Garcilaso)',
            p: '¿Cuántas?',
            ops: ['11', '12', '10'],
            explica: 'En-tan-to-que-de-ro-say-a-zu-ce-na. La «y» se une a «rosa».',
          },
        ],
      },
      {
        nombre: '¿Consonante o asonante?',
        tipo: 'clasifica',
        cajas: [
          ['c', 'Consonante'],
          ['a', 'Asonante'],
          ['n', 'No riman'],
        ],
        mision: [
          'Di cómo riman ocho parejas.',
          'Compara desde la última vocal acentuada, contándola.',
          'La rima se oye, no se ve: «tuvo» y «cubo» solo riman en vocales.',
        ],
        cosas: [
          ['camino / destino', 'c', '-ino con -ino.'],
          ['luna / fortuna', 'c', '-una con -una.'],
          ['verde / fuente', 'a', 'solo e-e.'],
          ['cielo / fuego', 'a', 'solo e-o.'],
          ['mesa / pared', 'n', 'e-a contra e.'],
          ['corazón / canción', 'c', '-ón con -ón.'],
          ['agua / mano', 'n', 'a-a contra a-o.'],
          ['plata / casa', 'a', 'solo a-a.'],
        ],
      },
      {
        nombre: 'Reconoce la estrofa',
        tipo: 'responde',
        ayuda: [
          ['Redondilla', '8a 8b 8b 8a'],
          ['Romance', '8 – 8a 8 – 8a'],
          ['Cuarteto', '11A 11B 11B 11A'],
          ['Lira', '7a 11B 7a 7b 11B'],
          ['Soneto', '14 versos de 11'],
        ],
        mision: [
          'Pon nombre a cinco estrofas.',
          'Cuenta los versos, mide uno y mira la rima.',
          'Con tres datos se reconoce casi cualquier estrofa.',
        ],
        preguntas: [
          {
            cita: 'Cuatro versos de ocho sílabas que riman abba en consonante.',
            p: '¿Qué es?',
            ops: ['Redondilla', 'Cuarteto', 'Romance'],
            explica: 'El cuarteto es igual, pero de once.',
          },
          {
            cita: '«Que por mayo era, por mayo, / cuando hace la calor, / cuando los trigos encañan / y están los campos en flor…»',
            p: '¿Qué es?',
            ops: ['Romance', 'Lira', 'Soneto'],
            explica: 'Octosílabos con la misma asonancia en los pares: calor, flor.',
          },
          {
            cita: 'Cinco versos: 7a 11B 7a 7b 11B.',
            p: '¿Qué es?',
            ops: ['Lira', 'Quintilla', 'Terceto'],
            explica: 'La usaron Garcilaso, fray Luis de León y san Juan de la Cruz.',
          },
          {
            cita: 'Dos cuartetos y dos tercetos.',
            p: '¿Qué es?',
            ops: ['Soneto', 'Romance', 'Silva'],
            explica: 'Vino de Italia en el siglo XVI.',
          },
          {
            cita: 'Versos de medidas distintas, sin rima, con palabras que se repiten.',
            p: '¿Qué es?',
            ops: ['Verso libre', 'Verso blanco', 'Pareado'],
            explica: 'El verso blanco no rima, pero sí mide siempre lo mismo.',
          },
        ],
      },
    ],
  },
};
