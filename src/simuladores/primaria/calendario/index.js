import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Días, meses y estaciones',
  curso: '1.º y 2.º',
  texto: 'Ordena la semana, el año y las estaciones.',
  cursos: {
    1: [
      'Una semana tiene 7 días. Aquí empieza en lunes; en algunos países, en domingo.',
      'El año tiene cuatro estaciones: primavera, verano, otoño e invierno.',
    ],
    2: [
      'Un año tiene 12 meses y 365 días. Cada cuatro años, casi siempre, hay uno de 366: el año bisiesto.',
      'Unos meses tienen 31 días y otros, 30. Febrero tiene 28, o 29 si el año es bisiesto.',
    ],
    mas2: [
      [
        'En la otra mitad del mundo',
        'Las estaciones van al revés. En España y en México el verano empieza en junio; en Argentina y en Chile, en diciembre. Cerca del ecuador casi no se notan.',
      ],
      [
        'Un truco con los nudillos',
        'Cierra el puño y di los meses tocando nudillo, hueco, nudillo… Los que caen en un nudillo tienen 31 días. Julio y agosto caen los dos en nudillo.',
      ],
    ],
  },
  dibujo: lamina('#fee2e2', d => {
    d.caja(46, 18, 68, 58, '#fff', { trazo: '#475569', r: 4 });
    d.caja(46, 18, 68, 16, '#dc2626', { r: 4 });
    for (let i = 0; i < 10; i++)
      d.caja(53 + (i % 5) * 11.5, 41 + Math.floor(i / 5) * 15, 8, 9, i === 6 ? '#0369a1' : '#cbd5e1', { r: 1 });
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'La semana',
        tipo: 'ordena',
        pide: 'Toca los días en orden. Empieza por el lunes.',
        mision: [
          'Ordena los días de la semana.',
          'Piensa en el día que empiezan las clases.',
          'Después del domingo vuelve a ser lunes.',
        ],
        explica: 'Y después del domingo, otra vez lunes.',
        cosas: [
          ['Lunes', ''],
          ['Martes', ''],
          ['Miércoles', 'Está en el centro.'],
          ['Jueves', ''],
          ['Viernes', 'Último día de clase.'],
          ['Sábado', 'Fin de semana.'],
          ['Domingo', 'Fin de semana.'],
        ],
      },
      {
        nombre: 'El año',
        tipo: 'ordena',
        pide: 'Toca los meses en orden, desde enero.',
        mision: [
          'Ordena los doce meses.',
          'El año empieza en enero y la Navidad está en diciembre.',
          'Doce meses hacen un año.',
        ],
        cosas: [
          ['Enero', '31 días. Empieza el año.'],
          ['Febrero', '28 días, o 29.'],
          ['Marzo', '31 días.'],
          ['Abril', '30 días.'],
          ['Mayo', '31 días.'],
          ['Junio', '30 días.'],
          ['Julio', '31 días.'],
          ['Agosto', '31 días.'],
          ['Septiembre', '30 días.'],
          ['Octubre', '31 días.'],
          ['Noviembre', '30 días.'],
          ['Diciembre', '31 días. Acaba el año.'],
        ],
      },
      {
        nombre: 'Las estaciones',
        tipo: 'clasifica',
        cajas: [
          ['p', 'Primavera'],
          ['v', 'Verano'],
          ['o', 'Otoño'],
          ['i', 'Invierno'],
        ],
        mision: [
          'Pon cada cosa en su estación.',
          'Piensa en la ropa que llevas y en si hace frío o calor.',
          'La naturaleza cambia a la vez que el tiempo.',
        ],
        cosas: [
          ['Salen las flores', 'p', 'los días se alargan y hace menos frío.'],
          ['Playa y calor', 'v', 'es la estación más calurosa.'],
          ['Caen las hojas', 'o', 'muchos árboles se preparan para el frío.'],
          ['Nieve y bufanda', 'i', 'es la estación más fría.'],
          ['Castañas', 'o', 'maduran en otoño.'],
          ['Helados y sombra', 'v', 'hace calor y apetece refrescarse.'],
          ['Guantes y gorro', 'i', 'protegen del frío.'],
          ['Nacen muchos pajaritos', 'p', 'hay comida para alimentarlos.'],
        ],
      },
    ],
  },
};
