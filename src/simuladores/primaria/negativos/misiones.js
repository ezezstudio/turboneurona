export const MISIONES = [
  {
    texto: 'Baja al garaje, en la planta −2.',
    pista: 'Está dos plantas por debajo de la calle, que es la 0.',
    logro: 'Los números negativos están por debajo del cero.',
    prueba: s => s.piso === -2,
  },
  {
    texto: 'Estás en la planta −3 y subes 5. ¿Adónde llegas? Haz el viaje.',
    pista: 'Primero baja a la −3. Después pon 5 plantas y pulsa «Subir».',
    logro: '−3 + 5 = 2.',
    prueba: s => s.viaje && s.viaje[0] === -3 && s.viaje[1] === 5,
  },
  {
    texto: 'Haz un viaje en el que bajes 6 plantas y acabes en −4.',
    pista: '¿Desde dónde tienes que salir? Sube 6 desde −4.',
    logro: '2 − 6 = −4.',
    prueba: s => s.viaje && s.viaje[1] === -6 && s.piso === -4,
  },
  {
    texto: 'Haz un viaje que empiece bajo cero, suba y termine todavía bajo cero.',
    pista: 'Por ejemplo, desde la −5 sube un poco.',
    logro: 'Has subido y sigues bajo cero: −1 es mayor que −5.',
    prueba: s => s.viaje && s.viaje[0] < 0 && s.viaje[1] > 0 && s.piso < 0,
  },
  {
    texto: 'Cambia al termómetro. Por la mañana hay −4 °C y a mediodía 7 °C. Haz ese cambio de una vez.',
    pista: 'Pon el termómetro en −4 y calcula cuántos grados hay hasta 7.',
    logro: 'Sube 11 grados: 4 hasta el cero y 7 más.',
    prueba: s => s.modo === 'grados' && s.viaje && s.viaje[0] === -4 && s.viaje[1] === 11,
  },
];
