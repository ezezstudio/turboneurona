import { TINTA, GRIS, AZUL, VERDE, NARANJA, rect, texto, serie } from '../../../motor/trazos.js';

const ES = {
  bu: ['Coopera siempre', () => 0],
  ma: ['Traiciona siempre', () => 1],
  oj: ['Ojo por ojo', y => (y.length ? y.at(-1) : 0)],
  re: ['Rencoroso', y => (y.includes(1) ? 1 : 0)],
  az: ['Imprevisible', (y, n) => [0, 1, 0, 0, 1, 1, 0, 1, 0, 1][n % 10]],
};
const PG = [
  [
    [3, 3],
    [0, 5],
  ],
  [
    [5, 0],
    [1, 1],
  ],
];
const jue = a => E => {
  const b = ES[E.r][1](E.y, E.y.length);
  E.y = [...E.y, a];
  E.o = [...E.o, b];
};

export default {
  titulo: '¿Cooperar o traicionar?',
  curso: '1.º',
  texto: 'Juega al dilema del prisionero y piensa en el contrato social.',
  simulador: true,
  cursos: {
    1: [
      'Hobbes pensaba que, sin un poder que haga cumplir los acuerdos, viviríamos en una «guerra de todos contra todos». Por eso, cedemos libertad a un Estado fuerte a cambio de seguridad.',
      'Locke creía que hay derechos naturales, a la vida, la libertad y la propiedad, y que el Estado solo existe para protegerlos: si no lo hace, se le puede quitar. Rousseau, que la soberanía es del pueblo y que la ley debe expresar la voluntad general.',
      'El dilema del prisionero enseña el problema: a cada uno le conviene traicionar, pero si lo hacen los dos, salen peor que cooperando.',
    ],
    mas1: [
      [
        'El torneo de Axelrod',
        'En 1980, este politólogo enfrentó por ordenador decenas de estrategias. Ganó una de las más sencillas: «ojo por ojo», que empieza cooperando y luego copia al otro.',
      ],
      [
        'Rawls',
        'En el siglo XX renovó la idea del contrato: elige las normas sin saber qué lugar te va a tocar en la sociedad.',
      ],
      ['Cada día', 'Pagar impuestos, no colarse, vacunarse o cuidar el clima son dilemas parecidos.'],
    ],
  },
  lab: {
    pestana: 'El juego',
    inicio: { r: 'bu', l: 0, y: [], o: [] },
    muestra: { r: 'oj', y: [0, 0, 1, 0, 0, 0], o: [0, 0, 0, 1, 0, 0] },
    mandos: [
      { id: 'r', nombre: 'La otra persona', opciones: Object.entries(ES).map(([k, v]) => [k, v[0]]) },
      {
        id: 'l',
        nombre: 'Un Estado que multa',
        opciones: [
          [0, 'No hay'],
          [1, 'Sí: 3 puntos por traición'],
        ],
      },
      { boton: 'Cooperar', icono: 'pi pi-check', no: s => s.y.length >= 10, hace: jue(0) },
      { boton: 'Traicionar', icono: 'pi pi-times', no: s => s.y.length >= 10, hace: jue(1) },
      {
        boton: 'Otra partida',
        icono: 'pi pi-refresh',
        hace: E => {
          E.y = [];
          E.o = [];
        },
      },
    ],
    calcula(E) {
      const n = E.y.length;
      let a = 0,
        b = 0;
      const P = E.y.map((v, i) => {
        const [p, q] = PG[v][E.o[i]],
          m = E.l ? 3 : 0;
        const x = p - v * m,
          z = q - E.o[i] * m;
        a += x;
        b += z;
        return [x, z];
      });
      return { n, pt: P, sa: a, sb: b, tot: a + b, tr: E.y.filter(v => v).length };
    },
    etiqueta: s => `Ronda ${s.n} de 10. Tú, ${s.sa} puntos; la otra persona, ${s.sb}`,
    dibuja(s) {
      const m = s.l ? 3 : 0,
        ce = (i, j) => {
          const x = 160 + j * 170,
            y = 130 + i * 96,
            p = PG[i][j],
            u = s.n && s.y.at(-1) === i && s.o.at(-1) === j,
            f = v => `${v < 0 ? '−' : ''}${Math.abs(v)}`;
          return (
            rect(x, y, 164, 90, u ? '#fef08a' : '#fff', { trazo: u ? TINTA : '#cbd5e1', g: u ? 4 : 2, r: 6 }) +
            texto(f(p[0] - i * m), x + 46, y + 57, 34, AZUL) +
            texto(f(p[1] - j * m), x + 118, y + 57, 34, NARANJA)
          );
        };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto('la otra persona', 325, 60, 23, NARANJA) +
        texto('coopera', 242, 112, 21, GRIS) +
        texto('traiciona', 412, 112, 21, GRIS) +
        texto('tú', 34, 236, 25, AZUL) +
        texto('cooperas', 104, 182, 20, GRIS) +
        texto('traicionas', 104, 278, 20, GRIS) +
        ce(0, 0) +
        ce(0, 1) +
        ce(1, 0) +
        ce(1, 1) +
        serie(10, i => {
          const x = 60 + i * 52,
            on = i < s.n;
          return (
            rect(x, 352, 44, 44, on ? (s.y[i] ? '#fecaca' : '#bbf7d0') : '#e2e8f0', { r: 6 }) +
            rect(x, 404, 44, 44, on ? (s.o[i] ? '#fecaca' : '#bbf7d0') : '#e2e8f0', { r: 6 }) +
            (on
              ? texto(s.pt[i][0] < 0 ? `−${-s.pt[i][0]}` : s.pt[i][0], x + 22, 383, 25, AZUL) +
                texto(s.pt[i][1] < 0 ? `−${-s.pt[i][1]}` : s.pt[i][1], x + 22, 435, 25, NARANJA)
              : '')
          );
        }) +
        texto('tú', 780, 90, 26, AZUL) +
        texto(s.sa, 780, 150, 56, AZUL) +
        texto('la otra persona', 780, 220, 24, NARANJA) +
        texto(s.sb, 780, 280, 56, NARANJA) +
        texto('entre los dos', 780, 360, 24, GRIS) +
        texto(`${s.tot} de ${s.n * 6}`, 780, 412, 38, s.n && s.tot >= s.n * 5.4 ? VERDE : TINTA)
      );
    },
    nota: 'Verde, cooperar; rojo, traicionar. Se juegan diez rondas. En cada casilla, primero tus puntos y luego los suyos.',
    panel: s => ({
      datos: [
        ['Ronda', `${s.n} de 10`],
        ['Has traicionado', `${s.tr} veces`],
      ],
      texto:
        s.n === 10
          ? s.tot >= 54
            ? 'Cooperando los dos juntos han llegado casi al máximo.'
            : 'Entre los dos podíais haber llegado a 60 puntos.'
          : '',
    }),
    misiones: [
      [
        'Aprovéchate de quien coopera siempre: consigue 50 puntos en diez rondas.',
        'Traiciona las diez veces.',
        'A ti te va genial; a la otra persona, fatal. Es el argumento de Hobbes: ¿quién querría ser bueno en un mundo así?',
        s => s.r === 'bu' && s.n === 10 && s.sa === 50,
      ],
      [
        'Juega con quien traiciona siempre y acaba las diez rondas empatado, sin Estado.',
        'Solo hay una forma de no quedar por debajo.',
        'Diez puntos cada uno. Es el «estado de naturaleza»: los dos pierden.',
        s => s.r === 'ma' && !s.l && s.n === 10 && s.sa === s.sb,
      ],
      [
        'Contra «ojo por ojo», consigue 30 puntos o más.',
        'Copia lo que haces. ¿Qué te conviene que copie?',
        'Cuando las dos personas se van a volver a encontrar, compensa cooperar.',
        s => s.r === 'oj' && s.n === 10 && s.sa >= 30,
      ],
      [
        'Pon un Estado que multe y mira la tabla: traiciona al menos una vez y comprueba que ya no compensa. Termina la partida.',
        'Con la multa, traicionar da 2 o −2.',
        'El contrato social cambia las reglas para que ser justo sea también lo más listo.',
        s => s.l === 1 && s.n === 10 && s.tr > 0,
      ],
    ],
  },
};
