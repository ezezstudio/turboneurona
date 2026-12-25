import { cartel } from '../../../motor/dibujo.js';

const c = (cita, bien, a, b, explica) => ({ cita, p: '¿Qué palabra encaja?', ops: [bien, a, b], explica });

export default {
  titulo: 'Palabras que van juntas',
  curso: '2.º y 3.º',
  texto: 'Haz que el nombre, el adjetivo y el verbo se pongan de acuerdo.',
  cursos: {
    2: [
      'Las palabras que van juntas se ponen de acuerdo. Decimos «la gata blanca», no «la gata blanco».',
      'Masculino y femenino son el género. Uno o varios es el número.',
    ],
    3: [
      'El artículo y el adjetivo tienen el mismo género y número que el nombre: «unos árboles altos».',
      'El verbo se pone de acuerdo con quien hace la acción: «el niño corre», «los niños corren». Eso se llama concordancia.',
    ],
    mas3: [
      [
        'Cuidado con «el agua»',
        'Decimos «el agua fría»: «agua» es femenino, pero empieza por «a» fuerte y se pone «el» para que suene mejor. El adjetivo sigue en femenino.',
      ],
    ],
  },
  dibujo: cartel('#fce7f3', ['la gata blanca', ['las gatas blancas', '#be185d']], '#be185d'),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'Nombre y adjetivo',
        tipo: 'responde',
        ayuda: [
          ['Uno, masculino', 'gato blanco'],
          ['Una, femenino', 'gata blanca'],
          ['Varios', 'gatos blancos'],
          ['Varias', 'gatas blancas'],
        ],
        mision: [
          'Completa con el adjetivo que encaja.',
          'Pregúntate si es uno o varios, y masculino o femenino.',
          'El adjetivo copia el género y el número del nombre.',
        ],
        preguntas: [
          c('Las flores son ___.', 'amarillas', 'amarillos', 'amarilla', '«Flores» es femenino y son varias.'),
          c('Tengo un jersey ___.', 'rojo', 'roja', 'rojos', '«Jersey» es masculino y es uno.'),
          c('El agua está ___.', 'fría', 'frío', 'fríos', '«Agua» es femenino, aunque lleve «el».'),
          c(
            'Unos coches y una moto muy ___.',
            'rápidos',
            'rápidas',
            'rápida',
            'Si hay masculino y femenino juntos, se usa el masculino plural.',
          ),
        ],
      },
      {
        nombre: 'Quién hace la acción',
        tipo: 'responde',
        ayuda: [
          ['yo', 'canto'],
          ['tú', 'cantas'],
          ['él, ella', 'canta'],
          ['nosotros', 'cantamos'],
          ['vosotros', 'cantáis'],
          ['ellos, ustedes', 'cantan'],
        ],
        mision: [
          'Elige el verbo que encaja con cada persona.',
          'Cambia el nombre por «él» o por «ellos».',
          'El verbo dice, con su final, quién hace la acción.',
        ],
        preguntas: [
          c('Los perros ___ en el parque.', 'corren', 'corre', 'corremos', 'Los perros son «ellos».'),
          c('Mi hermana y yo ___ un bizcocho.', 'hacemos', 'hacen', 'hago', '«Mi hermana y yo» es «nosotros».'),
          c(
            'La gente ___ en la plaza.',
            'baila',
            'bailan',
            'bailamos',
            '«Gente» son muchas personas, pero la palabra está en singular.',
          ),
          c('¿Tú ___ mañana?', 'vienes', 'viene', 'venís', '«Tú» lleva una «s» al final.'),
        ],
      },
      {
        nombre: 'De uno a varios',
        tipo: 'compone',
        mision: [
          'Pon frases en plural.',
          'Si cambia el nombre, cambian también los demás.',
          'Todas las palabras cambian a la vez, como un equipo.',
        ],
        frases: [
          {
            pide: 'El lápiz azul → varios',
            piezas: ['Los', 'lápices', 'azules'],
            sobran: ['azul', 'El'],
            explica: 'Lápiz, lápices: la «z» pasa a «c».',
          },
          {
            pide: 'La niña está contenta → varias',
            piezas: ['Las', 'niñas', 'están', 'contentas'],
            sobran: ['está', 'contenta'],
            explica: 'Han cambiado las cuatro palabras.',
          },
          {
            pide: 'Un pez nada rápido → varios',
            piezas: ['Unos', 'peces', 'nadan', 'rápido'],
            sobran: ['rápidos', 'nada'],
            explica: 'Aquí «rápido» dice cómo nadan y no cambia.',
          },
        ],
      },
    ],
  },
};
