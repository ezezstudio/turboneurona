import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  elipse,
  texto,
  flecha,
  serie,
  grafica,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Inducción electromagnética',
  curso: '2.º',
  texto: 'Gira una espira y genera corriente alterna.',
  simulador: true,
  cursos: {
    2: [
      'El flujo magnético a través de una espira es Φ = B·S·cos α. Si cambia, aparece una fuerza electromotriz: ε = −N·dΦ/dt. Es la ley de Faraday.',
      'El signo menos es la ley de Lenz: la corriente inducida se opone al cambio que la produce. Si no fuera así, se crearía energía de la nada.',
      'En un alternador, la espira gira con velocidad ω, y la fem es ε = N·B·S·ω·sen(ωt): una corriente alterna. Así se produce casi toda la electricidad.',
    ],
    mas2: [
      ['El desfase', 'La fem es máxima cuando el flujo es cero, porque entonces es cuando más deprisa cambia.'],
      [
        'El transformador',
        'Dos bobinas con el mismo núcleo: V₁ : V₂ = N₁ : N₂. Solo funciona con corriente alterna. Permite transportar la electricidad a 400.000 voltios.',
      ],
      [
        'En casa',
        'La placa de inducción crea corrientes en el fondo de la sartén. El cargador inalámbrico hace lo mismo con el móvil.',
      ],
    ],
  },
  lab: {
    pestana: 'El alternador',
    inicio: { f: 10, B: 0.2, S: 100, N: 50, t: 0 },
    muestra: { f: 25, N: 150, t: 0.13 },
    mandos: [
      ['f', 'Vueltas por segundo', 0, 60, 1, 'Hz'],
      ['B', 'Campo magnético', 0, 1, 0.05, 'T'],
      ['S', 'Superficie de la espira', 20, 300, 10, 'cm²'],
      ['N', 'Número de espiras', 1, 300, 1, ''],
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + (dt * E.f) / 60) % 1;
    },
    calcula(E) {
      const F = (E.B * E.S) / 1e4,
        em = E.N * F * 2 * Math.PI * E.f,
        a = 2 * Math.PI * E.t;
      return { Fx: F, em, ef: em / Math.SQRT2, fl: F * Math.cos(a), fe: em * Math.sin(a), an: a };
    },
    etiqueta: s => `Fuerza electromotriz máxima de ${numero(s.em, 1)} voltios`,
    dibuja(s) {
      const h = 95 * Math.sqrt(s.S / 300) + 30,
        w = h * Math.cos(s.an),
        M = Math.max(0.001, s.em),
        p = 10 ** Math.floor(Math.log10(M)),
        top = M / p > 5 ? 10 * p : M / p > 2 ? 5 * p : M / p > 1 ? 2 * p : p,
        T = s.f ? 1000 / s.f : 0;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(20, 110, 70, 230, ROJO, { r: 6 }) +
        texto('N', 55, 240, 42, '#fff') +
        rect(350, 110, 70, 230, AZUL, { r: 6 }) +
        texto('S', 385, 240, 42, '#fff') +
        (s.B ? serie(5, i => flecha(96, 130 + i * 47, 344, 130 + i * 47, '#94a3b8', 1.5 + s.B * 4)) : '') +
        elipse(220, 225, Math.max(3, Math.abs(h * Math.sin(s.an))), h, 'none', { trazo: '#b45309', g: 4 + s.N / 50 }) +
        segmento(220, 225 - h - 30, 220, 225 + h + 30, TINTA, 3, { guion: true }) +
        flecha(220, 225, 220 + 90 * Math.cos(s.an), 225 - 30 * Math.sin(s.an), VERDE, 5) +
        circ(
          220,
          430,
          26,
          Math.abs(s.fe) > 0.5
            ? `rgb(${253},${224},${Math.round(200 - Math.min(1, Math.abs(s.fe) / 30) * 180)})`
            : '#e2e8f0',
          { trazo: TINTA, g: 3 },
        ) +
        grafica({
          x: 540,
          y: 40,
          w: 390,
          h: 320,
          ejeX: [0, 1, 0.25, s.f ? `una vuelta, ${numero(T, 1)} ms` : 'parado'],
          ejeY: [-top, top, top / 2, 'fem (V)'],
          curvas: [
            { f: x => s.em * Math.sin(2 * Math.PI * x), color: NARANJA, g: 5 },
            { f: x => top * 0.8 * Math.cos(2 * Math.PI * x) * (s.B ? 1 : 0), color: AZUL, g: 3, guion: true },
          ],
          puntos: [[s.t, s.fe, ROJO]],
        }) +
        texto('fem', 640, 440, 24, NARANJA) +
        texto('flujo', 760, 440, 24, AZUL) +
        texto('(sin escala)', 860, 440, 18, GRIS)
      );
    },
    nota: 'La animación va 60 veces más despacio que la realidad. La flecha verde es la perpendicular a la espira.',
    panel: s => ({
      cifra: ['Fem máxima', `${numero(s.em, 1)} V`],
      datos: [
        ['Valor eficaz', `${numero(s.ef, 1)} V`],
        ['Flujo máximo por espira', `${numero(s.Fx * 1000, 2)} mWb`],
        ['Frecuencia', `${s.f} Hz`],
      ],
      texto: s.f
        ? 'Mira las dos curvas: cuando el flujo pasa por cero, la fem es máxima.'
        : 'Sin giro, el flujo no cambia y no hay corriente.',
    }),
    misiones: [
      [
        'Deja un campo de 0,5 teslas o más y consigue que no haya ni un voltio.',
        'No basta con tener campo.',
        'Lo que induce es el cambio del flujo, no el flujo.',
        s => s.B >= 0.5 && !s.em,
      ],
      [
        'Dobla la fem del principio cambiando solo las vueltas.',
        '10 Hz al principio.',
        'También se dobla la frecuencia de la corriente.',
        s => s.f === 20 && s.B === 0.2 && s.S === 100 && s.N === 50,
      ],
      [
        'Consigue una fem eficaz de entre 225 y 235 voltios a 50 hercios, como en un enchufe.',
        'La máxima tiene que ser unos 325 V. Aumenta campo, superficie y espiras.',
        '230 V eficaces son 325 V de pico.',
        s => s.f === 50 && s.ef >= 225 && s.ef <= 235,
      ],
      [
        'Consigue más de 60 voltios de máxima con un campo de 0,1 teslas o menos.',
        'Compénsalo con lo demás.',
        'Por eso los alternadores llevan muchísimas espiras.',
        s => s.B > 0 && s.B <= 0.1 && s.em > 60,
      ],
    ],
  },
};
