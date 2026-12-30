import { TINTA, AZUL, VERDE, ROJO, NARANJA, MORADO, rect, circ, texto, flecha } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Momento lineal y choques',
  curso: '1.º',
  texto: 'Haz chocar dos carros y comprueba qué se conserva.',
  simulador: true,
  cursos: {
    1: [
      'El momento lineal es p = m·v. Si no hay fuerzas externas, el momento total se conserva, choquen como choquen.',
      'La energía cinética solo se conserva en un choque elástico. En uno inelástico, una parte se transforma en calor, sonido y deformación. Si quedan pegados, es perfectamente inelástico, y es el que más energía pierde.',
      'El coeficiente de restitución, e, compara la velocidad con la que se separan y con la que se acercaban: 1, elástico; 0, pegados.',
      'El impulso de una fuerza, F·Δt, es el cambio de momento. Alargar el tiempo de un golpe reduce la fuerza: así protegen el airbag y el casco.',
    ],
    mas1: [
      ['Los signos', 'El momento es un vector. Aquí, hacia la derecha es positivo y hacia la izquierda, negativo.'],
      [
        'El retroceso',
        'Al disparar, el momento total sigue siendo 0: la bala va hacia delante y el arma, hacia atrás.',
      ],
    ],
  },
  lab: {
    pestana: 'El choque',
    inicio: { m1: 2, v1: 3, m2: 1, v2: -1, e: 1, t: -2, va: false },
    muestra: { t: -0.7 },
    mandos: [
      ['m1', 'Masa 1', 0.5, 5, 0.5, 'kg'],
      ['v1', 'Velocidad 1', -5, 5, 0.5, 'm/s'],
      ['m2', 'Masa 2', 0.5, 5, 0.5, 'kg'],
      ['v2', 'Velocidad 2', -5, 5, 0.5, 'm/s'],
      ['e', 'Restitución, e', 0, 1, 0.1, ''],
      {
        boton: 'Chocar',
        icono: 'pi pi-play',
        principal: true,
        no: s => s.v1 <= s.v2,
        hace: E => {
          E.t = -2;
          E.va = true;
        },
      },
    ],
    anima(E, dt) {
      if (E.va) {
        E.t += dt;
        if (E.t > 2) E.va = false;
      }
    },
    calcula({ m1, v1, m2, v2, e, t }) {
      const M = m1 + m2,
        ch = v1 > v2,
        u1 = ch ? (m1 * v1 + m2 * v2 - m2 * e * (v1 - v2)) / M : v1,
        u2 = ch ? (m1 * v1 + m2 * v2 + m1 * e * (v1 - v2)) / M : v2,
        K = (a, b) => (m1 * a * a + m2 * b * b) / 2;
      return {
        ch,
        u1: Math.abs(u1) < 1e-9 ? 0 : u1,
        u2: Math.abs(u2) < 1e-9 ? 0 : u2,
        p: m1 * v1 + m2 * v2,
        K0: K(v1, v2),
        K1: K(u1, u2),
        des: t >= 0 && ch,
      };
    },
    etiqueta: s =>
      s.ch ? `Después del choque: ${numero(s.u1, 2)} y ${numero(s.u2, 2)} metros por segundo` : 'No llegan a chocar',
    dibuja(s) {
      const k = Math.min(75, 200 / Math.max(Math.abs(s.v1), Math.abs(s.v2), 1)),
        w1 = 60 + s.m1 * 12,
        w2 = 60 + s.m2 * 12,
        a = s.des ? s.u1 : s.v1,
        b = s.des ? s.u2 : s.v2,
        x1 = 480 - w1 / 2 + a * s.t * k,
        x2 = 480 + w2 / 2 + b * s.t * k,
        carro = (x, w, c, v, m) =>
          rect(x - w / 2, 190, w, 50, c, { r: 6 }) +
          circ(x - w / 3, 246, 11, TINTA) +
          circ(x + w / 3, 246, 11, TINTA) +
          texto(`${numero(m, 1)} kg`, x, 223, 20, '#fff') +
          (Math.abs(v) > 0.02 ? flecha(x, 170, x + v * 22, 170, c, 6) : '') +
          texto(`${v < 0 ? '−' : ''}${numero(Math.abs(v), 2)} m/s`, x, 146, 22, c),
        bar = (y, v, m, c, t) =>
          texto(t, 40, y + 21, 20, TINTA, 'start') +
          rect(330, y, Math.max(1, (v / m) * 440), 28, c) +
          texto(`${numero(v, 1)} J`, 340 + (v / m) * 440, y + 21, 20, TINTA, 'start'),
        m = Math.max(s.K0, s.K1, 0.1);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(0, 257, 960, 14, '#94a3b8') +
        carro(x1, w1, AZUL, a, s.m1) +
        carro(x2, w2, NARANJA, b, s.m2) +
        texto(s.des ? 'Después' : 'Antes', 480, 60, 32) +
        texto(
          `Momento total: ${s.p < 0 ? '−' : ''}${numero(Math.abs(s.p), 2)} kg·m/s, antes y después`,
          480,
          320,
          25,
          MORADO,
        ) +
        bar(350, s.K0, m, VERDE, 'Energía cinética antes') +
        bar(396, s.ch ? s.K1 : s.K0, m, s.ch && s.K1 < s.K0 - 1e-6 ? ROJO : VERDE, 'Energía cinética después')
      );
    },
    nota: 'Los carros van por un raíl sin rozamiento.',
    dice: s => (s.ch ? '' : 'El carro 1 tiene que ir más deprisa hacia la derecha que el 2 para alcanzarlo.'),
    panel: s => ({
      datos: [
        ['Carro 1, después', `${s.u1 < 0 ? '−' : ''}${numero(Math.abs(s.u1), 2)} m/s`],
        ['Carro 2, después', `${s.u2 < 0 ? '−' : ''}${numero(Math.abs(s.u2), 2)} m/s`],
        ['Energía perdida', s.ch && s.K0 ? `${numero((1 - s.K1 / s.K0) * 100, 0)} %` : '—'],
      ],
      texto:
        s.e === 1
          ? 'Choque elástico: se conservan el momento y la energía cinética.'
          : s.e === 0
            ? 'Quedan pegados: se pierde toda la energía que se puede perder.'
            : 'Choque inelástico: se conserva el momento, pero no la energía cinética.',
    }),
    misiones: [
      [
        'Haz que el carro 1 se pare y el 2, que estaba quieto, salga con toda la velocidad.',
        'Choque elástico entre masas iguales.',
        'Se intercambian las velocidades, como en el billar.',
        s => s.ch && s.e === 1 && s.v2 === 0 && s.u1 === 0,
      ],
      [
        'Haz que después del choque los dos queden parados.',
        'El momento total tiene que ser 0 y quedar pegados.',
        'Se pierde el 100 % de la energía cinética, pero el momento se conserva.',
        s => s.ch && s.e === 0 && !s.u1 && !s.u2,
      ],
      [
        'Haz que el carro 1 rebote hacia atrás contra uno que estaba quieto.',
        'Tiene que ser el más ligero.',
        'Como una pelota contra un frontón.',
        s => s.ch && s.v1 > 0 && s.v2 === 0 && s.u1 < 0,
      ],
      [
        'Con el carro 2 quieto, haz que salga a más de 1,6 veces la velocidad que traía el 1.',
        'Un carro muy pesado contra uno muy ligero, y elástico.',
        'El límite es el doble.',
        s => s.ch && s.v2 === 0 && s.v1 > 0 && s.u2 > 1.6 * s.v1,
      ],
    ],
  },
};
