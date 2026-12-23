export const MISIONES = [
  {
    texto: 'Mide la habitación de esquina a esquina con la regla, en diagonal. ¿Cuánto mide de verdad?',
    pista: 'Arrastra los dos extremos rojos hasta dos esquinas opuestas.',
    logro: 'Unos 5 metros. En el plano son muchos menos centímetros.',
    prueba: s => Math.abs(s.real - 5) < 0.12,
  },
  {
    texto: 'Elige la escala en la que la cama ocupa 4 cm de largo en el plano.',
    pista: 'La cama mide 2 m, que son 200 cm. ¿Entre cuánto hay que dividir para que salgan 4?',
    logro: '200 : 50 = 4. La escala es 1:50.',
    prueba: s => s.escala === 50,
  },
  {
    texto: 'Pon la escala en la que el plano sale más pequeño.',
    pista: 'Cuanto mayor es el segundo número, más pequeño es el dibujo.',
    logro: 'En 1:100, cada centímetro del plano es un metro de verdad.',
    prueba: s => s.escala === 100,
  },
  {
    texto: 'Coloca todos los muebles dentro de la habitación sin que se pisen.',
    pista: 'Arrástralos. Si tocas uno, gira.',
    logro: 'Así trabajan quienes diseñan casas: primero en el plano y luego de verdad.',
    prueba: s => s.ordenada,
  },
];
