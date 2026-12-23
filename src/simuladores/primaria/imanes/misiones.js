export const MISIONES = [
  {
    texto: 'Acerca los dos imanes hasta que se peguen.',
    pista: 'Arrastra el imán de la derecha hacia el otro.',
    logro: 'Un polo norte y un polo sur se atraen.',
    prueba: s => s.modo === 'dos' && s.pegados,
  },
  {
    texto: 'Ahora haz que se repelan con fuerza.',
    pista: 'Gira uno de los imanes y vuelve a acercarlo.',
    logro: 'Dos polos iguales se repelen.',
    prueba: s => s.modo === 'dos' && s.repelen && s.cerca,
    alInstante: true,
  },
  {
    texto: 'Encuentra los tres objetos que atrae el imán.',
    pista: 'Pasa a «Qué atrae». No basta con que sea de metal.',
    logro: 'Los imanes atraen el hierro, el acero y el níquel, pero no todos los metales.',
    prueba: s => s.atraidos >= 3,
  },
  {
    texto: 'Fabrica un electroimán que levante 12 clips o más.',
    pista: 'Pon hierro dentro, más vueltas de cable y más pilas. Luego conecta la corriente.',
    logro: 'Más vueltas y más corriente dan un imán más fuerte.',
    prueba: s => s.modo === 'electro' && s.clips >= 12,
  },
  {
    texto: 'Suelta todos los clips de golpe.',
    pista: 'Corta la corriente.',
    logro: 'Esa es su ventaja: se apaga. Así sueltan la chatarra las grúas.',
    prueba: s => s.modo === 'electro' && s.solto,
  },
];
