const quieta = s => !s.anda;
export const MISIONES = [
  {
    texto: 'Mueve la Luna hasta que desde casa se vea luna llena.',
    pista: 'La Luna tiene que quedar al otro lado de la Tierra, lejos del Sol.',
    logro: 'En luna llena, la Tierra está entre el Sol y la Luna.',
    prueba: s => quieta(s) && s.nombre === 'Luna llena',
  },
  {
    texto: 'Busca el cuarto creciente.',
    pista: 'Empieza en luna nueva y avanza una semana, más o menos.',
    logro: 'De la luna nueva al cuarto creciente pasan unos 7 días.',
    prueba: s => quieta(s) && s.nombre === 'Cuarto creciente',
  },
  {
    texto: 'Pon la Luna donde no se vea nada iluminado, pero sin que haya eclipse.',
    pista: 'Es la luna nueva. Si hay eclipse, sube o baja la Luna.',
    logro: 'Casi todas las lunas nuevas pasan por encima o por debajo del Sol, y no hay eclipse.',
    prueba: s => quieta(s) && s.nombre === 'Luna nueva' && !s.eclipse,
  },
  {
    texto: 'Provoca un eclipse de Sol.',
    pista: 'Pon la Luna justo entre el Sol y la Tierra, con altura 0.',
    logro: 'La Luna tapa el Sol y su sombra cae sobre la Tierra.',
    prueba: s => quieta(s) && s.eclipse?.tipo === 'sol',
  },
  {
    texto: 'Provoca un eclipse total de Luna.',
    pista: 'Tiene que ser luna llena, y la Luna debe entrar entera en la sombra de la Tierra.',
    logro: 'La Luna se ve rojiza porque le llega un poco de luz que atraviesa el aire de la Tierra.',
    prueba: s => quieta(s) && s.eclipse?.tipo === 'luna' && s.eclipse.total,
  },
  {
    texto: 'Mira la luna creciente desde Argentina. ¿Qué cambia?',
    pista: 'Elige Argentina arriba y pon la Luna entre luna nueva y cuarto creciente.',
    logro: 'Allí se ve al revés: están en la otra mitad de la Tierra, «cabeza abajo» comparados con nosotros.',
    prueba: s => quieta(s) && s.lugar === 'sur' && s.angulo > 15 && s.angulo < 165,
  },
];
