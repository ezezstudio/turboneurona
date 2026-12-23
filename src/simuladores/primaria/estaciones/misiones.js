import { EJE_REAL } from './astronomia.js';

/* Casi todas piden parar la Tierra antes de dar la respuesta por buena */
const quieta = s => !s.gira && !s.traslada;

export const MISIONES = [
  {
    texto: 'Gira la Tierra y párala cuando en Madrid sea de noche.',
    pista: 'Elige Madrid y arrastra el globo grande hasta que el punto rojo quede en la parte oscura.',
    logro: 'Cuando tu lado de la Tierra no mira al Sol, es de noche. Eso lo hace la rotación.',
    prueba: s => quieta(s) && s.lugar.id === 'espana' && s.altura < -0.02,
  },
  {
    texto: 'Mueve la Tierra alrededor del Sol y párala cuando en España sea verano.',
    pista: 'Arrastra la Tierra pequeña por su camino hasta el 21 de junio.',
    logro: 'En verano, la mitad norte está inclinada hacia el Sol.',
    prueba: s => quieta(s) && s.lugar.id === 'espana' && s.eje >= 3 && s.estacion === 1,
  },
  {
    texto: 'Es verano en España. ¿Qué estación es a la vez en Argentina? Viaja hasta allí sin cambiar el día.',
    pista: 'Pon un día de verano en España, como el 10 de julio, y pulsa Buenos Aires.',
    logro: 'Es invierno: cuando la mitad norte se inclina hacia el Sol, la mitad sur se inclina hacia el otro lado.',
    prueba: s => quieta(s) && s.lugar.id === 'argentina' && s.eje >= 3 && s.estacion === 3,
  },
  {
    texto: 'Busca un día en el que en el Polo Norte no se haga de noche.',
    pista: 'Elige el Polo Norte y mueve la Tierra hasta que el norte se incline hacia el Sol.',
    logro: 'Se llama sol de medianoche. En el Polo Norte el Sol está medio año sin ponerse.',
    prueba: s => quieta(s) && s.lugar.id === 'polo' && s.dec > 0.02,
  },
  {
    texto: 'Pon la inclinación a 0° y da una vuelta entera al Sol. ¿Cambian las estaciones?',
    pista: 'Baja la inclinación hasta 0° y pulsa «Dar la vuelta». Fíjate en las horas de luz.',
    logro: 'Nada cambia: sin inclinación no hay estaciones. ¡Ese es el secreto!',
    alInstante: true,
    prueba: s => s.eje < 1 && s.recorrido >= 360,
  },
  {
    texto: 'Con la inclinación real, busca en España un día en el que haya las mismas horas de luz que de noche.',
    pista: 'Tienen que ser 12 horas de luz. Pasa dos veces al año, en marzo y en septiembre.',
    logro: 'Ese día se llama equinoccio, que quiere decir «noche igual».',
    prueba: s =>
      quieta(s) && s.lugar.id === 'espana' && Math.abs(s.eje - EJE_REAL) < 2 && Math.abs(s.horasLuz - 12) < 0.12,
  },
];
