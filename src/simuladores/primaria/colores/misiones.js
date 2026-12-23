export const MISIONES = [
  {
    texto: 'Con luces, consigue el amarillo.',
    pista: 'Enciende dos luces a tope y apaga la tercera.',
    logro: 'Luz roja y luz verde dan amarillo. Con pinturas no pasa.',
    prueba: s => s.modo === 'luces' && s.color === 'amarillo',
  },
  {
    texto: 'Con luces, consigue el blanco.',
    pista: 'Súbelas todas.',
    logro: 'La luz blanca lleva todos los colores. Por eso existe el arcoíris.',
    prueba: s => s.modo === 'luces' && s.color === 'blanco',
  },
  {
    texto: 'Con pinturas, consigue el verde.',
    pista: 'Pasa a «Pinturas» y mezcla cian y amarillo.',
    logro: 'Cian y amarillo dan verde.',
    prueba: s => s.modo === 'pinturas' && s.color === 'verde',
  },
  {
    texto: 'Con pinturas, consigue el naranja.',
    pista: 'Mucho amarillo y un poco de magenta, sin cian.',
    logro: 'La cantidad de cada pintura también cuenta.',
    prueba: s => s.modo === 'pinturas' && s.color === 'naranja',
  },
  {
    texto: 'Con pinturas, consigue el negro.',
    pista: 'Haz lo mismo que hiciste para conseguir el blanco con luces.',
    logro: 'Todas las luces dan blanco; todas las pinturas dan negro. Es justo al revés.',
    prueba: s => s.modo === 'pinturas' && s.color === 'negro',
  },
];
