import { lamina } from '../../../motor/dibujo.js';
import { CLARO, GRIS, rect, segmento, serie, texto } from '../../../motor/trazos.js';
import { frecuencia, suena } from '../../../motor/sonido.js';

/* Temas de cuatro tiempos, compuestos para esta página: [semitonos desde el do central, tiempos] */
const TEMAS = {
  A: {
    color: '#0369a1',
    nombre: 'Tema A',
    notas: [
      [0, 0.5],
      [4, 0.5],
      [7, 1],
      [9, 0.5],
      [7, 0.5],
      [4, 1],
    ],
  },
  a: {
    color: '#38bdf8',
    nombre: 'A variado',
    notas: [
      [0, 0.25],
      [2, 0.25],
      [4, 0.5],
      [7, 0.5],
      [9, 0.25],
      [7, 0.25],
      [9, 0.5],
      [7, 0.5],
      [5, 0.25],
      [4, 0.75],
    ],
  },
  e: {
    color: '#7dd3fc',
    nombre: 'A en menor',
    notas: [
      [0, 0.5],
      [3, 0.5],
      [7, 1],
      [8, 0.5],
      [7, 0.5],
      [3, 1],
    ],
  },
  B: {
    color: '#d97706',
    nombre: 'Tema B',
    notas: [
      [12, 1],
      [11, 0.5],
      [9, 0.5],
      [7, 0.5],
      [5, 0.5],
      [2, 1],
    ],
  },
  C: {
    color: '#7c3aed',
    nombre: 'Tema C',
    notas: [
      [5, 0.5],
      [5, 0.5],
      [9, 0.5],
      [9, 0.5],
      [12, 1],
      [9, 1],
    ],
  },
};
const TIEMPO = 0.42,
  MAX = 7,
  LETRA = { A: 'A', a: 'A′', e: 'A″', B: 'B', C: 'C' };

function forma(p) {
  const t = p.join('');
  if (!t) return ['', 'Añade partes para empezar.'];
  if (t.length > 2 && t[0] === 'A' && /^A[ae]+$/.test(t))
    return ['Tema con variaciones', 'El mismo tema vuelve cada vez cambiado: otro ritmo, otro modo, otros adornos.'];
  if (/^A(B|C)A((B|C)A)+$/.test(t) && t.includes('B') && t.includes('C'))
    return ['Rondó', 'Un estribillo vuelve una y otra vez entre episodios distintos.'];
  if (/^(BA){2,}$|^(AB){2,}$/.test(t))
    return ['Estrofa y estribillo', 'Dos partes se alternan. Es la forma de muchas canciones.'];
  if (/^(ABA|ACA)$/.test(t))
    return ['Forma ternaria', 'Exposición, contraste y vuelta. La siguen los minuetos y muchas arias.'];
  if (/^(AB|AABB)$/.test(t))
    return ['Forma binaria', 'Dos partes distintas. La siguen muchas danzas barrocas, cada parte repetida.'];
  if (/^A{2,}$/.test(t))
    return ['Repetición', 'Siempre la misma música, como en una canción de varias estrofas: forma estrófica.'];
  if (new Set(p).size === p.length && p.length > 2)
    return ['Sin vueltas', 'Cada parte es nueva. Le falta algo que el oído reconozca.'];
  return ['Forma libre', 'No sigue un esquema de los más conocidos. También vale.'];
}

function toca(p) {
  let t = 0.05;
  for (const parte of p)
    for (const [n, d] of TEMAS[parte].notas) {
      suena([frecuencia(n)], { dura: d * TIEMPO * 0.95, retraso: t });
      t += d * TIEMPO;
    }
}
const pon = letra => ({
  boton: TEMAS[letra].nombre,
  icono: 'pi pi-plus',
  no: s => s.p.length >= MAX,
  hace: E => {
    E.p = [...E.p, letra];
    toca([letra]);
  },
});

