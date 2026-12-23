import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = {
  lin: ['x', x => x, x => (x * x) / 2],
  cua: ['x² : 4', x => (x * x) / 4, x => x ** 3 / 12],
  sen: ['3 sen x', x => 3 * Math.sin(x), x => -3 * Math.cos(x)],
  cub: ['x³ : 4 − 2x', x => x ** 3 / 4 - 2 * x, x => x ** 4 / 16 - x * x],
  raiz: ['2√x', x => 2 * Math.sqrt(Math.max(0, x)), x => (4 / 3) * Math.max(0, x) ** 1.5],
};

export default {
  titulo: 'La integral definida',
  curso: '2.º',
  texto: 'Llena el área con rectángulos cada vez más finos.',
  cursos: {
    2: [
      'La integral definida de f entre a y b es el límite de una suma de rectángulos cada vez más finos. Cuenta como positiva el área que queda por encima del eje y como negativa la de debajo.',
      'La regla de Barrow la calcula sin rectángulos: ∫ f = F(b) − F(a), donde F es una primitiva de f. Es la consecuencia del teorema fundamental del cálculo: derivar e integrar son operaciones inversas.',
      'Para hallar un área de verdad hay que partir el intervalo por los cortes con el eje y sumar los valores absolutos.',
    ],
    mas2: [
      [
        'La notación',
        'El signo ∫ es una S alargada, de suma. dx es la anchura de cada rectángulo cuando se hace infinitamente pequeña. Es de Leibniz.',
      ],
      ['Área entre dos curvas', 'Se integra la de arriba menos la de abajo.'],
      ['Volúmenes', 'Al girar una curva alrededor del eje OX, el volumen es π∫f².'],
    ],
  },
  lab: {
    pestana: 'La integral',
    inicio: { q: 'cua', a: 0, b: 4, n: 4, t: 'izq' },
    muestra: { q: 'sen', b: 6, n: 24, t: 'med' },
    mandos: [
      { id: 'q', nombre: 'Función', opciones: Object.entries(F).map(([k, v]) => [k, v[0]]) },
      ['a', 'Desde a', 0, 6, 0.5, ''],
      ['b', 'Hasta b', 0, 6, 0.5, ''],
      ['n', 'Rectángulos', 1, 100, 1, ''],
      {
        id: 't',
        nombre: 'Altura del rectángulo',
        opciones: [
          ['izq', 'Por la izquierda'],
          ['der', 'Por la derecha'],
          ['med', 'Por el centro'],
        ],
      },
    ],
    calcula(E) {
      const [, f, P] = F[E.q],
        h = (E.b - E.a) / E.n,
        o = { izq: 0, der: 1, med: 0.5 }[E.t];
      let S = 0,
        ar = 0;
      const r = [];
      for (let i = 0; i < E.n; i++) {
        const x = E.a + i * h,
          y = f(x + o * h);
        S += y * h;
        r.push([x, y]);
      }
      for (let i = 0; i < 2000; i++)
        ar += (Math.abs(f(E.a + ((i + 0.5) * (E.b - E.a)) / 2000)) * Math.abs(E.b - E.a)) / 2000;
      const I = P(E.b) - P(E.a);
      return { f, h, S, r, I, ar, err: Math.abs(S - I) };
    },
    etiqueta: s => `Suma de ${s.n} rectángulos: ${numero(s.S, 3)}. Integral: ${numero(s.I, 3)}`,
    dibuja(s) {
      const y1 = s.q === 'cub' ? 14 : s.q === 'cua' ? 9 : 6,
        y0 = s.q === 'cua' || s.q === 'lin' || s.q === 'raiz' ? 0 : -4,
        g = grafica({
          x: 60,
          y: 20,
          w: 600,
          h: 430,
          ejeX: [0, 6, 1, ''],
          ejeY: [y0, y1, y1 > 10 ? 2 : 1, ''],
          curvas: [{ f: s.f, color: AZUL, g: 5 }],
        });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        s.r
          .map(([x, y]) => {
            const A = g.X(Math.min(x, x + s.h)),
              w = (Math.abs(s.h) / 6) * 600,
              Y0 = g.Y(0),
              Yy = g.Y(y);
            return rect(A, Math.min(Y0, Yy), w, Math.abs(Yy - Y0), y >= 0 ? '#86efac' : '#fca5a5', {
              trazo: s.n < 50 ? '#475569' : 'none',
              g: 1.2,
            });
          })
          .join('') +
        g +
        texto(F[s.q][0], 815, 66, 29, AZUL) +
        texto(`${s.n} ${s.n === 1 ? 'rectángulo' : 'rectángulos'}`, 815, 140, 22, GRIS) +
        texto(numero(s.S, 4), 815, 184, 38, NARANJA) +
        texto('integral', 815, 250, 22, GRIS) +
        texto(numero(s.I, 4), 815, 294, 38, VERDE) +
        texto(`error: ${numero(s.err, 4)}`, 815, 360, 23) +
        (Math.abs(s.ar - Math.abs(s.I)) > 0.01 ? texto(`área total: ${numero(s.ar, 3)}`, 815, 420, 22, ROJO) : '')
      );
    },
    nota: 'En verde, lo que suma; en rojo, lo que resta.',
    panel: s => ({
      cifra: ['Integral', numero(s.I, 4)],
      datos: [
        ['Suma de rectángulos', numero(s.S, 4)],
        ['Anchura de cada uno', numero(Math.abs(s.h), 3)],
        ['Área geométrica', numero(s.ar, 3)],
      ],
      texto: s.b < s.a ? 'Al cambiar el orden de los límites, la integral cambia de signo.' : '',
    }),
    misiones: [
      [
        'En la parábola, entre 0 y 4, consigue un error menor de 0,1 con rectángulos por la izquierda.',
        'Aumenta el número de rectángulos.',
        'Siempre se quedan cortos, porque la función crece.',
        s => s.q === 'cua' && s.a === 0 && s.b === 4 && s.t === 'izq' && s.err < 0.1,
      ],
      [
        'Consigue el mismo error con menos de 10 rectángulos.',
        'Prueba otra altura.',
        'Por el centro, lo que sobra a un lado compensa lo que falta al otro.',
        s => s.q === 'cua' && s.a === 0 && s.b === 4 && s.n < 10 && s.err < 0.1,
      ],
      [
        'Encuentra un intervalo, no vacío, en el que la integral valga 0 y el área no.',
        'Usa la cúbica: lo de arriba y lo de abajo se compensan.',
        'Entre 0 y 4. La integral no es lo mismo que el área.',
        s => s.a !== s.b && Math.abs(s.I) < 1e-6 && s.ar > 0.1,
      ],
      [
        'Consigue una integral negativa de una función que siempre es positiva.',
        'Mira el orden de los límites.',
        '∫ de b a a = −∫ de a a b.',
        s => (s.q === 'cua' || s.q === 'raiz' || s.q === 'lin') && s.I < 0,
      ],
    ],
  },
};
