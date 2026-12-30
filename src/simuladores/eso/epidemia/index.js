import { CLARO, VERDE, ROJO, rect, circ, texto, serie, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

function sir({ r, v, d }) {
  let S = 100 - v * 0.95 - 0.1,
    I = 0.1,
    R = v * 0.95;
  const h = [[0, I]],
    g = 1 / d;
  let nuevos = 0;
  for (let t = 1; t <= 180; t++) {
    const n = Math.min(S, (r * g * S * I) / 100),
      c = g * I;
    S -= n;
    I += n - c;
    R += c;
    nuevos += n;
    h.push([t, I]);
  }
  return { h, total: nuevos, pico: Math.max(...h.map(q => q[1])), dia: h.reduce((m, q) => (q[1] > m[1] ? q : m))[0] };
}

export default {
  titulo: 'Epidemias y vacunas',
  curso: '3.º',
  texto: 'Cambia los contactos y las vacunas, y mira cuántos enferman.',
  simulador: true,
  cursos: {
    3: [
      'Una enfermedad infecciosa la causa un microorganismo y puede pasar de una persona a otra. Si cada enfermo contagia a más de uno, los casos crecen cada vez más deprisa.',
      'Una vacuna enseña a las defensas a reconocer el microbio sin pasar la enfermedad. Si hay bastante gente protegida, el contagio no encuentra camino. Se llama inmunidad de grupo.',
    ],
    mas3: [
      [
        'Cuánta gente hay que vacunar',
        'Depende de lo contagiosa que sea. Con un número básico de 3 basta con dos tercios de personas inmunes. El sarampión llega a 12 o más y hace falta cerca del 95 %.',
      ],
      ['Antibióticos', 'Matan bacterias, no virus. Tomarlos sin necesidad crea bacterias resistentes.'],
    ],
  },
  lab: {
    pestana: 'La epidemia',
    inicio: { r: 2.5, v: 0, d: 7 },
    mandos: [
      ['r', 'A cuántos contagia cada enfermo', 0.5, 15, 0.5, ''],
      ['v', 'Personas vacunadas', 0, 100, 5, '%'],
      ['d', 'Días que contagia', 3, 14, 1, 'días'],
    ],
    calcula: E => sir(E),
    etiqueta: s => `Curva de la epidemia: en el peor día hay un ${numero(s.pico, 1)} % de enfermos`,
    dibuja(s) {
      const n = Math.round(s.total),
        v = s.v;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          w: 560,
          ejeX: [0, 180, 30, 'días'],
          ejeY: [0, 80, 10, 'enfermos a la vez (%)'],
          curvas: [{ pts: s.h, color: ROJO }],
          sombra: [t => s.h[Math.round(Math.min(180, t))][1], 0, 180, ROJO],
        }) +
        serie(100, i => {
          const x = 690 + (i % 10) * 25,
            y = 60 + Math.floor(i / 10) * 32;
          return circ(x, y, 9, i < n ? ROJO : i >= 100 - v ? VERDE : CLARO);
        }) +
        texto(`se contagian ${n} de cada 100`, 802, 410, 20, ROJO) +
        texto(v ? `vacunados: ${v}` : 'nadie vacunado', 802, 440, 20, VERDE)
      );
    },
    nota: 'Modelo sencillo: todo el mundo se cruza con todo el mundo y la vacuna protege al 95 % de quien la recibe.',
    dice: s =>
      s.total < 1
        ? 'El contagio se apaga solo.'
        : s.pico > 20
          ? 'Demasiados enfermos a la vez: los hospitales no darían abasto.'
          : 'Hay epidemia, pero más repartida en el tiempo.',
    panel: s => ({
      cifra: ['Se contagian', `${numero(s.total, 0)} %`],
      datos: [
        ['Peor día', `el ${s.dia}`],
        ['Enfermos ese día', `${numero(s.pico, 1)} %`],
      ],
      texto: 'Al bajar los contactos, la curva se aplana: enferma menos gente y más despacio.',
    }),
    misiones: [
      [
        'Sin vacunas, consigue que el contagio se apague solo.',
        'Cada enfermo tiene que contagiar, como mucho, a una persona.',
        'Con mascarillas, ventilación y distancia baja ese número.',
        s => s.v === 0 && s.r <= 1 && s.total < 5,
      ],
      [
        'Con un contagio de 3, para la epidemia vacunando a la menor cantidad posible.',
        'Prueba alrededor de dos de cada tres.',
        'Con cerca del 70 % ya no puede crecer. No hace falta llegar al 100 %.',
        s => s.r === 3 && s.total < 3 && s.v >= 65 && s.v <= 80,
      ],
      [
        'Prueba con el sarampión: un contagio de 12 o más. Páralo.',
        'Hace falta vacunar a casi todo el mundo.',
        'Por eso, si unos pocos dejan de vacunarse, vuelve.',
        s => s.r >= 12 && s.total < 3,
      ],
      [
        'Sin vacunas y con contagio de más de 1, haz que nunca haya más de un 10 % de enfermos a la vez.',
        'Baja el contagio poco a poco.',
        'Eso es aplanar la curva.',
        s => s.v === 0 && s.r > 1 && s.pico < 10,
      ],
    ],
  },
};
