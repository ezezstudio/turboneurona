import { AZUL, VERDE, ROJO, NARANJA, MORADO, rect, texto, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const pico = (t, t0, a, d) => (t < t0 ? 0 : ((a * (t - t0)) / d) * Math.exp(1 - (t - t0) / d));
const COMIDAS = {
  nada: ['Nada', 0, 1],
  refresco: ['Refresco', 105, 0.45],
  pan: ['Pan blanco', 95, 0.75],
  lentejas: ['Lentejas', 48, 1.3],
};
const curva = E => t => {
  const [, a, d] = COMIDAS[E.c],
    sube = pico(t, 1, a * (E.dia ? 1.75 : 1), d * (E.dia ? 2 : 1)),
    baja = E.dep ? pico(t, 1.1, (Math.min(32, 14 + sube * 0.35) * E.dep) / 60, 0.9) : 0,
    ins = E.dia && E.ins ? pico(t, 1.2, E.ins * 14, 1.5) : 0;
  return Math.max(30, (E.dia ? 140 : 88) + sube - baja - ins);
};

export default {
  titulo: 'Glucosa e insulina',
  curso: '3.º',
  texto: 'Come, haz deporte y mantén la glucosa en su margen.',
  simulador: true,
  cursos: {
    3: [
      'La glucosa es el combustible de tus células. Después de comer sube en la sangre, y el páncreas suelta insulina para que las células la tomen. Si baja demasiado, suelta glucagón y el hígado devuelve la que guardaba.',
      'En ayunas lo normal es tener entre 70 y 100 miligramos en cada decilitro de sangre.',
    ],
    mas3: [
      [
        'La diabetes',
        'En la de tipo 1, el páncreas casi no fabrica insulina. En la de tipo 2, el cuerpo responde mal a ella. La primera no se puede evitar; el riesgo de la segunda baja con ejercicio y buena alimentación.',
      ],
      [
        'Homeostasis',
        'Así se llama mantener estable el interior del cuerpo. También ocurre con la temperatura y con el agua.',
      ],
    ],
  },
  lab: {
    pestana: 'La glucosa',
    inicio: { c: 'nada', dep: 0, dia: 0, ins: 0 },
    muestra: { c: 'pan' },
    titular: {
      id: 'dia',
      nombre: 'Persona',
      opciones: [
        [0, 'Sin diabetes'],
        [1, 'Con diabetes tipo 1'],
      ],
    },
    mandos: [
      { id: 'c', nombre: 'Come', opciones: Object.entries(COMIDAS).map(([k, v]) => [k, v[0]]) },
      ['dep', 'Paseo rápido al acabar de comer', 0, 60, 10, 'min'],
      ['ins', 'Insulina', 0, 10, 1, 'unidades', s => s.dia],
    ],
    calcula(E) {
      const f = curva(E),
        v = Array.from({ length: 121 }, (_, i) => f(i * 0.05));
      return { f, max: Math.max(...v), min: Math.min(...v), alto: v.filter(q => q > 140).length * 0.05 };
    },
    etiqueta: s => `Glucosa durante seis horas: máximo de ${numero(s.max, 0)}`,
    dibuja(s) {
      const g = grafica({
        ejeX: [0, 6, 1, 'horas'],
        ejeY: [0, 400, 50, 'glucosa (mg/dl)'],
        curvas: [{ f: s.f, color: s.max > 180 || s.min < 70 ? ROJO : AZUL, g: 6 }],
      });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        rect(80, g.Y(140), 820, g.Y(70) - g.Y(140), '#22c55e', { op: 0.18 }) +
        texto('margen saludable', 890, g.Y(140) + 24, 20, VERDE, 'end') +
        segmento(g.X(1), 40, g.X(1), 410, NARANJA, 3, { guion: true }) +
        texto('come', g.X(1) + 10, 74, 20, NARANJA, 'start') +
        (s.dep
          ? rect(g.X(1.1), 392, g.X(1.1 + s.dep / 60) - g.X(1.1), 16, MORADO) +
            texto('paseo', g.X(1.1), 386, 20, MORADO, 'start')
          : '')
      );
    },
    nota: 'Curvas orientativas, para entender la idea. Una persona con diabetes calcula su dosis con su equipo médico, nunca con un simulador.',
    dice: s =>
      s.min < 70
        ? 'Hipoglucemia: la glucosa ha bajado demasiado.'
        : s.max > 180
          ? 'La glucosa sube mucho.'
          : s.max > 140
            ? 'Sale un poco del margen.'
            : 'La glucosa se mantiene en su margen.',
    panel: s => ({
      cifra: ['Máximo', `${numero(s.max, 0)} mg/dl`],
      datos: [
        ['Mínimo', `${numero(s.min, 0)} mg/dl`],
        ['Por encima de 140', `${numero(s.alto, 1)} h`],
      ],
      texto: s.dia
        ? 'Sin insulina, la glucosa se queda en la sangre y no entra en las células.'
        : 'El páncreas responde solo: la curva vuelve a su sitio.',
    }),
    misiones: [
      [
        'Sin diabetes, come algo que haga pasar la glucosa de 180.',
        'Prueba con lo que lleva azúcar libre.',
        'El azúcar de un refresco pasa muy deprisa a la sangre.',
        s => !s.dia && s.max > 180,
      ],
      [
        'Sin diabetes, come algo que no la saque del margen.',
        'Las legumbres se digieren despacio.',
        'La fibra frena el paso de la glucosa a la sangre.',
        s => !s.dia && s.c !== 'nada' && s.max <= 140 && !s.dep,
      ],
      [
        'Come pan y mantén el máximo por debajo de 168 sin ser diabético.',
        'Los músculos también gastan glucosa.',
        'Moverse después de comer suaviza la subida.',
        s => !s.dia && s.c === 'pan' && s.max < 168,
      ],
      [
        'Ayuda a la persona con diabetes: que coma algo y no pase de 180 ni baje de 70.',
        'Elige una comida lenta y ajusta la insulina.',
        'Comida, ejercicio e insulina se ajustan juntos.',
        s => s.dia === 1 && s.c !== 'nada' && s.max <= 180 && s.min >= 70,
      ],
      [
        'Comprueba el peligro contrario: provoca una hipoglucemia.',
        'Demasiada insulina y poca comida.',
        'Se nota con temblor, sudor y mareo. Se corrige tomando azúcar.',
        s => s.min < 70,
      ],
    ],
  },
};
