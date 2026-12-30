import { AZUL, GRIS, MORADO, NARANJA, grafica, rect, texto } from '../motor/trazos.js';
import { numero } from '../motor/lienzo.js';

export default {
  entrada:
    'Las actividades de ciencias y economía llevan el modelo completo, con sus ecuaciones. Sirven para comprobar lo que has calculado, para ver qué hace cada parámetro y para encontrar dónde deja de valer el modelo.',
  prueba: {
    titulo: 'Pruébalo aquí',
    texto:
      'Una desintegración: N = N₀ · e^(−λt). Calcula primero cuánto tarda en quedar la mitad y compruébalo después.',
    inicio: { N0: 80, k: 0.2 },
    mandos: [
      ['N0', 'Cantidad inicial, N₀', 20, 100, 10, ''],
      ['k', 'Constante, λ', 0.05, 0.5, 0.05, 'por hora'],
    ],
    calcula: ({ k }) => ({ mitad: Math.LN2 / k }),
    etiqueta: s => `Curva exponencial que empieza en ${s.N0} y se queda en la mitad a las ${numero(s.mitad, 1)} horas`,
    dibuja: s =>
      rect(0, 0, 960, 430, '#f8fafc') +
      grafica({
        x: 90,
        y: 50,
        w: 560,
        h: 310,
        ejeX: [0, 20, 5, 't (h)'],
        ejeY: [0, 100, 20, 'N'],
        curvas: [
          { f: t => s.N0 * Math.exp(-s.k * t) },
          { f: t => s.N0 - s.N0 * s.k * t, color: GRIS, guion: true, g: 3 },
        ],
        puntos: [[s.mitad, s.N0 / 2, NARANJA]],
      }) +
      texto('t½ = ln 2 : λ', 805, 130, 24, AZUL) +
      texto(`${numero(s.mitad, 1)} h`, 805, 190, 42, NARANJA) +
      texto('tangente en t = 0', 805, 290, 20, GRIS) +
      texto(`corta en 1 : λ = ${numero(1 / s.k, 1)} h`, 805, 320, 20, MORADO),
    dice: () =>
      'Cambia N₀: el punto naranja sube o baja, pero no se mueve en el tiempo. El tiempo que tarda en quedar la mitad no depende de la cantidad.',
  },
  pasos: [
    [
      'Empieza por las hipótesis',
      'Antes de mover nada, lee la nota que hay debajo del dibujo y la explicación. Ahí está qué se supone y qué se desprecia: gas ideal, sin rozamiento, población constante…',
    ],
    [
      'Predice con la ecuación',
      'Resuelve un caso a mano, con unidades. Pon después esos valores y compara. Si no coincide, busca primero un error de unidades o de signo.',
    ],
    [
      'Estudia cada parámetro',
      'Varía uno y deja fijos los demás. Fíjate en la forma de la curva, no solo en el número: pendiente, máximos, asíntotas y cortes.',
    ],
    [
      'Ve a los extremos',
      'Lleva los mandos al mínimo y al máximo. Los casos límite dicen si has entendido la fórmula y enseñan dónde falla el modelo.',
    ],
    [
      'Resuelve las misiones con argumentos',
      'Muchas tienen una solución que se puede calcular. Hallarla antes de mover los mandos es un buen ejercicio de examen.',
    ],
  ],
  apartados: [
    [
      'En letras, arte y sociales',
      'Los talleres piden analizar textos, fechar, comparar obras o decidir como lo harían los protagonistas. Después de cada respuesta se explica el motivo: léelo también cuando aciertes.',
      'Las simulaciones históricas y económicas reducen procesos complejos a unas pocas variables. Son un punto de partida para discutir, no una reconstrucción.',
    ],
    [
      'Para preparar la prueba de acceso',
      'Usa los mandos para generar problemas: elige unos valores, tapa el resultado, resuélvelo y comprueba.',
      'Acostúmbrate a justificar con una frase por qué la gráfica tiene esa forma. Es lo que se suele pedir.',
    ],
    [
      'Precisión',
      'Los resultados se muestran redondeados. Si en tu cálculo sale 3,47 y aquí 3,5, es lo mismo.',
      'Los datos reales están redondeados y tienen su fecha. Para un trabajo, cita la fuente original y no esta web.',
    ],
    [
      'Para profesores',
      'Cada página tiene su dirección, con el curso incluido, y se puede enlazar desde el aula virtual.',
      'Funciona bien al revés: enseña una gráfica ya terminada y pide qué parámetros la han producido.',
    ],
  ],
};
