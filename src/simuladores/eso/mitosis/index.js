import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Mitosis y meiosis',
  curso: '4.º',
  texto: 'Ordena las fases y compara lo que sale de cada división.',
  cursos: {
    4: [
      'La mitosis hace dos células iguales a la primera. Sirve para crecer y para reparar tejidos. La meiosis hace cuatro células con la mitad de cromosomas. Sirve para formar óvulos y espermatozoides.',
      'Una célula humana tiene 46 cromosomas. Un gameto tiene 23. Al unirse dos gametos, vuelven a ser 46.',
    ],
    mas4: [
      [
        'Todos distintos',
        'En la meiosis, los cromosomas de cada pareja intercambian trozos y se reparten al azar. Por eso los hermanos no son iguales, salvo los gemelos.',
      ],
      ['Cuando no para', 'El cáncer empieza cuando unas células pierden el control de su división.'],
    ],
  },
  dibujo: lamina('#ede9fe', d => {
    d.circulo(52, 45, 26, '#fff', { trazo: '#7c3aed', g: 2.5 });
    d.circulo(108, 45, 26, '#fff', { trazo: '#7c3aed', g: 2.5 });
    for (const x of [46, 102]) {
      d.linea(
        [
          [x, 34],
          [x + 5, 45],
          [x, 56],
        ],
        '#dc2626',
        4,
      );
      d.linea(
        [
          [x + 14, 38],
          [x + 9, 46],
          [x + 14, 54],
        ],
        '#0369a1',
        4,
      );
    }
  }),
  taller: {
    pestana: 'Las fases',
    retos: [
      {
        nombre: 'La mitosis',
        tipo: 'ordena',
        pide: 'Empieza antes de que la célula se divida.',
        mision: [
          'Ordena las fases de la mitosis.',
          'Antes de repartir el ADN hay que copiarlo.',
          'Profase, metafase, anafase y telofase: PMAT.',
        ],
        cosas: [
          ['Interfase', 'La célula copia su ADN.'],
          ['Profase', 'Los cromosomas se hacen visibles y desaparece el núcleo.'],
          ['Metafase', 'Los cromosomas se colocan en el centro.'],
          ['Anafase', 'Las cromátidas se separan hacia los polos.'],
          ['Telofase', 'Se forman dos núcleos.'],
          ['Citocinesis', 'El citoplasma se parte: hay dos células.'],
        ],
      },
      {
        nombre: '¿Mitosis o meiosis?',
        tipo: 'clasifica',
        cajas: [
          ['mi', 'Mitosis'],
          ['me', 'Meiosis'],
          ['a', 'Las dos'],
        ],
        mision: [
          'Compara los dos tipos de división.',
          'Una hace copias y la otra, gametos.',
          'La meiosis son dos divisiones seguidas con una sola copia del ADN.',
        ],
        cosas: [
          ['Salen 2 células', 'mi', 'es una sola división.'],
          ['Salen 4 células', 'me', 'son dos divisiones.'],
          ['Las células hijas son distintas entre sí', 'me', 'hay intercambio y reparto al azar.'],
          ['Repara una herida', 'mi', 'hacen falta células iguales.'],
          ['Antes se copia el ADN', 'a', 'ocurre en la interfase, en los dos casos.'],
          ['Reduce a la mitad los cromosomas', 'me', 'de 46 pasa a 23.'],
          ['Ocurre en ovarios y testículos para dar gametos', 'me', 'es su función.'],
          ['Hace crecer una raíz', 'mi', 'es donde mejor se ve al microscopio.'],
        ],
      },
      {
        nombre: 'Cuenta cromosomas',
        tipo: 'responde',
        mision: [
          'Haz cuatro cuentas de cromosomas.',
          'La mitosis conserva el número; la meiosis lo divide entre dos.',
          '2n es una célula con parejas, y n, una con un cromosoma de cada pareja.',
        ],
        preguntas: [
          {
            p: 'Una célula de la piel humana tiene 46. Tras la mitosis, ¿cuántos tiene cada hija?',
            ops: ['46', '23', '92'],
            explica: 'Antes de dividirse copia el ADN.',
          },
          {
            p: 'El perro tiene 78. ¿Cuántos tiene un espermatozoide de perro?',
            ops: ['39', '78', '156'],
            explica: 'Es la mitad: 78 : 2.',
          },
          {
            p: 'El gameto de una planta tiene 7. ¿Cuántos tiene una célula de su hoja?',
            ops: ['14', '7', '28'],
            explica: 'La hoja tiene las parejas completas.',
          },
          {
            p: '¿Qué pasaría si los gametos se hicieran por mitosis?',
            ops: ['El número se doblaría en cada generación', 'No pasaría nada', 'Se quedaría en la mitad'],
            explica: '46 + 46 serían 92, y en la siguiente, 184.',
          },
        ],
      },
    ],
  },
};
