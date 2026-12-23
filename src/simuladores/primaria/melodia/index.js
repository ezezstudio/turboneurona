import {
  TINTA,
  GRIS,
  AZUL,
  COLORES,
  rect,
  elipse,
  camino,
  texto,
  serie,
  gira,
  segmento,
} from '../../../motor/trazos.js';
import { suena, calla, frecuencia } from '../../../motor/sonido.js';

const N = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do agudo'],
  S = [0, 2, 4, 5, 7, 9, 11, 12],
  X = i => 200 + i * 95,
  Y = n => 350 - n * 25;

export default {
  titulo: 'Escribe una melodía',
  curso: '3.º a 6.º',
  texto: 'Pon notas en el pentagrama y escúchalas.',
  cursos: {
    3: [
      'La música se escribe en cinco líneas: el pentagrama. Cuanto más arriba está una nota, más aguda suena.',
      'Las siete notas son do, re, mi, fa, sol, la y si.',
    ],
    4: [
      'Al principio del pentagrama va una clave. La de sol empieza en la segunda línea, contando desde abajo, y dice que ahí está el sol.',
      'Las notas van en las líneas y en los espacios, una detrás de otra.',
    ],
    5: [
      'Una melodía es una fila de notas con sentido. Puede moverse de una nota a la siguiente o dar saltos.',
      'Si acaba en do, suena a final. Si acaba en si, parece que falta algo.',
    ],
    6: [
      'La distancia entre dos notas se llama intervalo. De do a sol hay una quinta: do, re, mi, fa, sol.',
      'Entre mi y fa, y entre si y do, hay medio tono. Entre las demás hay un tono entero.',
    ],
    mas5: [
      ['Pregunta y respuesta', 'Muchas canciones tienen dos partes: la primera queda abierta y la segunda la cierra.'],
    ],
    mas6: [['La octava', 'El do agudo vibra el doble de rápido que el do de abajo. Por eso suenan tan parecidos.']],
  },
  lab: {
    pestana: 'Las notas',
    inicio: { n: [0, 0, 4, 4, 5, 5, 4, -1], i: 7, v: 0, oida: 0 },
    mandos: [
      ['i', 'Hueco', 0, 7, 1, v => `el ${v + 1}.º`],
      ['v', 'Nota', 0, 8, 1, v => (v ? N[v - 1] : 'silencio')],
      {
        boton: 'Poner la nota',
        icono: 'pi pi-plus',
        hace: E => {
          E.n = E.n.map((x, k) => (k === E.i ? E.v - 1 : x));
        },
      },
      {
        boton: 'Escuchar',
        icono: 'pi pi-volume-up',
        principal: true,
        hace: E => {
          calla();
          E.n.forEach((x, k) => {
            if (x >= 0) suena([frecuencia(S[x])], { dura: 0.42, retraso: k * 0.45 });
          });
          E.oida++;
        },
      },
      {
        boton: 'Borrar la melodía',
        icono: 'pi pi-trash',
        hace: E => {
          E.n = Array(8).fill(-1);
        },
      },
    ],
    calcula: ({ n }) => {
      const t = n.filter(x => x >= 0);
      return {
        t,
        sube: t.length === 8 && t.every((x, i) => !i || x > t[i - 1]),
        salto: Math.max(0, ...t.slice(1).map((x, i) => Math.abs(x - t[i]))),
      };
    },
    pulsa(E, x, y) {
      const i = Math.round((x - 200) / 95),
        v = Math.round((350 - y) / 25);
      if (i >= 0 && i < 8 && v >= -1 && v <= 8) {
        const w = Math.max(0, Math.min(7, v));
        E.i = i;
        E.n = E.n.map((a, k) => (k === i ? (a === w ? -1 : w) : a));
        E.v = E.n[i] + 1;
        if (E.n[i] >= 0) suena([frecuencia(S[w])]);
      }
    },
    etiqueta: s => `Pentagrama con ${s.t.length} notas: ${s.t.map(x => N[x]).join(', ')}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#fffbeb') +
      serie(5, i => segmento(50, 300 - i * 50 + 0, 930, 300 - i * 50, TINTA, 3)) +
      camino(
        'M96 372C76 372 70 350 88 346M100 360L82 120C80 70 118 66 116 112C114 160 50 190 50 250C50 306 132 310 134 256C134 212 78 212 80 252C82 272 96 276 104 270',
        'none',
        { trazo: TINTA, g: 7 },
      ) +
      rect(X(s.i) - 40, 40, 80, 400, AZUL, { op: 0.08 }) +
      s.n
        .map((x, i) =>
          x < 0
            ? texto('·', X(i), 210, 40, GRIS)
            : (x === 0 ? segmento(X(i) - 34, 350, X(i) + 34, 350, TINTA, 3) : '') +
              gira(-18, X(i), Y(x), elipse(X(i), Y(x), 24, 17, COLORES[x % 8])) +
              (x < 6
                ? segmento(X(i) + 21, Y(x) - 6, X(i) + 21, Y(x) - 110, COLORES[x % 8], 5)
                : segmento(X(i) - 21, Y(x) + 6, X(i) - 21, Y(x) + 110, COLORES[x % 8], 5)) +
              texto(x === 7 ? 'do' : N[x], X(i), 430, 24, COLORES[x % 8]),
        )
        .join(''),
    nota: 'Toca el pentagrama para poner una nota. Tócala otra vez para quitarla.',
    panel: s => ({
      lema: s.t.length ? s.t.map(x => N[x]).join(' ') : 'Silencio',
      datos: [
        ['Notas', s.t.length],
        ['Salto más grande', s.salto ? `${s.salto} ${s.salto === 1 ? 'paso' : 'pasos'}` : 'ninguno'],
        ['Acaba en', s.t.length ? N[s.t.at(-1)] : '—'],
      ],
    }),
    misiones: [
      [
        'Escucha la melodía que ya está escrita.',
        'Pulsa «Escuchar».',
        '¿La conoces? Es el principio de «Estrellita, ¿dónde estás?».',
        s => s.oida > 0 && s.t.join() === '0,0,4,4,5,5,4',
      ],
      [
        'Pon una nota en el último hueco para que acabe en do.',
        'El do de abajo va debajo del pentagrama, con su rayita.',
        'Acabar en do da sensación de final.',
        s => s.n[7] === 0 || s.n[7] === 7,
      ],
      [
        'Escribe la escala entera: ocho notas que suben de una en una.',
        'Empieza por el do de abajo y no te saltes ninguna.',
        'Do, re, mi, fa, sol, la, si y otra vez do.',
        s => s.sube,
      ],
      [
        'Escribe una melodía de 5 notas o más sin ningún salto: solo de una nota a su vecina, sin repetir.',
        'Después de sol puedes ir a fa o a la.',
        'Las melodías por pasos son las más fáciles de cantar.',
        s => s.t.length >= 5 && s.salto === 1 && s.t.every((x, i) => !i || x !== s.t[i - 1]) && !s.sube,
      ],
    ],
  },
};
