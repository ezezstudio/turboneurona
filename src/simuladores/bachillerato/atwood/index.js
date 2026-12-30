import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  poli,
  texto,
  flecha,
  gira,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Dinámica con poleas',
  curso: '1.º',
  texto: 'Cuelga dos masas y calcula la aceleración y la tensión.',
  simulador: true,
  cursos: {
    1: [
      'Para resolver un problema de dinámica se dibujan las fuerzas de cada cuerpo y se aplica ΣF = m·a a cada uno. Como la cuerda no se estira, los dos tienen la misma aceleración.',
      'Con las dos masas colgando, a = (m₂ − m₁)·g : (m₁ + m₂). La tensión es la misma en toda la cuerda y siempre queda entre los dos pesos.',
      'Si una masa está sobre una mesa o un plano inclinado, hay que añadir la componente del peso, m·g·sen α, y el rozamiento, μ·m·g·cos α.',
    ],
    mas1: [
      [
        'Para qué se inventó',
        'George Atwood la ideó en 1784. Con masas casi iguales, la aceleración es tan pequeña que se puede medir con un reloj normal.',
      ],
      ['Los ascensores', 'Llevan un contrapeso por la misma razón: el motor solo tiene que mover la diferencia.'],
    ],
  },
  lab: {
    pestana: 'La polea',
    inicio: { m1: 2, m2: 3, a: 90, u: 0, t: 0, x: 0, va: false },
    muestra: { a: 30, x: 0.3 },
    mandos: [
      ['m1', 'Masa 1', 0.5, 10, 0.5, 'kg'],
      ['m2', 'Masa 2, la que cuelga', 0.5, 10, 0.5, 'kg'],
      ['a', 'Inclinación del plano', 0, 90, 5, v => (v === 90 ? 'cuelga' : `${v}°`)],
      ['u', 'Rozamiento, μ', 0, 0.8, 0.05, '', s => s.a < 90],
      {
        boton: 'Soltar',
        icono: 'pi pi-play',
        principal: true,
        no: s => !s.ac,
        hace: E => {
          E.t = 0;
          E.x = 0;
          E.va = true;
        },
      },
    ],
    anima(E, dt) {
      if (!E.va) return;
      const { ac } = this.calcula(E);
      E.t += dt;
      E.x = (ac * E.t * E.t) / 2;
      if (Math.abs(E.x) > 1) {
        E.x = Math.sign(E.x);
        E.va = false;
      }
    },
    calcula(E) {
      const g = 9.8,
        r = (E.a * Math.PI) / 180,
        D = E.m2 * g - E.m1 * g * Math.sin(r),
        fm = E.a === 90 ? 0 : E.u * E.m1 * g * Math.cos(r),
        q = Math.abs(D) <= fm + 1e-9,
        a = q ? 0 : (D - Math.sign(D) * fm) / (E.m1 + E.m2);
      return { ac: a, T: E.m2 * (g - a), P1: E.m1 * g, P2: E.m2 * g, fr: q ? Math.abs(D) : fm, fm };
    },
    etiqueta: s =>
      s.ac
        ? `Aceleración de ${numero(Math.abs(s.ac), 2)} metros por segundo al cuadrado`
        : 'El sistema está en equilibrio',
    dibuja(s) {
      const r = (s.a * Math.PI) / 180,
        k = 2.2,
        px = 440,
        py = 90,
        L = 210,
        X = s.x * 90,
        d = L - X,
        pl =
          s.a === 90
            ? [px - 34, py + d]
            : [px - 20 - d * Math.cos(r) - 34 * Math.sin(r) * 0, py - 30 + d * Math.sin(r)],
        t1 = 34 + s.m1 * 4,
        t2 = 34 + s.m2 * 4,
        y2 = py + 170 + X,
        F = 1.1;
      let e = rect(0, 0, 960, 480, '#f8fafc');
      if (s.a < 90) {
        const b = 330,
          fx = px - 10 - b * Math.cos(r),
          fy = py + 6 + b * Math.sin(r);
        e += poli(
          [
            [px - 10, py + 6],
            [fx, fy],
            [fx, Math.max(fy, py + 60) + 30],
            [px - 10, Math.max(fy, py + 60) + 30],
          ],
          '#cbd5e1',
          { trazo: GRIS },
        );
      }
      e +=
        circ(px, py, 34, '#fff', { trazo: TINTA, g: 5 }) +
        circ(px, py, 6, TINTA) +
        segmento(px + 34, py, px + 34, y2, TINTA, 3) +
        (s.a === 90
          ? segmento(px - 34, py, px - 34, pl[1], TINTA, 3) +
            rect(px - 34 - t1 / 2, pl[1], t1, t1, AZUL, { r: 4 }) +
            texto(numero(s.m1, 1), px - 34, pl[1] + t1 / 2 + 7, 19, '#fff')
          : (() => {
              const bx = px - 10 - d * Math.cos(r),
                by = py + 6 + d * Math.sin(r);
              return gira(
                -s.a,
                bx,
                by,
                rect(bx - t1 / 2, by - t1, t1, t1, AZUL, { r: 4 }) +
                  texto(numero(s.m1, 1), bx, by - t1 / 2 + 7, 19, '#fff') +
                  segmento(bx + t1 / 2, by - 28, bx + d - 12, by - 28, TINTA, 3),
              );
            })()) +
        rect(px + 34 - t2 / 2, y2, t2, t2, NARANJA, { r: 4 }) +
        texto(numero(s.m2, 1), px + 34, y2 + t2 / 2 + 7, 19, '#fff') +
        flecha(px + 34 + t2 / 2 + 14, y2 + t2 / 2, px + 34 + t2 / 2 + 14, y2 + t2 / 2 + s.P2 * F, ROJO, 5) +
        flecha(px + 34 + t2 / 2 + 14, y2 + t2 / 2, px + 34 + t2 / 2 + 14, y2 + t2 / 2 - s.T * F, VERDE, 5);
      return (
        e +
        rect(680, 0, 280, 480, '#fff') +
        texto('aceleración', 820, 80, 23, GRIS) +
        texto(`${numero(Math.abs(s.ac), 2)} m/s²`, 820, 130, 40, s.ac ? AZUL : VERDE) +
        texto(s.ac > 0 ? 'baja la masa 2' : s.ac < 0 ? 'sube la masa 2' : 'equilibrio', 820, 166, 22) +
        texto('tensión', 820, 250, 23, VERDE) +
        texto(`${numero(s.T, 1)} N`, 820, 294, 36, VERDE) +
        texto(`peso 1: ${numero(s.P1, 1)} N`, 820, 370, 22) +
        texto(`peso 2: ${numero(s.P2, 1)} N`, 820, 402, 22, ROJO)
      );
    },
    nota: 'La cuerda y la polea no pesan. El rozamiento estático y el dinámico se toman iguales. Las flechas son el peso y la tensión de la masa 2.',
    panel: s => ({
      cifra: ['Aceleración', `${numero(Math.abs(s.ac), 2)} m/s²`],
      datos: [
        ['Tensión', `${numero(s.T, 2)} N`],
        ...(s.a < 90
          ? [
              ['Rozamiento', `${numero(s.fr, 2)} N`],
              ['Rozamiento máximo', `${numero(s.fm, 2)} N`],
            ]
          : []),
      ],
    }),
    misiones: [
      [
        'Con las dos masas colgando, consigue una aceleración menor de 0,6 m/s², pero no cero.',
        'Que se parezcan mucho y sean grandes.',
        'Así medía Atwood la gravedad con un reloj de péndulo.',
        s => s.a === 90 && s.ac && Math.abs(s.ac) < 0.6,
      ],
      [
        'Pon la masa 1 sobre una mesa horizontal sin rozamiento y consigue justo la mitad de g.',
        'a = m₂g : (m₁ + m₂).',
        'Masas iguales: 4,9 m/s².',
        s => s.a === 0 && !s.u && Math.abs(s.ac - 4.9) < 0.001,
      ],
      [
        'En un plano de 30 grados sin rozamiento, encuentra el equilibrio.',
        'sen 30° = 1/2.',
        'La que cuelga tiene que ser la mitad.',
        s => s.a === 30 && !s.u && Math.abs(s.ac) < 1e-9,
      ],
      [
        'Con una masa 1 de 4 kg sobre la mesa, encuentra un rozamiento que deje parado el sistema con 2 kg colgando.',
        'μ·m₁·g tiene que llegar a m₂·g.',
        'μ ≥ 0,5. La tensión es igual al peso que cuelga.',
        s => s.a === 0 && s.m1 === 4 && s.m2 === 2 && !s.ac,
      ],
    ],
  },
};
