import { TINTA, GRIS, ROJO, rect, elipse, camino, poli, serie, gira, segmento } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const F = '#e7e5e4',
  E1 = '#a8a29e';
const irr =
  rect(0, 0, 960, 360, '#fff') +
  serie(5, a =>
    serie(13, i => {
      const n = 13,
        r0 = 44 + a * 28,
        r1 = r0 + 20,
        g = 0.13 + ((i * 7 + a * 3) % 5) * 0.03,
        t0 = (i / n) * 6.283 + a * 0.21,
        t1 = t0 + 6.283 / n - g;
      return poli(
        [
          [r0, t0],
          [r0, t1],
          [r1, t1 + 0.05],
          [r1, t0 - 0.04],
        ].map(([r, t]) => [480 + 1.7 * r * Math.cos(t), 180 + r * Math.sin(t)]),
        a > 3 ? '#d6d3d1' : E1,
      );
    }),
  ) +
  rect(462, 166, 36, 28, ROJO) +
  elipse(480, 180, 312, 174, 'none', { trazo: TINTA, g: 5 });
const orto =
  rect(0, 0, 960, 360, '#fff') +
  serie(12, i =>
    serie(
      4,
      j =>
        poli(
          [
            [0, 9],
            [9, 0],
            [61, 0],
            [70, 9],
            [70, 69],
            [61, 78],
            [9, 78],
            [0, 69],
          ].map(([x, y]) => [18 + i * 80 - 0 + x, 8 + j * 88 + y]),
          E1,
        ) + rect(38 + i * 80, 26 + j * 88, 30, 42, '#bbf7d0'),
    ),
  ) +
  segmento(0, 345, 960, 20, '#fff', 22);
const jard =
  rect(0, 0, 960, 360, '#dcfce7') +
  serie(3, j =>
    camino(`M0 ${70 + j * 110}Q240 ${10 + j * 110} 480 ${70 + j * 110}T960 ${70 + j * 110}`, 'none', {
      trazo: '#fff',
      g: 18,
    }),
  ) +
  serie(3, j =>
    serie(19, i => {
      const x = 30 + i * 50,
        y = 70 + j * 110 - 30 * Math.sin((x / 960) * 6.283);
      return rect(x - 11, y - 38, 22, 18, ROJO) + rect(x - 11, y + 20, 22, 18, ROJO);
    }),
  );
const bloq =
  rect(0, 0, 960, 360, '#ecfccb') +
  serie(5, i =>
    serie(3, j =>
      gira(i % 2 ? 0 : 90, 110 + i * 185, 65 + j * 115, rect(60 + i * 185, 52 + j * 115, 100, 26, '#64748b')),
    ),
  ) +
  segmento(0, 180 + 60, 960, 240, '#fff', 12);
const cent =
  rect(0, 0, 960, 360, '#f1f5f9') +
  segmento(0, 330, 960, 60, '#94a3b8', 26) +
  segmento(0, 330, 960, 60, '#fff', 3, { guion: true }) +
  rect(320, 40, 230, 110, '#60a5fa') +
  serie(6, i => rect(330 + i * 36, 165, 30, 16, '#e2e8f0', { trazo: GRIS })) +
  rect(620, 210, 280, 110, '#fbbf24') +
  serie(9, i => serie(3, j => rect(80 + i * 22, 60 + j * 34, 15, 24, j % 2 ? '#fff' : '#cbd5e1', { trazo: GRIS })));

