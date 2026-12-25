/* Los tres niveles de la web. Cada uno tiene su carpeta, con su catalogo.js y sus simuladores.
   dibujos: el simulador que da su dibujo a cada curso, para elegir curso. */
export const NIVELES = [
  {
    id: 'primaria',
    nombre: 'Primaria',
    edad: 'De 6 a 12 años',
    cursos: [1, 2, 3, 4, 5, 6],
    texto: 'Tocar, contar, ordenar y descubrir cómo funciona lo que nos rodea.',
    dibujos: {
      1: 'animales',
      2: 'silabas',
      3: 'hora',
      4: 'planta',
      5: 'ecosistema',
      6: 'engranajes',
    },
  },
  {
    id: 'eso',
    nombre: 'ESO',
    edad: 'De 12 a 16 años',
    cursos: [1, 2, 3, 4],
    texto: 'Medir, calcular y comprobar: las primeras leyes, con sus fórmulas y sus gráficas.',
    dibujos: {
      1: 'celula',
      2: 'feudo',
      3: 'nutricion',
      4: 'habitable',
    },
  },
  {
    id: 'bachillerato',
    nombre: 'Bachillerato',
    edad: 'De 16 a 18 años',
    cursos: [1, 2],
    texto: 'Modelos completos, con las ecuaciones y los datos que se usan en 1.º y en 2.º.',
    dibujos: {
      1: 'tiro',
      2: 'relatividad',
    },
  },
];
export const nivelDe = id => NIVELES.find(n => n.id === id);
