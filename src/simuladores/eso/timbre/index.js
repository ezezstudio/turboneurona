import { COLORES, rect, linea, texto, segmento } from '../../../motor/trazos.js';
import { suena } from '../../../motor/sonido.js';

const H = [1, 2, 3, 4, 5, 6],
  P = {
    puro: [100, 0, 0, 0, 0, 0],
    cla: [100, 5, 75, 5, 50, 5],
    tro: [70, 90, 100, 80, 60, 45],
    fla: [100, 35, 10, 5, 0, 0],
  };

export default {
  titulo: 'El timbre y los armónicos',
  curso: '3.º y 4.º',
  texto: 'Mezcla armónicos y descubre por qué suenan distinto.',
  simulador: true,
  cursos: {
    3: [
      'Un sonido tiene altura, intensidad, duración y timbre. El timbre es lo que distingue una flauta de un violín cuando tocan la misma nota.',
      'Casi ningún sonido es puro. Junto a la nota principal suenan otras más agudas y débiles: los armónicos. Su mezcla decide el timbre.',
    ],
    4: [
      'Los armónicos tienen frecuencias que son múltiplos de la fundamental: 220, 440, 660, 880 hercios…',
      'Un sintetizador puede fabricar timbres sumando ondas: es la síntesis aditiva. La forma de la onda cambia, pero su periodo no.',
    ],
    mas4: [
      [
        'El clarinete',
        'En su registro grave casi no tiene armónicos pares, porque su tubo está cerrado por un extremo. De ahí su sonido hueco.',
      ],
      [
        'El ataque también cuenta',
        'El principio del sonido ayuda mucho a reconocer un instrumento. Si se borra, un piano cuesta de adivinar.',
      ],
    ],
  },
  lab: {
    pestana: 'La mezcla',
    inicio: { f: 220, a1: 100, a2: 0, a3: 0, a4: 0, a5: 0, a6: 0, oye: 0 },
    muestra: { a2: 50, a3: 70, a4: 20 },
    mandos: [
      {
        boton: 'Escuchar',
        icono: 'pi pi-volume-up',
        principal: true,
        no: s => !s.sum,
        hace: E => {
          suena([E.f], { dura: 1.3, armonicos: H.map(i => E[`a${i}`] / 100) });
          E.oye++;
        },
      },
      {
        id: 'f',
        nombre: 'Nota',
        opciones: [
          [110, 'La grave, 110 Hz'],
          [220, 'La, 220 Hz'],
          [440, 'La, 440 Hz'],
        ],
      },
      ...H.map(i => [`a${i}`, i === 1 ? 'Fundamental' : `Armónico ${i}`, 0, 100, 5, '%']),
      {
        boton: 'Parecido a un clarinete',
        icono: 'pi pi-sliders-h',
        hace: E =>
          P.cla.forEach((v, i) => {
            E[`a${i + 1}`] = v;
          }),
      },
      {
        boton: 'Parecido a una trompeta',
        icono: 'pi pi-sliders-h',
        hace: E =>
          P.tro.forEach((v, i) => {
            E[`a${i + 1}`] = v;
          }),
      },
      {
        boton: 'Parecido a una flauta',
        icono: 'pi pi-sliders-h',
        hace: E =>
          P.fla.forEach((v, i) => {
            E[`a${i + 1}`] = v;
          }),
      },
    ],
    calcula(E) {
      const a = H.map(i => E[`a${i}`] / 100);
      return {
        am: a,
        sum: a.reduce((x, y) => x + y, 0),
        imp: a[1] + a[3] + a[5] === 0 && a[2] > 0 && a[4] > 0 && a[0] > 0,
      };
    },
    etiqueta: s => `Onda de ${s.f} hercios con ${s.am.filter(Boolean).length} componentes`,
    dibuja(s) {
      const Fn = x => s.am.reduce((t, a, i) => t + a * Math.sin((i + 1) * x * 2 * Math.PI), 0),
        M = Math.max(0.01, ...Array.from({ length: 100 }, (_, i) => Math.abs(Fn(i / 100)))),
        n = s.f / 110;
      return (
        rect(0, 0, 960, 480, '#0f172a') +
        segmento(30, 150, 930, 150, '#334155', 2) +
        (s.sum
          ? linea(
              Array.from({ length: 451 }, (_, i) => [30 + i * 2, 150 - (105 * Fn((i / 450) * 2 * n)) / M]),
              '#fde047',
              5,
            )
          : '') +
        s.am
          .map(
            (a, i) =>
              rect(90 + i * 140, 440 - a * 130, 80, a * 130, COLORES[i], { r: 4 }) +
              texto(`${s.f * (i + 1)} Hz`, 130 + i * 140, 466, 20, '#e2e8f0'),
          )
          .join('')
      );
    },
    nota: 'Arriba, la forma de la onda. Abajo, cuánto hay de cada armónico. Son imitaciones sencillas: un instrumento de verdad tiene muchos más.',
    panel: s => ({
      lema: s.sum === s.am[0] ? 'Sonido puro' : 'Sonido con armónicos',
      datos: [
        ['Frecuencia', `${s.f} Hz`],
        ['Armónicos que suenan', s.am.slice(1).filter(Boolean).length],
      ],
      texto: 'Cambia los armónicos: la nota es la misma, pero el sonido es otro.',
    }),
    misiones: [
      [
        'Escucha el sonido puro.',
        'Solo la fundamental.',
        'Suena a diapasón: limpio y algo soso.',
        s => s.oye > 0 && s.a1 > 0 && s.sum === s.am[0],
      ],
      [
        'Haz un sonido solo con la fundamental y los armónicos impares 3 y 5.',
        'Deja a cero el 2, el 4 y el 6.',
        'Suena hueco, como un clarinete.',
        s => s.imp,
      ],
      [
        'Consigue un sonido brillante, con los seis componentes al 50 % o más.',
        'Cuantos más agudos, más brillo.',
        'La trompeta tiene muchos armónicos fuertes.',
        s => s.am.every(a => a >= 0.5),
      ],
      [
        'Quita la fundamental y deja al menos los armónicos 2, 3 y 4. Escúchalo.',
        'Pon la primera barra a cero.',
        'Tu cerebro sigue oyendo la nota grave: se la inventa. Así «suenan» los graves en un altavoz pequeño.',
        s => !s.a1 && s.a2 && s.a3 && s.a4 && s.oye > 0,
      ],
    ],
  },
};
