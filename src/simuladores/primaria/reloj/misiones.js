export const MISIONES = [
  {
    texto: 'Pon el reloj de salida en las ocho menos cuarto de la mañana.',
    pista: 'Falta un cuarto de hora para las 8: son las 7:45.',
    logro: 'A menos cuarto, la aguja pequeña casi ha llegado a la siguiente hora.',
    prueba: s => s.sale === 465,
  },
  {
    texto: 'Un tren sale a las 10:20 y tarda 1 hora y 35 minutos. Pon la hora de llegada.',
    pista: 'Suma primero la hora y luego los minutos: 11:20 y 35 minutos más.',
    logro: 'Llega a las 11:55.',
    prueba: s => s.sale === 620 && s.llega === 715,
  },
  {
    texto: 'Una película empieza a las 17:30 y acaba a las 19:15. ¿Cuánto dura?',
    pista: 'Pon las dos horas y lee la duración.',
    logro: 'De 17:30 a 18:00 hay media hora; de 18:00 a 19:15, una hora y cuarto. En total, 1 h 45 min.',
    prueba: s => s.sale === 1050 && s.llega === 1155,
  },
  {
    texto: 'Haz un viaje de 50 minutos justos que cambie de hora.',
    pista: 'Por ejemplo, sal a y media.',
    logro: 'Cada hora tiene 60 minutos: por eso no se suma como los números normales.',
    prueba: s => s.dura === 50 && Math.floor(s.sale / 60) !== Math.floor(s.llega / 60),
  },
  {
    texto: 'Un autobús sale a las 23:15 y llega a las 0:40. ¿Cuánto tarda?',
    pista: 'Pasa por la medianoche: cuenta hasta las 24:00 y sigue.',
    logro: '45 minutos hasta medianoche y 40 más: 1 h 25 min.',
    prueba: s => s.sale === 1395 && s.llega === 40,
  },
];
