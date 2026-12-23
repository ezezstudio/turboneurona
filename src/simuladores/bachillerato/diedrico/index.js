import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, circ, poli, linea, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Sistema diédrico',
  curso: '1.º y 2.º',
  texto: 'Mueve un punto y una recta y mira sus proyecciones.',
  cursos: {
    1: [
      'En el sistema diédrico se proyecta sobre dos planos perpendiculares: el vertical y el horizontal. Se cortan en la línea de tierra. Después se abate uno sobre otro para dibujarlo todo en un papel.',
      'La altura de un punto sobre el plano horizontal es la cota: se ve en el alzado. Su distancia al plano vertical es el alejamiento: se ve en la planta. Las dos proyecciones están siempre en la misma perpendicular a la línea de tierra.',
    ],
    2: [
      'Una recta se representa por sus dos proyecciones. Solo se ve en verdadera magnitud si es paralela al plano: si es horizontal, en la planta; si es frontal, en el alzado. Las que son perpendiculares a un plano se ven en él como un punto.',
      'Si es oblicua, hay que abatirla, girarla o cambiar de plano para medirla. Su longitud real es la hipotenusa: √(ΔX² + ΔAlej² + ΔCota²).',
    ],
    mas1: [
      [
        'Los cuatro cuadrantes',
        'Los planos dividen el espacio en cuatro. Casi siempre se trabaja en el primero, con cota y alejamiento positivos.',
      ],
    ],
    mas2: [
      [
        'Gaspard Monge',
        'Lo inventó en el siglo XVIII para diseñar fortificaciones. Francia lo guardó como secreto militar durante años.',
      ],
    ],
  },
  lab: {
    pestana: 'La recta',
    inicio: { ax: -3, ay: 2, az: 1, bx: 2, by: 4, bz: 4 },
    mandos: [
      ['ax', 'A: posición', -4, 4, 1, ''],
      ['ay', 'A: alejamiento', 0, 5, 1, ''],
      ['az', 'A: cota', 0, 5, 1, ''],
      ['bx', 'B: posición', -4, 4, 1, ''],
      ['by', 'B: alejamiento', 0, 5, 1, ''],
      ['bz', 'B: cota', 0, 5, 1, ''],
    ],
    calcula(E) {
      const x = E.bx - E.ax,
        y = E.by - E.ay,
        z = E.bz - E.az,
        L = Math.hypot(x, y, z);
      return {
        L,
        h: Math.hypot(x, y),
        v: Math.hypot(x, z),
        ti: !L
          ? 'Un punto'
          : !y && !z
            ? 'Paralela a la línea de tierra'
            : !x && !y
              ? 'Vertical'
              : !x && !z
                ? 'De punta'
                : !z
                  ? 'Horizontal'
                  : !y
                    ? 'Frontal'
                    : !x
                      ? 'De perfil'
                      : 'Oblicua',
      };
    },
    etiqueta: s => `Recta ${s.ti.toLowerCase()} de longitud ${numero(s.L, 2)}`,
    dibuja(s) {
      const k = 38,
        P = (x, y, z) => [250 + x * 32 - y * 20, 250 - z * k + y * 20],
        A = [s.ax, s.ay, s.az],
        B = [s.bx, s.by, s.bz],
        X = x => 720 + x * 44,
        v = z => 230 - z * k,
        h = y => 230 + y * k,
        q = (p, c, t, dx = 14, dy = -8) => circ(p[0], p[1], 7, c) + texto(t, p[0] + dx, p[1] + dy, 22, c);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        poli([P(-5, 0, 0), P(5, 0, 0), P(5, 0, 5.6), P(-5, 0, 5.6)], '#bae6fd', { op: 0.6, trazo: AZUL }) +
        poli([P(-5, 0, 0), P(5, 0, 0), P(5, 6, 0), P(-5, 6, 0)], '#bbf7d0', { op: 0.6, trazo: VERDE }) +
        [A, B].map(p => linea([P(p[0], 0, p[2]), P(...p), P(p[0], p[1], 0)], GRIS, 2, { guion: true })).join('') +
        linea([P(A[0], 0, A[2]), P(B[0], 0, B[2])], AZUL, 4) +
        linea([P(A[0], A[1], 0), P(B[0], B[1], 0)], VERDE, 4) +
        linea([P(...A), P(...B)], ROJO, 6) +
        q(P(...A), ROJO, 'A') +
        q(P(...B), ROJO, 'B') +
        rect(490, 0, 470, 480, '#fff') +
        segmento(510, 230, 940, 230, TINTA, 4) +
        segmento(518, 240, 540, 240, TINTA, 3) +
        segmento(910, 240, 932, 240, TINTA, 3) +
        [A, B].map(p => segmento(X(p[0]), v(p[2]), X(p[0]), h(p[1]), '#94a3b8', 2, { guion: true })).join('') +
        segmento(X(A[0]), v(A[2]), X(B[0]), v(B[2]), AZUL, 5) +
        segmento(X(A[0]), h(A[1]), X(B[0]), h(B[1]), VERDE, 5) +
        q([X(A[0]), v(A[2])], AZUL, 'a′′'.replace('′′', '″')) +
        q([X(B[0]), v(B[2])], AZUL, 'b″') +
        q([X(A[0]), h(A[1])], VERDE, 'a′', 16, 24) +
        q([X(B[0]), h(B[1])], VERDE, 'b′', 16, 24) +
        texto('alzado', 510, 30, 21, AZUL, 'start') +
        texto('planta', 510, 464, 21, VERDE, 'start') +
        texto(s.ti, 250, 452, 28)
      );
    },
    nota: 'Azul, plano vertical; verde, plano horizontal. El alzado se escribe con dos comillas y la planta, con una.',
    panel: s => ({
      lema: s.ti,
      datos: [
        ['Longitud real', numero(s.L, 2)],
        ['En la planta mide', numero(s.h, 2)],
        ['En el alzado mide', numero(s.v, 2)],
      ],
      texto:
        s.L && Math.abs(s.h - s.L) < 1e-9
          ? 'La planta la muestra en verdadera magnitud.'
          : s.L && Math.abs(s.v - s.L) < 1e-9
            ? 'El alzado la muestra en verdadera magnitud.'
            : 'Ninguna de las dos proyecciones enseña su longitud real.',
    }),
    misiones: [
      [
        'Haz una recta que se vea en verdadera magnitud en la planta, y oblicua en ella.',
        'Los dos puntos, a la misma altura.',
        'Es una recta horizontal.',
        s => s.ti === 'Horizontal',
      ],
      [
        'Haz que en la planta se vea solo un punto.',
        'B encima de A.',
        'Recta vertical: en el alzado se ve entera.',
        s => s.ti === 'Vertical',
      ],
      [
        'Haz una recta que en el alzado se vea como un punto.',
        'Misma posición y misma cota.',
        'Recta de punta: perpendicular al plano vertical.',
        s => s.ti === 'De punta',
      ],
      [
        'Haz una recta frontal de longitud 5 justa.',
        'Mismo alejamiento. Acuérdate del triángulo de 3, 4 y 5.',
        'El alzado la enseña tal como es.',
        s => s.ti === 'Frontal' && s.L === 5,
      ],
      [
        'Construye una de perfil y mira por qué es incómoda.',
        'La misma posición, con distintos alejamiento y cota.',
        'Las dos proyecciones quedan en la misma vertical: hace falta una tercera vista.',
        s => s.ti === 'De perfil',
      ],
    ],
  },
};
