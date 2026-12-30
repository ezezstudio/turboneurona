import { TINTA, GRIS, AZUL, VERDE, rect, circ, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const eq = (n, h, y, V, T) => {
  const Kc = 0.5 * Math.exp((92400 / 8.314) * (1 / T - 1 / 673));
  let a = -y / 2,
    b = Math.min(n, h / 3);
  const Q = x => ((y + 2 * x) / V) ** 2 / ((n - x) / V) / ((h - 3 * x) / V) ** 3;
  for (let i = 0; i < 80; i++) {
    const m = (a + b) / 2;
    if (Q(m) < Kc) a = m;
    else b = m;
  }
  return [(a + b) / 2, Kc, n > 0 && h > 0 ? Q(0) : Infinity];
};

export default {
  titulo: 'Equilibrio químico',
  curso: '2.º',
  texto: 'Altera un equilibrio y mira hacia dónde se mueve.',
  simulador: true,
  cursos: {
    2: [
      'En un equilibrio, las dos reacciones, la directa y la inversa, siguen ocurriendo a la misma velocidad. Las cantidades ya no cambian, pero nada se ha parado.',
      'La constante Kc = [NH₃]² : ([N₂]·[H₂]³) solo depende de la temperatura. Si el cociente Q es menor que Kc, la reacción avanza hacia los productos; si es mayor, retrocede.',
      'El principio de Le Chatelier dice que, si se altera un equilibrio, el sistema se mueve en el sentido que compensa el cambio.',
    ],
    mas2: [
      [
        'El proceso Haber-Bosch',
        'N₂ + 3 H₂ ⇌ 2 NH₃ es exotérmica. En frío habría más amoniaco, pero sería lentísima. Se trabaja a unos 450 °C, con 200 atmósferas y hierro como catalizador.',
      ],
      [
        'Medio mundo come de él',
        'Con ese amoniaco se fabrican los abonos. Se calcula que cerca de la mitad del nitrógeno de tu cuerpo ha pasado por ahí.',
      ],
      ['El catalizador', 'No mueve el equilibrio: solo hace que se llegue antes.'],
    ],
  },
  lab: {
    pestana: 'El reactor',
    inicio: { n: 1, h: 3, y: 0, V: 10, T: 673, u: [] },
    muestra: { V: 3 },
    mandos: [
      ['T', 'Temperatura', 473, 873, 10, 'K'],
      ['V', 'Volumen', 1, 30, 1, 'L'],
      {
        boton: 'Añadir N₂',
        icono: 'pi pi-plus',
        hace: E => {
          E.n = Math.min(12, E.n + 1);
        },
      },
      {
        boton: 'Añadir H₂',
        icono: 'pi pi-plus',
        hace: E => {
          E.h = Math.min(20, E.h + 1);
        },
      },
      {
        boton: 'Retirar el NH₃',
        icono: 'pi pi-minus',
        hace(E) {
          const [x] = eq(E.n, E.h, E.y, E.V, E.T);
          E.n -= x;
          E.h -= 3 * x;
          E.y = 0;
          E.u = [...E.u, 'q'].slice(-20);
        },
      },
    ],
    calcula(E) {
      const [x, K, Q] = eq(E.n, E.h, E.y, E.V, E.T),
        N = E.n - x,
        H = E.h - 3 * x,
        Y = Math.max(0, E.y + 2 * x),
        t = N + H + Y;
      return { N, H, Y, Kc: K, Q, tot: t, P: (t * 0.082 * E.T) / E.V, r: (Y / t) * 100 };
    },
    etiqueta: s => `En el equilibrio hay un ${numero(s.r, 0)} % de amoniaco`,
    dibuja(s) {
      const m = Math.max(4, s.N, s.H, s.Y),
        w = 90 + s.V * 9,
        b = (x, v, t, c) =>
          rect(x, 380 - (v / m) * 250, 80, (v / m) * 250, c) +
          texto(numero(v, 2), x + 40, 368 - (v / m) * 250, 23, c) +
          texto(t, x + 40, 416, 27, c),
        tot = s.N + s.H + s.Y,
        pt = (n, o, c) =>
          serie(Math.min(60, Math.round(n * 7)), i =>
            circ(
              50 + (((i * 97 + o * 31) % 100) / 100) * (w - 24),
              122 + (((i * 61 + o * 47) % 100) / 100) * 250,
              6,
              c,
            ),
          );
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto('N₂ + 3 H₂ ⇌ 2 NH₃ + calor', 480, 48, 34) +
        rect(36, 106, w, 280, '#fff', { trazo: TINTA, g: 5 }) +
        pt(s.N, 1, AZUL) +
        pt(s.H, 2, '#f472b6') +
        pt(s.Y, 3, VERDE) +
        texto(`${s.V} L, ${numero(s.P, 1)} atm`, 40, 430, 23, TINTA, 'start') +
        segmento(440, 380, 740, 380, GRIS, 3) +
        b(450, s.N, 'N₂', AZUL) +
        b(550, s.H, 'H₂', '#db2777') +
        b(650, s.Y, 'NH₃', VERDE) +
        texto('amoniaco', 850, 150, 22, GRIS) +
        texto(`${numero(s.r, 0)} %`, 850, 204, 48, VERDE) +
        texto('Kc', 850, 290, 22, GRIS) +
        texto(numero(s.Kc, s.Kc < 1 ? 3 : 1), 850, 330, 34)
      );
    },
    nota: 'Se dibuja ya el equilibrio nuevo. Modelo de gases ideales, con Kc = 0,5 a 673 K y ΔH = −92,4 kJ. Las barras son moles.',
    panel: s => ({
      datos: [
        ['Kc a esta temperatura', numero(s.Kc, 3)],
        ['Presión', `${numero(s.P, 1)} atm`],
        ['Moles en total', numero(s.tot, 2)],
      ],
      texto: 'Hay 4 moles de gas a la izquierda y 2 a la derecha.',
    }),
    misiones: [
      [
        'Consigue más amoniaco sin tocar la temperatura ni añadir nada: que pase del 25 %.',
        'A la derecha hay menos moles de gas.',
        'Al apretar, el sistema se mueve hacia donde hay menos moles.',
        s => s.T === 673 && s.n === 1 && s.h === 3 && !s.y && s.r > 25,
      ],
      [
        'Con el volumen del principio, pasa del 25 % cambiando solo la temperatura.',
        'La reacción desprende calor. ¿Conviene calentar o enfriar?',
        'Al enfriar, compensa desprendiendo calor. En la industria sería demasiado lento.',
        s => s.V === 10 && s.n === 1 && s.h === 3 && s.r > 25,
      ],
      [
        'Añade nitrógeno hasta que el hidrógeno sin reaccionar baje de 2,3 moles, a 673 K y 10 L.',
        'Pulsa «Añadir N₂» varias veces.',
        'Se consume más hidrógeno para gastar el nitrógeno que sobra. Kc no cambia.',
        s => s.T === 673 && s.V === 10 && s.h === 3 && s.n > 1 && s.H < 2.3,
      ],
      [
        'Retira el amoniaco tres veces: es lo que se hace en la fábrica.',
        'Cada vez se forma más para reponerlo.',
        'Así se acaban aprovechando casi todos los reactivos.',
        s => s.u.length >= 3,
      ],
    ],
  },
};
