/* Varias actividades cortas. Los tipos que hay y sus datos están explicados en src/componentes/Taller.vue,
   y hay un ejemplo de cada uno en docs/COMPONENTES.md. */
import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: '__TITULO__',
  curso: '__CURSO__',
  texto: 'Una frase que diga qué se hace.',
  /* La explicación de cada curso. Los detalles de `masN` salen desde el curso N */
  cursos: {
    __CURSOS__,
  },
  /* La imagen de la portada, en una hoja de 160 × 90. Una sola idea, que se reconozca en pequeño */
  dibujo: lamina('#e0f2fe', d => {
    d.caja(40, 20, 80, 50, '#ffffff', { trazo: '#0369a1', g: 3, r: 4 });
    d.texto('A B C', 80, 46, 20, '#0369a1');
  }),
  taller: {
    pestana: 'Datos',
    /* De 3 a 5. Cada actividad es una misión: [qué hay que conseguir, pista, qué se ha aprendido] */
    retos: [
      {
        nombre: 'Clasifica',
        tipo: 'clasifica',
        mision: ['Separa animales y plantas.', 'Piensa quién se mueve.', 'Los dos son seres vivos.'],
        cajas: [
          ['a', 'Animales'],
          ['p', 'Plantas'],
        ],
        /* [nombre, caja, por qué va ahí] */
        cosas: [
          ['Pino', 'p', 'fabrica su alimento.'],
          ['Rana', 'a', 'come insectos.'],
          ['Musgo', 'p', 'es una planta sin flores.'],
        ],
      },
      {
        nombre: 'Ordena',
        tipo: 'ordena',
        mision: ['Ordena de menor a mayor.', 'Pasa todo a metros.', 'Con la misma unidad es fácil comparar.'],
        /* Ya en su orden: la página las baraja */
        cosas: [
          ['20 cm', '0,2 m'],
          ['3 m', '3 m'],
          ['40 m', '40 m'],
          ['1 km', '1.000 m'],
        ],
      },
      {
        nombre: 'Construye',
        tipo: 'compone',
        mision: ['Construye la frase.', 'Empieza por quien hace la acción.', 'El verbo concuerda con el sujeto.'],
        frases: [
          {
            pide: 'Ordena la frase.',
            piezas: ['Las ranas', 'saltan'],
            sobran: ['salta'],
            explica: 'Son varias: saltan.',
          },
        ],
      },
      {
        nombre: 'Responde',
        tipo: 'responde',
        mision: ['Contesta a la pregunta.', 'Descarta las que no pueden ser.', 'La respuesta está en la explicación.'],
        /* La primera opción es la correcta: la página las baraja */
        preguntas: [{ p: '¿Cuántas patas tiene una rana?', ops: ['4', '6', '8'], explica: 'Es un vertebrado.' }],
      },
    ],
  },
};
