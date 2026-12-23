/* Una frase por caso. `c` son los huecos donde hay coma, contando desde 1: tras la palabra 1, 2… */
export const CASOS = [
  {
    id: 'comer',
    palabras: ['Vamos', 'a', 'comer', 'niños'],
    fin: '.',
    lecturas: [
      { c: '', dice: '¡Socorro! Alguien va a comerse a los niños.' },
      { c: '3', dice: 'Alguien llama a los niños porque la comida está lista.' },
    ],
    regla: 'El nombre de la persona a la que hablas, el vocativo, va entre comas.',
  },
  {
    id: 'esperar',
    palabras: ['No', 'espere'],
    fin: '.',
    lecturas: [
      { c: '', dice: 'Le piden que no espere, que se vaya ya.' },
      { c: '1', dice: 'Le piden que espere, que no se vaya.' },
    ],
    regla: 'La coma separa el «no» que responde de lo que viene después.',
  },
  {
    id: 'perdon',
    palabras: ['Perdón', 'imposible', 'castigarlo'],
    fin: '.',
    lecturas: [
      { c: '1', dice: 'Está perdonado: no se le puede castigar.' },
      { c: '2', dice: 'No hay perdón: recibirá un castigo.' },
    ],
    regla: 'La coma separa dos ideas. Según dónde la pongas, una se queda con la palabra «imposible».',
  },
  {
    id: 'alumnos',
    palabras: ['Los', 'alumnos', 'que', 'llegaron', 'tarde', 'esperaron', 'fuera'],
    fin: '.',
    lecturas: [
      { c: '', dice: 'Solo esperaron fuera los que llegaron tarde. Los demás entraron.' },
      { c: '2,5', dice: 'Todos los alumnos llegaron tarde y todos esperaron fuera.' },
    ],
    regla: 'Entre comas va una explicación que se podría quitar. Sin comas, dice a cuáles nos referimos.',
  },
  {
    id: 'lista',
    palabras: ['Compra', 'pan', 'de', 'ajo', 'queso', 'y', 'tomate'],
    fin: '.',
    lecturas: [{ c: '4', dice: 'Hay que comprar tres cosas: pan de ajo, queso y tomate.' }],
    regla: 'La coma separa los elementos de una lista. Antes de la «y» final no se pone.',
  },
];
export function lee(caso, comas) {
  return caso.lecturas.find(l => l.c === [...comas].sort().join(','));
}
export function escribe(caso, comas) {
  return caso.palabras.map((p, i) => p + (comas.includes(i + 1) ? ',' : '')).join(' ') + caso.fin;
}
