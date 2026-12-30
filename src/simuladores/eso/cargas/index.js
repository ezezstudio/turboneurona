import { GRIS, AZUL, VERDE, ROJO, rect, circ, texto, flecha, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const campo = (q, x) => (q > 0 ? '+' : q < 0 ? '−' : '');

export default {
  titulo: 'Cargas eléctricas',
  curso: '3.º',
  texto: 'Acerca y aleja cargas, y mira cuándo se atraen y cuánto.',
  simulador: true,
  cursos: {
    3: [
      'Hay dos tipos de carga: positiva y negativa. Las cargas iguales se repelen y las distintas se atraen.',
      'La fuerza sigue la ley de Coulomb: F = K·q₁·q₂/d². Crece con las cargas y baja con el cuadrado de la distancia. K vale 9 × 10⁹ N·m²/C².',
    ],
    mas3: [
      [
        'Al frotar',
        'Un globo frotado en el pelo se lleva electrones y queda negativo. El pelo queda positivo. No se crea carga: se mueve de sitio.',
      ],
      [
        'El rayo',
        'En una tormenta, las nubes se cargan hasta que el aire no aguanta y salta la chispa. El pararrayos le ofrece un camino seguro.',
      ],
    ],
  },
  lab: {
    pestana: 'La fuerza',
    inicio: { a: 2, b: 3, d: 40 },
    muestra: { a: 5, b: -5, d: 40 },
    mandos: [
      ['a', 'Carga 1', -10, 10, 1, 'µC'],
      ['b', 'Carga 2', -10, 10, 1, 'µC'],
      ['d', 'Distancia', 10, 100, 5, 'cm'],
    ],
    calcula: E => ({ F: (9e9 * E.a * E.b * 1e-12) / (E.d / 100) ** 2 }),
    etiqueta: s => `Dos cargas que ${s.F > 0 ? 'se repelen' : s.F < 0 ? 'se atraen' : 'no se hacen fuerza'}`,
    dibuja(s) {
      const x = 480 - s.d * 3,
        X = 480 + s.d * 3,
        l = Math.min(150, 18 + Math.sqrt(Math.abs(s.F)) * 26),
        r = q => 26 + Math.abs(q) * 1.6,
        c = q => (q > 0 ? ROJO : q < 0 ? AZUL : GRIS),
        m = s.F > 0 ? -1 : 1,
        L = s.F < 0 ? Math.min(l, s.d * 3 - 6) : l;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        segmento(x, 320, X, 320, GRIS, 3) +
        segmento(x, 308, x, 332, GRIS, 3) +
        segmento(X, 308, X, 332, GRIS, 3) +
        texto(`${s.d} cm`, 480, 352, 24) +
        (s.F
          ? flecha(x, 200, x + m * (L + r(s.a)), 200, VERDE, 9) + flecha(X, 200, X - m * (L + r(s.b)), 200, VERDE, 9)
          : '') +
        circ(x, 200, r(s.a), c(s.a)) +
        circ(X, 200, r(s.b), c(s.b)) +
        texto(campo(s.a), x, 214, 42, '#fff') +
        texto(campo(s.b), X, 214, 42, '#fff') +
        texto(s.F > 0 ? 'Se repelen' : s.F < 0 ? 'Se atraen' : 'No hay fuerza', 480, 60, 30) +
        texto(`${numero(Math.abs(s.F), 2)} N`, 480, 440, 40, VERDE)
      );
    },
    nota: 'µC es microculombio: la millonésima parte de un culombio.',
    panel: s => ({
      cifra: ['Fuerza', `${numero(Math.abs(s.F), 2)} N`],
      datos: [
        ['Producto de las cargas', numero(s.a * s.b, 0)],
        ['Distancia', `${s.d} cm`],
      ],
      texto:
        s.F > 0
          ? 'Mismo signo: se repelen.'
          : s.F < 0
            ? 'Signos contrarios: se atraen.'
            : 'Si una de las cargas es cero, no hay fuerza de Coulomb.',
    }),
    misiones: [
      [
        'Consigue que las cargas se atraigan.',
        'Los signos tienen que ser distintos.',
        'Los opuestos se atraen.',
        s => s.F < 0,
      ],
      [
        'Haz que se repelan siendo las dos negativas.',
        'Dos signos iguales.',
        'Menos por menos es más: la fuerza sale positiva, de repulsión.',
        s => s.a < 0 && s.b < 0,
      ],
      [
        'Con cargas de 2 y 3 µC, haz que la fuerza sea cuatro veces mayor que al entrar, cuando estaban a 40 cm.',
        'Es la misma idea que en la gravedad.',
        'A la mitad de distancia, cuatro veces más.',
        s => s.a === 2 && s.b === 3 && s.d === 20,
      ],
      [
        'Consigue 9 newtons justos de atracción.',
        'Prueba con 10 cm: la fuerza es 0,9 por el producto de las cargas.',
        'A 10 cm, el producto tiene que ser −10.',
        s => Math.abs(s.F + 9) < 0.001,
      ],
    ],
  },
};