export default {
  titulo: 'Leer el plano de una ciudad',
  curso: '2.º',
  texto: 'Reconoce cascos, ensanches y barrios por su trazado.',
  cursos: {
    2: [
      'El plano de una ciudad cuenta su historia. En el centro suele estar el casco antiguo, de calles estrechas e irregulares, a menudo rodeado por el dibujo de una muralla que ya no está.',
      'En el siglo XIX se derribaron murallas y se construyeron ensanches, con calles rectas en cuadrícula: el de Cerdà en Barcelona (1860) y el de Castro en Madrid (1860).',
      'En el XX aparecieron los barrios obreros y los polígonos de bloques, las ciudades jardín y, más lejos, urbanizaciones, centros comerciales y polígonos industriales: la ciudad se vuelve dispersa.',
    ],
    mas2: [
      ['La Ciudad Lineal', 'Arturo Soria la proyectó en Madrid en 1892: una ciudad a los lados de un tranvía.'],
      [
        'Gentrificación',
        'Un barrio popular se pone de moda, suben los precios y sus vecinos de siempre se tienen que ir.',
      ],
      ['El PGOU', 'El Plan General de Ordenación Urbana decide qué se puede construir en cada sitio.'],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Reconoce la trama',
        tipo: 'responde',
        alto: 360,
        preguntas: [
          {
            p: '¿Qué zona de la ciudad es esta?',
            dibujo: irr,
            ops: ['El casco antiguo', 'Un ensanche', 'Un polígono de bloques'],
            explica: 'Calles estrechas e irregulares alrededor de un centro, y el rastro de una muralla.',
          },
          {
            p: '¿Y esta?',
            dibujo: orto,
            ops: ['Un ensanche del siglo XIX', 'Un barrio medieval', 'Una ciudad jardín'],
            explica: 'Manzanas iguales con las esquinas cortadas (chaflanes) y una diagonal: es el modelo de Cerdà.',
          },
          {
            p: '¿Qué es esto?',
            dibujo: jard,
            ops: ['Una zona de viviendas unifamiliares', 'Un casco antiguo', 'Un polígono industrial'],
            explica: 'Casas pequeñas con jardín, calles curvas y poca densidad.',
          },
          {
            p: '¿Y esto?',
            dibujo: bloq,
            ops: ['Un polígono de bloques de los años sesenta', 'Un ensanche', 'Una aldea'],
            explica:
              'Edificación abierta: bloques sueltos con espacios entre ellos. Se hicieron para alojar a quienes llegaban del campo.',
          },
          {
            p: '¿Y este último?',
            dibujo: cent,
            ops: ['Una zona comercial e industrial en la periferia', 'El centro histórico', 'Una ciudad jardín'],
            explica: 'Naves grandes, estacionamientos y una autopista: se llega en coche.',
          },
        ],
        mision: [
          'Reconoce las cinco tramas.',
          'Mira si las calles son rectas, qué tamaño tienen los edificios y cuánto espacio vacío hay.',
          'Ya sabes leer una ciudad desde el aire.',
        ],
      },
      {
        nombre: 'De dentro afuera',
        tipo: 'ordena',
        pide: 'Ordena las zonas según la época en la que se construyeron.',
        cosas: [
          ['Trazado romano, con cardo y decumano', 'Siglos I a. C. y después'],
          ['Trama islámica, con callejones sin salida', 'Desde el siglo VIII'],
          ['Plaza mayor porticada', 'Siglos XVI y XVII'],
          ['Ensanche en cuadrícula', 'Desde 1860'],
          ['Polígonos de bloques', 'Años cincuenta a setenta'],
          ['Urbanizaciones y centros comerciales junto a la autopista', 'Desde los años ochenta'],
        ],
        mision: [
          'Ordena las seis.',
          'Las más antiguas suelen estar en el centro.',
          'La ciudad crece como los anillos de un árbol.',
        ],
      },
      {
        nombre: 'Tipos de plano',
        tipo: 'clasifica',
        cajas: [
          ['ir', 'Irregular'],
          ['or', 'Ortogonal o en cuadrícula'],
          ['ra', 'Radiocéntrico'],
          ['li', 'Lineal'],
        ],
        cosas: [
          ['Casco antiguo de Toledo', 'ir', 'De origen islámico y sobre un cerro.'],
          ['Ensanche de Barcelona', 'or', 'Cerdà lo dibujó con manzanas de 113 metros de lado.'],
          ['Vitoria, en su almendra medieval', 'ra', 'Las calles rodean la colina en anillos.'],
          ['Trazado colonial de Lima', 'or', 'Calles rectas alrededor de la plaza mayor, desde 1535.'],
          ['Ciudad Lineal, de Arturo Soria', 'li', 'Un solo eje con casas a los lados.'],
          ['Albaicín, en Granada', 'ir', 'Callejones y adarves de época islámica.'],
          ['Un pueblo del Camino de Santiago, a lo largo de una calle', 'li', 'Creció junto al camino.'],
          ['La Carolina, en Jaén', 'or', 'La mandó hacer Carlos III para poblar Sierra Morena.'],
        ],
        mision: [
          'Clasifica las ocho.',
          'Las ciudades planeadas de una vez suelen ser regulares.',
          'El plano dice si la ciudad creció sola o la diseñó alguien.',
        ],
      },
      {
        nombre: 'Problemas de ciudad',
        tipo: 'decide',
        medidores: [
          ['v', 'Vivienda', 40],
          ['a', 'Aire limpio', 40],
          ['d', 'Dinero', 60],
        ],
        pasos: [
          {
            texto: 'Los alquileres suben y los jóvenes se van. Tienes suelo público junto al centro.',
            ops: [
              [
                'Construir vivienda pública en alquiler',
                { v: 25, d: -20 },
                'Tarda años, pero los precios de la zona se frenan.',
              ],
              [
                'Vender el suelo para oficinas',
                { d: 25, v: -10 },
                'Entra dinero, pero hay menos casas y más viajes al trabajo.',
              ],
              ['Hacer un parque', { a: 15, d: -10, v: -5 }, 'El barrio mejora… y se encarece.'],
            ],
          },
          {
            texto: 'El centro está lleno de coches.',
            ops: [
              [
                'Zona de bajas emisiones y más autobuses',
                { a: 25, d: -10 },
                'Hay protestas al principio. Luego baja el ruido.',
              ],
              [
                'Ampliar las calles para que haya menos atascos',
                { a: -15, d: -15 },
                'Caben más coches… y vienen más: es la demanda inducida.',
              ],
              ['No tocar nada', { a: -10 }, 'Los atascos siguen.'],
            ],
          },
          {
            texto: 'Una empresa ofrece 2.000 chalés a 15 kilómetros.',
            ops: [
              [
                'Aceptar',
                { v: 10, a: -20, d: 10 },
                'Cada familia necesita dos coches y hay que llevar agua, luz y autobuses lejos.',
              ],
              [
                'Rehabilitar los edificios vacíos del casco',
                { v: 20, a: 10, d: -20 },
                'Es más caro por vivienda, pero no gasta suelo.',
              ],
              ['Rechazarla y esperar', { v: -5 }, 'El problema sigue ahí.'],
            ],
          },
          {
            texto: 'Un barrio obrero del centro se pone de moda.',
            ops: [
              [
                'Limitar las viviendas turísticas',
                { v: 15, d: -5 },
                'Los vecinos se quedan. Algunos propietarios protestan.',
              ],
              ['Dejar hacer', { v: -15, d: 15 }, 'Llegan tiendas y turistas, y se van los vecinos.'],
              [
                'Más zonas verdes y transporte en toda la ciudad',
                { a: 15, d: -15, v: 5 },
                'Reparte el atractivo entre más barrios.',
              ],
            ],
          },
        ],
        meta: m => m.v >= 60 && m.a >= 60 && m.d >= 0,
        fin: m =>
          m.d < 0
            ? 'Te has quedado sin dinero para mantener lo que has hecho.'
            : m.v >= 60 && m.a >= 60
              ? 'Más vivienda y mejor aire sin arruinar a la ciudad.'
              : 'La ciudad funciona, pero algún problema sigue creciendo.',
        mision: [
          'Gobierna la ciudad: vivienda y aire a 60 o más, sin quedarte sin dinero.',
          'Lo que da dinero ahora suele costar vivienda o aire después.',
          'No hay una única buena solución: cada una reparte ventajas y costes.',
        ],
      },
    ],
  },
  dibujo: lamina('#f5f5f4', d => {
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) d.caja(74 + i * 17, 8 + j * 20, 13, 16, '#78716c');
    [
      [18, 30],
      [34, 24],
      [48, 34],
      [22, 48],
      [40, 50],
      [54, 54],
      [28, 64],
      [46, 68],
    ].forEach(([x, y], i) =>
      d.figura(
        [
          [x - 6, y - 4],
          [x + 5, y - 6],
          [x + 7, y + 4],
          [x - 4, y + 6],
        ],
        i === 4 ? '#dc2626' : '#a8a29e',
      ),
    );
  }),
};
