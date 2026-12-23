import { GRIS, AZUL, rect, circ, elipse, camino, poli, linea, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = { cil: 'Cilindro', con: 'Cono', esf: 'Esfera', pri: 'Prisma cuadrado', pir: 'Pirámide' };

export default {
  titulo: 'Áreas y volúmenes',
  curso: '2.º y 3.º',
  texto: 'Compara prismas, pirámides, cilindros, conos y esferas.',
  cursos: {
    2: [
      'El volumen de un prisma o de un cilindro es el área de la base por la altura. El de una pirámide o un cono con la misma base y altura es la tercera parte.',
      'La superficie se calcula desplegando la figura y sumando las caras.',
    ],
    3: [
      'La esfera tiene un volumen de 4/3·π·r³ y una superficie de 4·π·r². Ocupa dos tercios del cilindro que la envuelve.',
      'Si multiplicas todas las medidas por 2, la superficie se multiplica por 4 y el volumen, por 8.',
    ],
    mas2: [['Litros', 'Un litro es un decímetro cúbico: 1.000 centímetros cúbicos.']],
    mas3: [
      [
        'La tumba de Arquímedes',
        'Estaba tan orgulloso de la relación entre la esfera y el cilindro que pidió que la grabaran en su tumba.',
      ],
    ],
  },
  lab: {
    pestana: 'Las medidas',
    inicio: { f: 'cil', r: 3, h: 8 },
    muestra: { f: 'con', r: 4 },
    titular: { id: 'f', nombre: 'Cuerpo', opciones: Object.entries(F) },
    mandos: [
      ['r', 'Radio, o medio lado de la base', 1, 10, 1, 'cm'],
      ['h', 'Altura', 1, 20, 1, 'cm', s => s.f !== 'esf'],
    ],
    calcula({ f, r, h: H }) {
      const h = f === 'esf' ? 2 * r : H,
        B = f === 'pri' || f === 'pir' ? 4 * r * r : Math.PI * r * r,
        V = f === 'esf' ? (4 / 3) * Math.PI * r ** 3 : (B * h) / (f === 'con' || f === 'pir' ? 3 : 1),
        g = Math.hypot(r, h),
        S = {
          cil: 2 * B + 2 * Math.PI * r * h,
          con: B + Math.PI * r * g,
          esf: 4 * Math.PI * r * r,
          pri: 2 * B + 8 * r * h,
          pir: B + 4 * r * g,
        }[f];
      return { hh: h, B, V, S, caja: B * h };
    },
    etiqueta: s => `${F[s.f]} de ${numero(s.V, 0)} centímetros cúbicos`,
    dibuja(s) {
      const k = Math.min(360 / (s.hh + s.r * 0.6), 210 / s.r),
        r = s.r * k,
        h = s.hh * k,
        x = 280,
        y = 440 - r * 0.3,
        e = r * 0.3,
        c = '#7dd3fc',
        o = { trazo: AZUL, g: 4 },
        d = { trazo: GRIS, g: 2.5, guion: true };
      let q;
      if (s.f === 'cil')
        q =
          camino(`M${x - r} ${y - h}V${y}A${r} ${e} 0 0 0 ${x + r} ${y}V${y - h}Z`, c, o) +
          elipse(x, y - h, r, e, '#bae6fd', o);
      else if (s.f === 'con')
        q =
          camino(`M${x - r} ${y - h}V${y}M${x + r} ${y - h}V${y}`, 'none', d) +
          elipse(x, y - h, r, e, 'none', d) +
          camino(`M${x} ${y - h}L${x - r} ${y}A${r} ${e} 0 0 0 ${x + r} ${y}Z`, c, o);
      else if (s.f === 'esf')
        q =
          camino(`M${x - r} ${y - h}V${y}M${x + r} ${y - h}V${y}`, 'none', d) +
          elipse(x, y - h, r, e, 'none', d) +
          elipse(x, y, r, e, 'none', d) +
          circ(x, y - r, r, c, o) +
          camino(`M${x - r} ${y - r}A${r} ${e} 0 0 0 ${x + r} ${y - r}`, 'none', { trazo: AZUL, g: 2.5 });
      else {
        const a = [x - r * 0.85, y + e],
          b = [x + r * 0.6, y + e],
          m = [x + r, y - e * 0.8],
          n = [x - r * 0.45, y - e * 0.8],
          u = p => [p[0], p[1] - h],
          z = [(a[0] + m[0]) / 2, (a[1] + m[1]) / 2 - h];
        q =
          s.f === 'pri'
            ? poli([a, b, u(b), u(a)], c, o) +
              poli([b, m, u(m), u(b)], '#38bdf8', o) +
              poli([u(a), u(b), u(m), u(n)], '#bae6fd', o)
            : linea([u(a), u(b), u(m), u(n), u(a)], GRIS, 2.5, { guion: true }) +
              poli([a, b, z], c, o) +
              poli([b, m, z], '#38bdf8', o);
      }
      const p = s.V / s.caja;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        q +
        texto('Volumen', 740, 90, 24, GRIS) +
        texto(`${numero(s.V, 1)} cm³`, 740, 135, 40, AZUL) +
        texto('Superficie', 740, 200, 24, GRIS) +
        texto(`${numero(s.S, 1)} cm²`, 740, 240, 32) +
        rect(600, 310, 280, 40, '#e2e8f0') +
        rect(600, 310, 280 * p, 40, AZUL) +
        texto(
          p > 0.99
            ? 'llena todo su envase'
            : s.f === 'esf'
              ? 'llena 2/3 de su cilindro'
              : `llena 1/3 de su ${s.f === 'con' ? 'cilindro' : 'prisma'}`,
          740,
          386,
          22,
        )
      );
    },
    panel: s => ({
      cifra: ['Volumen', `${numero(s.V, 1)} cm³`],
      datos: [
        ['En litros', numero(s.V / 1000, 2)],
        ['Superficie', `${numero(s.S, 1)} cm²`],
        ['Área de la base', s.f === 'esf' ? '—' : `${numero(s.B, 1)} cm²`],
      ],
      texto: {
        cil: 'V = π·r²·h',
        con: 'V = π·r²·h : 3',
        esf: 'V = 4/3·π·r³',
        pri: 'V = área de la base · h',
        pir: 'V = área de la base · h : 3',
      }[s.f],
    }),
    misiones: [
      [
        'Haz un cono con el mismo volumen que el cilindro del principio.',
        'El cilindro tenía radio 3 y altura 8. El cono llena un tercio.',
        'Con radio 6 y altura 6 sale. Con el mismo radio haría falta el triple de altura: 24.',
        s => s.f === 'con' && Math.abs(s.V - 72 * Math.PI) < 0.1,
      ],
      [
        'Haz un cilindro de un litro, con un error menor del 2 %.',
        '1.000 cm³. Prueba con radio 4, 5 o 10.',
        'Hay muchas formas de envasar un litro.',
        s => s.f === 'cil' && Math.abs(s.V - 1000) < 20,
      ],
      [
        'Busca la esfera con el mismo número en volumen y en superficie.',
        '4/3·π·r³ = 4·π·r².',
        'Radio 3: los dos valen 36π, uno en cm³ y otro en cm².',
        s => s.f === 'esf' && s.r === 3,
      ],
      [
        'Dobla las dos medidas de un prisma de 4 × 4 × 5: ¿cuántas veces crece el volumen?',
        'Medio lado de la base es 2. Dóblalo todo.',
        'Ocho veces: de 80 a 640 cm³.',
        s => s.f === 'pri' && s.r === 4 && s.hh === 10,
      ],
    ],
  },
};
