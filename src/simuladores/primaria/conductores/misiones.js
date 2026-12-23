export const MISIONES = [
  {
    texto: 'Enciende la bombilla.',
    pista: 'Elige un material y di si crees que se encenderá.',
    logro: 'El material deja pasar la corriente y cierra el circuito.',
    prueba: s => s.luce,
  },
  {
    texto: 'Encuentra cuatro conductores.',
    pista: 'Casi todos los que buscas son de metal.',
    logro: 'Los metales son buenos conductores.',
    prueba: s => s.si >= 4,
  },
  {
    texto: 'Encuentra cuatro aislantes.',
    pista: 'Prueba con plástico, goma, madera…',
    logro: 'No dejan pasar la corriente, y por eso nos protegen de ella.',
    prueba: s => s.no >= 4,
  },
  {
    texto: 'Uno de los conductores no es un metal. ¿Cuál es?',
    pista: 'Lo usas para escribir.',
    logro: 'El grafito de la mina del lápiz conduce sin ser un metal.',
    prueba: s => s.luce && s.id === 'grafito',
  },
  {
    texto: 'Acierta cinco seguidas.',
    pista: 'Piensa de qué está hecho cada objeto antes de contestar.',
    logro: 'Ya sabes distinguir conductores y aislantes.',
    prueba: s => s.racha >= 5,
  },
];
