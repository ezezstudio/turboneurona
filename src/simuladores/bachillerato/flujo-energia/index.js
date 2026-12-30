import { TINTA, GRIS, ROJO, rect, circ, texto, flecha, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const N = ['Productores', 'Herbívoros', 'Carnívoros', 'Superpredadores'],
  C = ['#16a34a', '#84cc16', '#f59e0b', '#dc2626'];

export default {
  titulo: 'El flujo de energía',
  curso: '1.º',
  texto: 'Reparte la energía entre los niveles de un ecosistema.',
  simulador: true,
  cursos: {
    1: [
      'La energía entra en un ecosistema como luz. Los productores solo fijan en materia orgánica cerca del 1 % de la que reciben. Eso es la producción primaria bruta; si se resta lo que gastan al respirar, queda la neta.',
      'De cada nivel al siguiente pasa alrededor del 10 %. El resto se pierde como calor al respirar, o acaba en restos que aprovechan los descomponedores. Por eso las cadenas son cortas.',
      'La materia se recicla; la energía, no: entra, se degrada y sale en forma de calor.',
    ],
    mas1: [
      [
        'Pirámides al revés',
        'Las de energía nunca se invierten. Las de biomasa, a veces sí: en el mar, el fitoplancton pesa menos que lo que se lo come, pero se renueva en días.',
      ],
      [
        'Lo que comes',
        'Producir un kilo de carne de vacuno necesita muchos kilos de pienso. Comer más abajo en la cadena alimenta a más gente con la misma tierra.',
      ],
      [
        'Bioacumulación',
        'El mercurio no se pierde con el calor: se concentra. Por eso hay más en el atún que en la sardina.',
      ],
    ],
  },
  lab: {
    pestana: 'El ecosistema',
    inicio: { l: 5000, f: 1, e: 10, n: 3 },
    muestra: { n: 4 },
    mandos: [
      ['l', 'Luz que llega', 1000, 8000, 100, 'MJ/m² al año'],
      ['f', 'La fotosíntesis fija', 0.1, 4, 0.1, '%'],
      ['e', 'Pasa al nivel siguiente', 2, 25, 1, '%'],
      ['n', 'Niveles', 2, 4, 1, ''],
    ],
    calcula(E) {
      const p = (E.l * E.f) / 100,
        v = Array.from({ length: E.n }, (_, i) => p * (E.e / 100) ** i);
      return { v, ul: v.at(-1), f1: (v.at(-1) / E.l) * 100, per: (100 * 2500) / v.at(-1) };
    },
    etiqueta: s => `Al último nivel llegan ${numero(s.ul * 1000, 0)} kilojulios`,
    dibuja(s) {
      const m = s.v[0],
        h = 78,
        fm = v =>
          v >= 1 ? `${numero(v, 1)} MJ` : v >= 0.001 ? `${numero(v * 1000, 1)} kJ` : `${numero(v * 1e6, 0)} J`;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        circ(76, 70, 38, '#facc15') +
        serie(8, i =>
          segmento(
            76 + 46 * Math.cos(i * 0.785),
            70 + 46 * Math.sin(i * 0.785),
            76 + 60 * Math.cos(i * 0.785),
            70 + 60 * Math.sin(i * 0.785),
            '#facc15',
            5,
          ),
        ) +
        texto(`${numero(s.l, 0)} MJ`, 76, 158, 22) +
        flecha(76, 176, 76, 400, '#eab308', 5 + s.f * 3) +
        s.v
          .map((v, i) => {
            const w = Math.max(3, (v / m) * 520),
              y = 388 - i * (h + 14);
            return (
              rect(430 - w / 2, y, w, h, C[i]) +
              texto(N[i], i ? 460 + w / 2 : 430, i ? y + 34 : y + 36, 24, i ? TINTA : '#fff', i ? 'start' : 'middle') +
              texto(fm(v), i ? 460 + w / 2 : 430, i ? y + 62 : y + 64, 23, i ? GRIS : '#fff', i ? 'start' : 'middle') +
              (i < s.v.length - 1 ? texto(`${numero(s.e, 0)} %`, 330, y - 12, 20, GRIS) : '') +
              flecha(780, y + h / 2, 880, y + h / 2, ROJO, i ? 5 : 11)
            );
          })
          .join('') +
        texto('calor', 890, 372, 22, ROJO, 'end')
      );
    },
    nota: 'Datos por metro cuadrado y año. El ancho de cada barra es proporcional a su energía. El 10 % es una media: varía mucho.',
    panel: s => ({
      cifra: ['Llega al último nivel', `${numero(s.f1, 5)} % de la luz`],
      datos: [
        ['Producción', `${numero(s.v[0], 0)} MJ/m²`],
        ['Al último', `${numero(s.ul * 1000, 1)} kJ/m²`],
        ['Terreno para un animal que gasta 2.500 MJ al año', `${numero(2500 / s.ul, 0)} m²`],
      ],
    }),
    misiones: [
      [
        'Haz que haya cuatro niveles y mira cuánto terreno necesita un superpredador.',
        'Fíjate en el último dato del panel.',
        'Kilómetros cuadrados: por eso hay tan pocos lobos y águilas.',
        s => s.n === 4,
      ],
      [
        'Consigue la producción de una selva: más de 100 MJ por metro cuadrado.',
        'Mucha luz y una fotosíntesis eficaz.',
        'Calor, agua y luz todo el año.',
        s => s.v[0] > 100,
      ],
      [
        'Haz un desierto: menos de 10 MJ de producción aunque sobre la luz (6.000 o más).',
        'Falta agua para la fotosíntesis.',
        'La luz no es lo único: el agua es el factor limitante.',
        s => s.l >= 6000 && s.v[0] < 10,
      ],
      [
        'Con cuatro niveles, haz que llegue al último más de 0,4 MJ.',
        'Sube la eficiencia entre niveles.',
        'Pasa del 10 al 20 % y llega ocho veces más: el efecto se multiplica en cada paso.',
        s => s.n === 4 && s.ul > 0.4,
      ],
    ],
  },
};
