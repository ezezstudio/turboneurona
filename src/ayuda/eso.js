import { AZUL, NARANJA, ROJO, grafica, rect, texto } from '../motor/trazos.js';
import { numero } from '../motor/lienzo.js';

export default {
  entrada:
    'Cada simulador es un pequeño laboratorio: cambias una cosa, mides otra y buscas la ley que las une. En las actividades, como las de Lengua o Historia, ordenas, clasificas y decides. Aquí tienes cómo sacarle partido para entender un tema y para preparar un examen.',
  prueba: {
    titulo: 'Pruébalo aquí',
    texto: 'Un circuito con una pila y una resistencia. Deja fija una de las dos cosas y cambia la otra.',
    inicio: { V: 6, R: 3 },
    mandos: [
      ['V', 'Voltaje', 0, 12, 1, 'V'],
      ['R', 'Resistencia', 1, 12, 1, 'Ω'],
    ],
    calcula: ({ V, R }) => ({ I: V / R }),
    etiqueta: s =>
      `Gráfica de la intensidad según el voltaje. Con ${s.V} voltios y ${s.R} ohmios pasan ${numero(s.I, 2)} amperios`,
    dibuja: s =>
      rect(0, 0, 960, 430, '#f8fafc') +
      grafica({
        x: 90,
        y: 50,
        w: 520,
        h: 310,
        ejeX: [0, 12, 2, 'voltaje (V)'],
        ejeY: [0, 12, 2, 'intensidad (A)'],
        curvas: [{ f: V => V / s.R }],
        puntos: [[s.V, s.I, ROJO]],
      }) +
      texto('I = V : R', 790, 130, 26, AZUL) +
      texto(`${s.V} V : ${s.R} Ω`, 790, 200, 26) +
      texto(`${numero(s.I, 2)} A`, 790, 270, 44, NARANJA),
    dice: s =>
      s.R === 1
        ? 'Con 1 Ω, los amperios y los voltios son el mismo número.'
        : 'Al cambiar el voltaje, el punto se mueve por la recta. Al cambiar la resistencia, cambia la recta.',
  },
  pasos: [
    [
      'Hazte una pregunta',
      'Mejor «¿qué pasa con la intensidad si doblo la resistencia?» que «a ver qué hace esto». Apunta lo que esperas antes de tocar.',
    ],
    [
      'Cambia una sola cosa',
      'Si mueves dos mandos a la vez, no sabrás cuál ha tenido la culpa. Deja los demás quietos.',
    ],
    [
      'Mide y apunta',
      'Los datos están junto al dibujo, o debajo si usas un móvil, con sus unidades. Tres o cuatro medidas bien repartidas suelen bastar para ver si crece, baja o se queda igual.',
    ],
    [
      'Busca la ley',
      '¿Al doblar una cosa se dobla la otra? ¿Se divide entre dos? Compruébalo con la gráfica y con la fórmula de «Explicación».',
    ],
    [
      'Ponte a prueba con las misiones',
      'Piden conseguir un resultado concreto. Intenta calcularlo antes con lápiz y papel, y usa el simulador para comprobarlo.',
    ],
  ],
  apartados: [
    [
      'Dos tipos de página',
      'Los laboratorios tienen un dibujo o una gráfica con mandos. Son la mayoría en ciencias, matemáticas y tecnología.',
      'Los talleres tienen varias actividades cortas: ordenar, clasificar, analizar un texto, señalar en un mapa o tomar decisiones. Son la mayoría en lengua, historia e inglés. Una marca indica las que ya has terminado.',
    ],
    [
      'Para preparar un examen',
      'Lee la explicación de tu curso, ciérrala y explica el tema en voz alta mientras mueves el simulador. Donde te atasques, ahí tienes que repasar.',
      'Los títulos que empiezan más abajo en «Explicación» amplían el tema. No siempre entran: pregunta en clase.',
    ],
    [
      'Lo que un simulador no te dice',
      'Son modelos: quitan cosas, como el rozamiento, para que se vea la idea. La nota que hay debajo del dibujo dice qué se ha simplificado.',
      'No sustituye a una práctica de verdad, en la que las medidas nunca salen perfectas.',
    ],
    [
      'Para profesores',
      'Cada página, materia y nivel tiene su dirección, y el curso elegido va en ella: se puede enlazar desde el aula virtual.',
      'Las misiones sirven de guion para una sesión. Para evaluar, pide las medidas y la conclusión, no solo la misión hecha.',
    ],
  ],
};
