export const MISIONES = [
  {
    texto: 'Clasifica a la abeja.',
    pista: 'Lee su ficha y contesta las preguntas.',
    logro: 'Los insectos son el grupo de animales más numeroso.',
    prueba: s => s.hechos.includes('Abeja'),
  },
  {
    texto: 'Clasifica al delfín. ¿Es un pez?',
    pista: 'Fíjate en lo que toman las crías.',
    logro: 'Es un mamífero, como tú, aunque viva en el mar.',
    prueba: s => s.hechos.includes('Delfín'),
  },
  {
    texto: 'Clasifica al murciélago. ¿Es un ave?',
    pista: 'Vuela, pero ¿tiene plumas?',
    logro: 'Es el único mamífero que vuela de verdad.',
    prueba: s => s.hechos.includes('Murciélago'),
  },
  {
    texto: 'Encuentra un animal de cinco grupos distintos.',
    pista: 'Mira en la primera pestaña cuáles te faltan.',
    logro: 'Una clave sirve para ordenar miles de especies con pocas preguntas.',
    prueba: s => s.grupos >= 5,
  },
  {
    texto: 'Completa los nueve grupos.',
    pista: 'Sigue con los animales que te quedan.',
    logro: '¡Tu museo de animales está completo!',
    prueba: s => s.grupos >= 9,
  },
];
