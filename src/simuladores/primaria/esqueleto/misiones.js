export const MISIONES = [
  {
    texto: 'Coloca el cráneo y las costillas.',
    pista: 'Arrastra cada pieza a su hueco.',
    logro: 'Los dos protegen: el cráneo guarda el cerebro; las costillas, el corazón y los pulmones.',
    prueba: s => s.puestos.includes('craneo') && s.puestos.includes('costillas'),
  },
  {
    texto: 'Completa el esqueleto.',
    pista: 'Te dice el nombre al tocar cada pieza.',
    logro: 'Un esqueleto adulto tiene 206 huesos. El más largo es el fémur.',
    prueba: s => s.puestos.length >= 9,
  },
  {
    texto: 'Dobla el brazo del todo.',
    pista: 'Cambia a «Mover el brazo» y encoge el bíceps.',
    logro: 'El bíceps se encoge y tira del hueso. El tríceps se relaja.',
    prueba: s => s.angulo <= 50,
  },
  {
    texto: 'Ahora estíralo.',
    pista: 'Los músculos solo saben tirar, no empujar. Prueba con el tríceps.',
    logro: 'Trabajan en pareja: cuando uno tira, el otro se relaja.',
    prueba: s => s.angulo >= 170 && s.doblado,
  },
  {
    texto: 'Sujeta una pesa grande con el brazo doblado.',
    pista: 'Pon 8 kg y haz más fuerza con el bíceps.',
    logro: 'El bíceps tiene que hacer unas 8 veces más fuerza que el peso de la mano, porque tira muy cerca del codo.',
    prueba: s => s.pesa >= 8 && s.angulo <= 95,
  },
];
