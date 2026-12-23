export const MISIONES = [
  {
    texto: 'Levanta la piedra de 60 kg con la palanca.',
    pista: 'Sube tu fuerza hasta que la barra se incline.',
    logro: 'La palanca gira sobre su punto de apoyo.',
    prueba: s => s.modo === 'palanca' && s.sube,
  },
  {
    texto: 'Levántala con 20 kg de fuerza o menos.',
    pista: 'Acerca el punto de apoyo a la piedra.',
    logro: 'Cuanto más largo es tu brazo, menos fuerza necesitas.',
    prueba: s => s.modo === 'palanca' && s.sube && s.fuerza <= 20,
  },
  {
    texto: 'Deja la barra en equilibrio, recta.',
    pista: 'Tu fuerza por tu brazo tiene que dar lo mismo que la piedra por el suyo.',
    logro: 'Es la ley de la palanca. Lo mismo pasa en un balancín.',
    prueba: s => s.modo === 'palanca' && s.equilibrio,
  },
  {
    texto: 'Con las poleas, levanta el saco de 40 kg haciendo 10 kg de fuerza.',
    pista: 'Pasa a «Poleas». Con más cuerdas se reparte el peso.',
    logro: 'Cuatro cuerdas sujetan el saco, y tú solo haces la cuarta parte de la fuerza.',
    prueba: s => s.modo === 'poleas' && s.sube && s.fuerza <= 10,
  },
  {
    texto: 'Sube el saco 1 metro recogiendo solo 2 metros de cuerda.',
    pista: 'Cambia el número de cuerdas y espera a que el saco llegue arriba.',
    logro:
      'Con dos cuerdas haces la mitad de fuerza y recoges el doble de cuerda. Con cuatro, la cuarta parte y cuatro veces más cuerda.',
    prueba: s => s.modo === 'poleas' && s.cuerdas === 2 && s.arriba,
  },
];
