import { CIUDADES, MESES } from '../../../datos/climas.js';
import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { AZUL, GRIS, ROJO, TINTA, circ, linea, rect, rotulo, segmento, serie, texto } from '../../../motor/trazos.js';

const GRADIENTE = 0.65;
/* Altitud del observatorio, y vegetación de sus alrededores */
const SITIO = {
  santander: [60, 'Bosque caducifolio: robles y hayas. Landas y prados donde se ha talado.'],
  coruna: [60, 'Bosque caducifolio, muy sustituido por eucaliptos y pinos.'],
  madrid: [665, 'Bosque perennifolio: encinas y pinos piñoneros. Jara y tomillo al degradarse.'],
  palma: [5, 'Encinas, pinos carrascos y acebuches. Maquia y garriga.'],
  almeria: [20, 'Estepa: esparto, palmito y matorral espinoso.'],
  navacerrada: [1895, 'Pinar silvestre y, por encima, piornos y pastos.'],
  tenerife: [35, 'Cardones y tabaibas en la costa. Laurisilva en los barrancos húmedos del norte y pinar por encima.'],
};
const media = v => v.reduce((a, b) => a + b, 0) / v.length;
const suma = v => v.reduce((a, b) => a + b, 0);

/* Clasificación escolar habitual, con los umbrales más corrientes en los libros de texto */
function clima({ t, p }, canarias) {
  const tm = media(t),
    total = suma(p),
    secos = p.filter((v, i) => v < 2 * t[i]).length,
    frio = Math.min(...t),
    amplitud = Math.max(...t) - frio;
  const nombre =
    frio <= 2 && Math.max(...t) < 22
      ? 'De montaña'
      : canarias
        ? 'Subtropical de Canarias'
        : total >= 800 && secos <= 2
          ? 'Oceánico'
          : total < 300
            ? 'Mediterráneo seco o estepario'
            : frio < 6 || amplitud > 16
              ? 'Mediterráneo de interior'
              : 'Mediterráneo de costa';
  return { tm, total, secos, frio, amplitud, nombre };
}
const X = i => 122 + i * 64,
  Y = v => 400 - v * 1.72;

