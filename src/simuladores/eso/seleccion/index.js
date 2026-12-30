import { rect, elipse, camino, linea, serie, gira } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const azar = (i, k) => {
  const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

export default {
  titulo: 'Selección natural',
  curso: '4.º',
  texto: 'Cambia el entorno y mira qué color se vuelve más común.',
  simulador: true,
  cursos: {
    4: [
      'En una población hay individuos distintos, y muchas de esas diferencias se heredan. Los que encajan mejor con el entorno sobreviven más y tienen más crías. Con el tiempo, su rasgo se hace más común. Es la selección natural.',
      'Nadie cambia porque quiera ni porque lo necesite. Primero está la variación, que aparece al azar, y después la selección.',
    ],
    mas4: [
      [
        'Las polillas del abedul',
        'En la Inglaterra industrial, el hollín oscureció los troncos y las polillas oscuras pasaron a ser las más comunes. Al limpiarse el aire, volvieron las claras.',
      ],
      [
        'Bacterias resistentes',
        'Un antibiótico mata a las bacterias normales. Si hay alguna resistente, se queda sin competencia.',
      ],
      [
        'Lamarck y Darwin',
        'Lamarck pensaba que se heredaba lo que se conseguía en vida. Darwin y Wallace explicaron la selección natural en 1858.',
      ],
    ],
  },
  lab: {
    pestana: 'La población',
    inicio: { f: 80, o: 10, dif: 40, g: 0, x: 10 },
    muestra: { o: 50, x: 50 },
    mandos: [
      ['f', 'Color del tronco', 0, 100, 10, v => (v < 35 ? 'claro' : v > 65 ? 'oscuro' : 'intermedio')],
      ['dif', 'Cuánto cazan los pájaros', 0, 80, 10, '%'],
      ['o', 'Polillas oscuras al empezar', 0, 100, 5, '%', s => s.g === 0],
      {
        boton: 'Pasar una generación',
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          if (!E.g) E.x = E.o;
          const so = 1 - (E.dif / 100) * (1 - E.f / 100),
            sc = 1 - ((E.dif / 100) * E.f) / 100,
            p = E.x / 100;
          E.x = (100 * p * so) / (p * so + (1 - p) * sc);
          E.g++;
        },
      },
      {
        boton: 'Pasar diez',
        icono: 'pi pi-forward',
        hace: E => {
          if (!E.g) E.x = E.o;
          for (let i = 0; i < 10; i++) {
            const so = 1 - (E.dif / 100) * (1 - E.f / 100),
              sc = 1 - ((E.dif / 100) * E.f) / 100,
              p = E.x / 100;
            E.x = (100 * p * so) / (p * so + (1 - p) * sc);
            E.g++;
          }
        },
      },
    ],
    calcula: E => ({ v: E.g ? E.x : E.o }),
    etiqueta: s => `Generación ${s.g}: ${numero(s.v, 0)} % de polillas oscuras`,
    dibuja(s) {
      const L = Math.round(88 - s.f * 0.62),
        fondo = `hsl(35 14% ${L}%)`;
      return (
        rect(0, 0, 960, 480, fondo) +
        serie(14, i =>
          linea(
            [
              [i * 72 + 20, 0],
              [i * 72 + 34 + 10 * Math.sin(i), 240],
              [i * 72 + 14, 480],
            ],
            `hsl(35 14% ${L - 7}%)`,
            5,
          ),
        ) +
        serie(40, i => {
          const x = 70 + (i % 10) * 90 + azar(i, 1) * 26,
            y = 60 + Math.floor(i / 10) * 112 + azar(i, 2) * 30,
            c = azar(i, 3) * 100 < s.v ? '#44403c' : '#e7e5e4';
          return gira(
            azar(i, 4) * 60 - 30,
            x,
            y,
            camino(`M${x} ${y}q-34 -26 -30 12q14 14 30 4q16 10 30 -4q4 -38 -30 -12z`, c, { trazo: '#78716c', g: 1.5 }) +
              elipse(x, y + 4, 4, 13, c, { trazo: '#78716c', g: 1.5 }),
          );
        })
      );
    },
    nota: 'Los pájaros cazan sobre todo a las que se ven. Se dibujan 40 polillas de una población muy grande.',
    dice: s =>
      s.dif === 0
        ? 'Si nadie las caza, la mezcla no cambia.'
        : `Generación ${s.g}: ${numero(s.v, 0)} % de polillas oscuras.`,
    panel: s => ({
      cifra: ['Oscuras', `${numero(s.v, 1)} %`],
      datos: [
        ['Generación', s.g],
        ['Claras', `${numero(100 - s.v, 1)} %`],
      ],
      texto: 'Ninguna polilla cambia de color. Cambia cuántas hay de cada una.',
    }),
    misiones: [
      [
        'Ensucia el tronco y haz que más de la mitad sean oscuras.',
        'Pon el tronco oscuro y deja pasar generaciones.',
        'Las que no se ven sobreviven más y dejan más crías.',
        s => s.v > 50 && s.g > 0,
      ],
      [
        'Ahora limpia el aire: consigue que, después de 20 generaciones o más, queden menos del 5 % de oscuras.',
        'Pon el tronco claro.',
        'La ventaja depende del entorno. No hay un color mejor siempre.',
        s => s.g >= 20 && s.v < 5 && s.v > 0,
      ],
      [
        'Deja pasar 10 generaciones con pájaros cazando sin que cambie la mezcla.',
        '¿Y si las dos se ven igual de bien?',
        'Con un tronco intermedio, ninguna tiene ventaja.',
        s => s.g >= 10 && s.dif > 0 && s.o > 0 && s.o < 100 && Math.abs(s.v - s.o) < 0.5,
      ],
      [
        'Empieza sin ninguna polilla oscura, con tronco oscuro, y pasa 10 generaciones.',
        'Mira si aparecen porque les harían falta.',
        'No aparecen por necesidad: sin variación, la selección no tiene qué elegir.',
        s => s.o === 0 && s.g >= 10 && s.f > 65 && s.v === 0,
      ],
    ],
  },
};