export default {
  titulo: 'Las formas de la música',
  curso: '3.º y 4.º',
  texto: 'Ordena temas como si fueran piezas y descubre la forma binaria, el rondó y las variaciones.',
  cursos: {
    3: [
      'La música también tiene partes. Las nombramos con letras: si una parte vuelve igual, lleva la misma letra; si es distinta, otra.',
      'Hay tres recursos para construir: repetir, contrastar y variar. Repetir ayuda a recordar; contrastar, a no aburrirse.',
      'Formas básicas: binaria (AB), ternaria (ABA), rondó (ABACA) y tema con variaciones (A A′ A″).',
      'Variar es cambiar el ritmo, los adornos, el modo o el acompañamiento sin que el tema deje de reconocerse.',
    ],
    4: [
      'La canción actual suele alternar estrofa y estribillo, y añade introducción, puente y final.',
      'Las formas grandes juntan otras más pequeñas. La sonata clásica, por ejemplo, tiene varios movimientos, y el primero suele presentar dos temas, desarrollarlos y volver a exponerlos.',
    ],
    mas3: [
      [
        'Escucha y levanta la mano',
        'Al oír una pieza por primera vez, busca solo una cosa: ¿cuándo vuelve el principio?',
      ],
      [
        'Para escuchar',
        'Rondó: «Para Elisa», de Beethoven. Variaciones: las doce de Mozart sobre «Ah, vous dirai-je, maman», que es la melodía de «Campanita del lugar».',
      ],
    ],
    mas4: [
      [
        'Contrapunto',
        'En el canon y en la fuga el orden no basta: una voz empieza y otra la imita más tarde, encima de la primera.',
      ],
    ],
  },
  dibujo: lamina('#fae8ff', d => {
    [
      ['A', '#0369a1'],
      ['B', '#d97706'],
      ['A', '#0369a1'],
      ['C', '#7c3aed'],
      ['A', '#0369a1'],
    ].forEach(([t, c], i) => {
      d.caja(9 + i * 29, 30, 26, 32, c, { r: 4 });
      d.texto(t, 22 + i * 29, 46, 18, '#fff');
    });
  }),
  lab: {
    pestana: 'Tu pieza',
    inicio: { p: [], reloj: -1, oida: '' },
    muestra: { p: [...'ABACA'] },
    mandos: [
      ...Object.keys(TEMAS).map(pon),
      { boton: 'Quitar la última', icono: 'pi pi-undo', no: s => !s.p.length, hace: E => (E.p = E.p.slice(0, -1)) },
      { boton: 'Empezar otra', icono: 'pi pi-trash', no: s => !s.p.length, hace: E => (E.p = []) },
      {
        boton: 'Escuchar entera',
        icono: 'pi pi-volume-up',
        principal: true,
        no: s => !s.p.length,
        hace: E => {
          toca(E.p);
          E.reloj = 0;
          E.oida = E.p.join('');
        },
      },
    ],
    anima(E, dt) {
      if (E.reloj < 0) return;
      E.reloj += dt;
      if (E.reloj > E.p.length * 4 * TIEMPO) E.reloj = -1;
    },
    calcula(E) {
      const [nombre, cuenta] = forma(E.p);
      return {
        nombre,
        cuenta,
        esquema: E.p.map(v => LETRA[v]).join(' '),
        ahora: E.reloj < 0 ? -1 : Math.floor(E.reloj / (4 * TIEMPO)),
        entera: E.oida === E.p.join('') && E.p.length > 0,
      };
    },
    etiqueta: s => (s.p.length ? `Una pieza con las partes ${s.esquema}. ${s.nombre}` : 'Una pieza vacía'),
    dibuja: s =>
      rect(0, 0, 960, 480, '#faf5ff') +
      texto(s.nombre || 'Tu pieza está vacía', 480, 64, 30) +
      serie(MAX, i => {
        const v = s.p[i],
          x = 34 + i * 128;
        if (!v) return rect(x, 120, 120, 250, 'none', { r: 10, trazo: CLARO, g: 3, guion: '9 8' });
        const { color, notas } = TEMAS[v];
        let t = 0;
        return (
          rect(x, 120, 120, 250, color, { r: 10, op: s.ahora < 0 || s.ahora === i ? 1 : 0.45 }) +
          rect(x + 6, 180, 108, 184, '#fff', { r: 6 }) +
          texto(LETRA[v], x + 60, 164, 34, v === 'e' ? '#1e293b' : '#fff') +
          notas
            .map(([n, d]) => {
              const px = x + 12 + t * 24.5;
              t += d;
              return segmento(
                px,
                346 - n * 12.5,
                px + d * 24.5 - 4,
                346 - n * 12.5,
                color === '#7dd3fc' ? '#0ea5e9' : color,
                8,
              );
            })
            .join('')
        );
      }) +
      texto(
        s.p.length ? 'Las rayas suben cuando la melodía sube' : 'Pulsa un tema para añadirlo y escucharlo',
        480,
        430,
        21,
        GRIS,
      ),
    nota: 'A′ y A″ son el tema A con cambios. ¿Lo reconoces al oírlo?',
    dice: s => (s.p.length ? s.cuenta : 'Empieza por el tema A.'),
    panel: s => ({
      lema: s.nombre || 'Sin empezar',
      texto: s.cuenta,
      datos: [
        ['Esquema', s.esquema || 'vacío'],
        ['Partes', s.p.length],
      ],
    }),
    misiones: [
      [
        'Monta una forma ternaria y escúchala entera.',
        'Un tema, otro distinto y vuelta al primero.',
        'La vuelta a A se siente como volver a casa.',
        s => s.nombre === 'Forma ternaria' && s.entera,
      ],
      [
        'Monta un rondó.',
        'El tema A vuelve siempre. Entre medias, B y C.',
        'A B A C A: el estribillo une episodios distintos.',
        s => s.nombre === 'Rondó',
      ],
      [
        'Monta un tema con dos variaciones.',
        'Primero A, y después sus dos versiones cambiadas.',
        'Aunque cambien el ritmo o el modo, el tema se reconoce.',
        s => s.nombre === 'Tema con variaciones' && s.p.length >= 3 && s.p.includes('a') && s.p.includes('e'),
      ],
      [
        'Monta una canción con estrofa y estribillo, dos veces cada uno.',
        'Alterna dos temas, sin nada más.',
        'Así están hechas la mayoría de las canciones que escuchas.',
        s => s.nombre === 'Estrofa y estribillo',
      ],
    ],
  },
};
