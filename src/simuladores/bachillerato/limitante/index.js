import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, flecha } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const RE = {
  agua: ['2 H₂ + O₂ → 2 H₂O', ['H₂', 2, 2], ['O₂', 1, 32], ['H₂O', 2, 18]],
  amo: ['N₂ + 3 H₂ → 2 NH₃', ['N₂', 1, 28], ['H₂', 3, 2], ['NH₃', 2, 17]],
  oxi: ['4 Fe + 3 O₂ → 2 Fe₂O₃', ['Fe', 4, 56], ['O₂', 3, 32], ['Fe₂O₃', 2, 160]],
};

export default {
  titulo: 'El reactivo limitante',
  curso: '1.º',
  texto: 'Mezcla cantidades y averigua qué se acaba antes.',
  simulador: true,
  cursos: {
    1: [
      'Los coeficientes de una reacción dicen la proporción en moles. Si no mezclas esa proporción exacta, un reactivo se acaba antes: es el limitante. El otro sobra: está en exceso.',
      'Para encontrarlo, divide los moles de cada uno entre su coeficiente. El menor manda, y con él se calcula el producto.',
      'El rendimiento compara lo que se obtiene de verdad con lo que diría la teoría. La pureza, qué parte de la muestra es el reactivo.',
    ],
    mas1: [
      [
        'El truco del bocadillo',
        'Con 10 panes y 6 lonchas, y un pan y una loncha por bocadillo, salen 6. Limita el jamón.',
      ],
      ['Por qué se usa exceso', 'En la industria se echa de más el reactivo barato para aprovechar entero el caro.'],
      [
        'Átomos que se pierden',
        'La economía atómica mide qué parte de los átomos acaba en el producto que interesa. Es una idea de la química sostenible.',
      ],
    ],
  },
  lab: {
    pestana: 'La mezcla',
    inicio: { q: 'agua', a: 4, b: 4, r: 100, f: 0, va: false },
    muestra: { a: 6, b: 2, f: 0.6 },
    titular: {
      id: 'q',
      nombre: 'Reacción',
      opciones: [
        ['agua', 'Agua'],
        ['amo', 'Amoniaco'],
        ['oxi', 'Óxido de hierro'],
      ],
    },
    mandos: [
      ['a', 'Moles del primero', 0, 12, 0.5, 'mol'],
      ['b', 'Moles del segundo', 0, 12, 0.5, 'mol'],
      ['r', 'Rendimiento', 10, 100, 5, '%'],
      {
        boton: 'Reaccionar',
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          E.f = 0;
          E.va = true;
        },
      },
    ],
    anima(E, dt) {
      if (E.va) {
        E.f = Math.min(1, E.f + dt * 0.5);
        if (E.f === 1) E.va = false;
      }
    },
    calcula(E) {
      const [, A, B, P] = RE[E.q],
        x = Math.min(E.a / A[1], E.b / B[1]),
        y = (x * E.r) / 100,
        lim = !x
          ? 'falta un reactivo'
          : Math.abs(E.a / A[1] - E.b / B[1]) < 1e-9
            ? 'ninguno'
            : E.a / A[1] < E.b / B[1]
              ? A[0]
              : B[0];
      return { A, B, P, xx: x, y, lim, p: y * P[1], g: y * P[1] * P[2], sa: E.a - x * A[1], sb: E.b - x * B[1] };
    },
    etiqueta: s => `Limita ${s.lim}; se forman ${numero(s.p, 2)} moles de ${s.P[0]}`,
    dibuja(s) {
      const f = s.f,
        na = s.a - s.y * s.A[1] * f,
        nb = s.b - s.y * s.B[1] * f,
        np = s.p * f,
        col = (x, n, t, c, max) =>
          rect(x, 100, 150, 280, '#fff', { trazo: GRIS, g: 3 }) +
          rect(x, 380 - (280 * n) / 12, 150, (280 * n) / 12, c) +
          rect(x, 380 - (280 * max) / 12, 150, (280 * max) / 12, 'none', { trazo: c, guion: true }) +
          texto(t, x + 75, 420, 30, c) +
          texto(`${numero(n, 2)} mol`, x + 75, 456, 23);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto(RE[s.q][0], 480, 56, 38) +
        col(50, na, s.A[0], AZUL, s.a) +
        texto('+', 232, 260, 46) +
        col(264, nb, s.B[0], NARANJA, s.b) +
        flecha(436, 245, 508, 245, TINTA, 6) +
        col(530, np, s.P[0], VERDE, s.p) +
        texto('Limita', 820, 150, 24, GRIS) +
        (s.lim.length > 7
          ? texto('falta', 820, 188, 28, ROJO) + texto('un reactivo', 820, 220, 28, ROJO)
          : texto(s.lim, 820, 200, 42, ROJO)) +
        texto('Producto', 820, 290, 24, GRIS) +
        texto(`${numero(s.g, 1)} g`, 820, 336, 38, VERDE)
      );
    },
    nota: 'Masas atómicas redondeadas: H 1, N 14, O 16, Fe 56.',
    panel: s => ({
      cifra: ['Se forman', `${numero(s.g, 1)} g de ${s.P[0]}`],
      datos: [
        [`${s.A[0]}: moles entre ${s.A[1]}`, numero(s.a / s.A[1], 2)],
        [`${s.B[0]}: moles entre ${s.B[1]}`, numero(s.b / s.B[1], 2)],
        ['Limitante', s.lim],
      ],
      texto:
        s.r < 100
          ? `La teoría daría ${numero((s.g / s.r) * 100, 1)} g. Con menos rendimiento, parte de los reactivos no reacciona.`
          : 'El cociente más pequeño señala al limitante.',
    }),
    misiones: [
      [
        'En la síntesis del agua, mezcla las cantidades justas para que no sobre nada.',
        'El doble de moles de hidrógeno que de oxígeno.',
        'Proporción estequiométrica: 2 a 1.',
        s => s.q === 'agua' && s.lim === 'ninguno',
      ],
      [
        'En el amoniaco, haz que limite el hidrógeno aunque haya el doble de moles que de nitrógeno.',
        'Hacen falta tres por cada uno.',
        'Tener más moles no libra de ser el limitante.',
        s => s.q === 'amo' && s.a > 0 && s.b === 2 * s.a,
      ],
      [
        'Prepara 320 gramos de óxido de hierro con un rendimiento del 100 %.',
        '320 g son 2 moles.',
        'Hacen falta al menos 4 moles de hierro y 3 de oxígeno.',
        s => s.q === 'oxi' && s.r === 100 && Math.abs(s.g - 320) < 0.01,
      ],
      [
        'Con un rendimiento del 50 %, consigue 54 gramos de agua.',
        'Son 3 moles. Pero solo sale la mitad de lo teórico.',
        'Hay que preparar como para 6 moles.',
        s => s.q === 'agua' && s.r === 50 && Math.abs(s.g - 54) < 0.01,
      ],
    ],
  },
};
