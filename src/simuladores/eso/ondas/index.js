import {
  GRIS,
  CLARO,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  linea,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { suena } from '../../../motor/sonido.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Las ondas',
  curso: '2.º a 4.º',
  texto: 'Cambia amplitud y frecuencia, y mide la longitud de onda.',
  simulador: true,
  cursos: {
    2: [
      'Una onda lleva energía sin llevar materia. En el mar, el corcho sube y baja, pero no avanza con la ola.',
      'La amplitud es la altura de la onda. La frecuencia es cuántas ondas pasan en un segundo, en hercios.',
    ],
    3: [
      'La longitud de onda es la distancia entre dos crestas. Se relaciona con la velocidad: v = λ·f. En el aire, el sonido va a unos 340 m/s.',
      'En el sonido, la frecuencia es el tono: agudo o grave. La amplitud es el volumen.',
    ],
    4: [
      'Las ondas son transversales, si el medio se mueve perpendicular al avance, como en una cuerda, o longitudinales, si se mueve en la misma dirección, como el sonido.',
      'El periodo es el inverso de la frecuencia: T = 1/f. La luz es una onda electromagnética: no necesita un medio y va a 300.000 km/s en el vacío.',
    ],
    mas4: [
      [
        'El espectro',
        'Las ondas de radio, las microondas, los infrarrojos, la luz, los ultravioletas, los rayos X y los gamma son la misma clase de onda con distinta frecuencia.',
      ],
      [
        'Reflexión y refracción',
        'El eco es sonido reflejado. Una pajita en un vaso parece rota porque la luz cambia de dirección al cambiar de medio.',
      ],
    ],
  },
  lab: {
    pestana: 'La onda',
    inicio: { A: 2, f: 1, v: 4, t: 0 },
    muestra: { A: 3 },
    continuo: true,
    mandos: [
      ['A', 'Amplitud', 0.5, 4, 0.5, 'cm'],
      ['f', 'Frecuencia', 0.5, 4, 0.5, 'Hz'],
      ['v', 'Velocidad en la cuerda', 2, 12, 1, 'm/s'],
      { boton: 'Escuchar un tono así', icono: 'pi pi-volume-up', hace: E => suena([E.f * 220], { dura: 1 }) },
    ],
    calcula: E => ({ l: E.v / E.f, T: 1 / E.f }),
    anima(E, dt) {
      E.t += dt * 0.5;
    },
    etiqueta: s => `Onda de ${numero(s.l, 2)} metros de longitud`,
    dibuja(s) {
      const X = x => 60 + x * 84,
        Y = y => 210 - y * 32,
        f = x => s.A * Math.sin(2 * Math.PI * (x / s.l - s.f * s.t)),
        c0 = ((((s.f * s.t + 0.25) % 1) + 1) % 1) * s.l,
        a = c0 < 10 ? c0 : 0,
        b = a + s.l;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        segmento(60, 210, 900, 210, CLARO, 3) +
        serie(11, i => segmento(X(i), 372, X(i), 384, GRIS, 3) + texto(i, X(i), 406, 19, GRIS)) +
        segmento(60, 378, 900, 378, GRIS, 3) +
        texto('metros', 900, 432, 20, GRIS, 'end') +
        linea(
          Array.from({ length: 241 }, (_, i) => [X(i / 24), Y(f(i / 24))]),
          AZUL,
          7,
        ) +
        circ(X(5), Y(f(5)), 13, ROJO) +
        (b <= 10
          ? segmento(X(a), 58, X(b), 58, VERDE, 4) +
            segmento(X(a), 48, X(a), Y(s.A), VERDE, 2.5, { guion: true }) +
            segmento(X(b), 48, X(b), Y(s.A), VERDE, 2.5, { guion: true }) +
            texto(`λ = ${numero(s.l, 2)} m`, (X(a) + X(b)) / 2, 40, 22, VERDE)
          : texto(`λ = ${numero(s.l, 2)} m`, 480, 40, 22, VERDE)) +
        segmento(30, Y(s.A), 30, 210, NARANJA, 5) +
        texto('A', 30, Y(s.A) - 10, 22, NARANJA)
      );
    },
    nota: 'La cuerda se ve a media velocidad. El tono que suena tiene 220 veces la frecuencia elegida, para que se pueda oír.',
    panel: s => ({
      cifra: ['Longitud de onda', `${numero(s.l, 2)} m`],
      datos: [
        ['Frecuencia', `${numero(s.f, 1)} Hz`],
        ['Periodo', `${numero(s.T, 2)} s`],
        ['Amplitud', `${numero(s.A, 1)} cm`],
        ['Velocidad', `${s.v} m/s`],
      ],
      texto: 'El punto rojo sube y baja sin moverse del sitio: la onda lleva energía, no cuerda.',
    }),
    misiones: [
      [
        'Sin tocar la velocidad, haz que la longitud de onda sea de 2 metros.',
        'λ = v : f. La velocidad es 4.',
        'El doble de frecuencia, la mitad de longitud.',
        s => s.v === 4 && s.l === 2,
      ],
      [
        'Haz una onda con un periodo de 2 segundos.',
        'La frecuencia es el inverso.',
        'Media vibración por segundo.',
        s => s.T === 2,
      ],
      [
        'Consigue 3 metros de longitud de onda con 3 Hz o más.',
        'Hace falta más velocidad.',
        'La velocidad depende del medio: en una cuerda más tensa, la onda corre más.',
        s => s.l === 3 && s.f >= 3,
      ],
      [
        'Haz una onda con mucha energía: amplitud y frecuencia máximas.',
        'Los dos mandos de arriba, a tope.',
        'En el sonido sería fuerte y agudo.',
        s => s.A === 4 && s.f === 4,
      ],
    ],
  },
};