export default {
  titulo: 'Climas y vegetación de España',
  curso: '2.º',
  texto: 'Comenta climogramas reales, cambia la altitud y mira qué clima y qué plantas salen.',
  simulador: true,
  cursos: {
    2: [
      'Comentar un climograma es responder a cinco preguntas: precipitación total, reparto en el año, temperatura media, amplitud térmica y meses secos. Con ellas deduces el clima, y después lo explicas con sus factores.',
      'Un mes es seco si la precipitación en milímetros es menor que el doble de la temperatura en grados: P < 2T, el criterio de Gaussen. En la gráfica, la línea de temperatura queda por encima de la barra.',
      'Los factores: la latitud, que pone a España bajo el frente polar en invierno y el anticiclón de las Azores en verano; el relieve, que frena los vientos húmedos; la altitud; y la distancia al mar, que aumenta la amplitud.',
      'La vegetación responde al clima y al suelo. Tres regiones: eurosiberiana (caducifolio), mediterránea (perennifolio) y macaronésica, en Canarias.',
    ],
    mas2: [
      [
        'Los umbrales no son leyes',
        'Que el límite entre oceánico y mediterráneo esté en 800 mm es un convenio de los libros. Otras clasificaciones, como la de Köppen, trazan otras fronteras.',
      ],
      [
        'El gradiente térmico',
        'La temperatura baja unos 0,65 °C cada 100 m. Este modelo solo cambia la temperatura. En la realidad, con la altitud también suele aumentar la precipitación.',
      ],
      [
        'Pisos de vegetación',
        'Al subir una montaña se pasa por varios bosques en pocos kilómetros. Ese escalonamiento se llama cliserie, y es distinto en la solana y en la umbría.',
      ],
      [
        'Los datos',
        'Valores normales de AEMET del periodo 1991-2020, redondeados. Con el cambio climático, las medias de periodos anteriores son más bajas.',
      ],
    ],
  },
  dibujo: lamina('#f1f5f9', d => {
    [44, 34, 36, 40, 24, 12, 5, 8, 22, 42, 50, 46].forEach((h, i) => d.caja(17 + i * 10.6, 80 - h, 7.5, h, '#3b82f6'));
    d.linea(
      [60, 58, 54, 50, 42, 32, 24, 24, 32, 44, 54, 59].map((y, i) => [21 + i * 10.6, y]),
      '#dc2626',
      3.5,
    );
    d.segmento(12, 81, 148, 81, '#475569', 2.5);
  }),
  lab: {
    pestana: 'Comentario',
    inicio: { c: 'madrid', a: 0 },
    muestra: { c: 'palma' },
    mandos: [
      {
        id: 'c',
        nombre: 'Estación',
        opciones: CIUDADES.map(q => [q.id, q.nombre.replace('Puerto de ', '').replace('Santa Cruz de ', '')]),
      },
      ['a', 'Subir por encima de la estación', 0, 2000, 100, 'm'],
    ],
    calcula({ c, a }) {
      const q = CIUDADES.find(d => d.id === c),
        t = q.t.map(v => v - (GRADIENTE * a) / 100);
      return { q, t, p: q.p, altitud: SITIO[c][0] + a, planta: SITIO[c][1], ...clima({ t, p: q.p }, q.canarias) };
    },
    etiqueta: s =>
      `Climograma de ${s.q.nombre}: ${numero(s.total)} milímetros al año y ${numero(s.tm, 1)} grados de media`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      serie(
        5,
        i =>
          segmento(84, Y(i * 40), 862, Y(i * 40), '#e2e8f0', 1.5) +
          texto(i * 40, 76, Y(i * 40) + 6, 17, AZUL, 'end') +
          texto(i * 20, 870, Y(i * 40) + 6, 17, ROJO, 'start'),
      ) +
      texto('Precipitación (mm)', 20, 40, 19, AZUL, 'start') +
      texto('Temperatura (°C)', 940, 40, 19, ROJO, 'end') +
      rotulo(s.a ? `${s.q.nombre}, ${s.a} m más arriba` : s.q.nombre, 480, 72, 24, TINTA) +
      s.p.map((v, i) => (v < 2 * s.t[i] ? rect(X(i) - 32, 96, 64, 304, '#fef3c7') : '')).join('') +
      s.p.map((v, i) => rect(X(i) - 21, Y(v), 42, Y(0) - Y(v), '#3b82f6')).join('') +
      segmento(84, Y(0), 862, Y(0), GRIS, 2.5) +
      linea(
        s.t.map((v, i) => [X(i), Y(2 * v)]),
        ROJO,
        5,
      ) +
      s.t.map((v, i) => circ(X(i), Y(2 * v), 6, ROJO)).join('') +
      MESES.map((m, i) => texto(m[0].toUpperCase(), X(i), 434, 19, GRIS)).join(''),
    nota: 'La escala de precipitación es el doble que la de temperatura. Los meses secos tienen el fondo amarillo.',
    dice: s =>
      `${s.nombre}. ${s.secos ? `${s.secos} ${s.secos === 1 ? 'mes seco' : 'meses secos'}` : 'Ningún mes seco'} y ${numero(s.amplitud, 1)} °C de amplitud.`,
    panel: s => ({
      lema: s.nombre,
      texto: s.a ? 'La vegetación de la estación ya no vale aquí arriba: al subir cambia el piso.' : s.planta,
      datos: [
        ['Altitud', `${numero(s.altitud)} m`],
        ['Precipitación total', `${numero(s.total)} mm`],
        ['Temperatura media', `${numero(s.tm, 1)} °C`],
        ['Mes más frío', `${numero(s.frio, 1)} °C`],
        ['Amplitud térmica', `${numero(s.amplitud, 1)} °C`],
        ['Meses secos', s.secos],
      ],
    }),
    misiones: [
      [
        'Encuentra la estación con menor amplitud térmica.',
        'El mar suaviza, y la latitud también.',
        'Canarias: el océano y la corriente fría mantienen la temperatura casi igual.',
        s => s.c === 'tenerife' && !s.a,
      ],
      [
        'Busca un clima sin ningún mes seco.',
        'Mira al norte, donde el frente polar llega también en verano.',
        'En el clima oceánico llueve todo el año, con un mínimo en verano.',
        s => !s.secos && s.nombre === 'Oceánico',
      ],
      [
        'Encuentra ocho meses secos o más en una estación de la península.',
        'Está a resguardo de los vientos húmedos del oeste.',
        'Las sierras Béticas hacen de barrera: Almería es el lugar más seco.',
        s => s.secos >= 8 && s.c === 'almeria',
      ],
      [
        'Partiendo de Madrid, sube hasta que el clima sea de montaña.',
        'El mes más frío tiene que quedarse en 2 °C o menos y el verano, por debajo de 22 °C.',
        'Con 0,65 °C cada 100 m bastan unos cientos de metros.',
        s => s.c === 'madrid' && s.nombre === 'De montaña',
      ],
      [
        'Compara interior y costa: busca la mayor amplitud térmica.',
        'Lejos del mar no hay nada que suavice.',
        'Madrid roza los 20 °C de diferencia entre enero y julio.',
        s => s.c === 'madrid' && s.a === 100,
      ],
    ],
  },
};
