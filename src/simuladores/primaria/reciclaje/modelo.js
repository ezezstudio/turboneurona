export const CAJAS = [
  { id: 'amarillo', nombre: 'Amarillo', color: '#d9a406', texto: 'Plástico, latas y briks' },
  { id: 'azul', nombre: 'Azul', color: '#2563eb', texto: 'Papel y cartón' },
  { id: 'verde', nombre: 'Verde', color: '#15803d', texto: 'Botellas y tarros de vidrio' },
  { id: 'marron', nombre: 'Marrón', color: '#92400e', texto: 'Restos de comida' },
  { id: 'resto', nombre: 'Resto', color: '#64748b', texto: 'Lo que no se recicla' },
  { id: 'punto', nombre: 'Punto limpio', color: '#0f766e', texto: 'Aparatos, pilas y productos peligrosos' },
];
const R = [
  ['Botella de agua', 'amarillo', 'es un envase de plástico.'],
  [
    'Brik de leche',
    'amarillo',
    'es un envase, aunque lleve cartón por fuera.',
    'Parece cartón, pero por dentro lleva plástico y aluminio.',
  ],
  ['Lata de refresco', 'amarillo', 'es un envase de metal.'],
  ['Periódico', 'azul', 'es papel.'],
  ['Caja de zapatos', 'azul', 'es cartón.'],
  ['Bote de mermelada', 'verde', 'es un envase de vidrio.'],
  ['Botella de aceite de vidrio', 'verde', 'es un envase de vidrio.'],
  ['Cáscara de fruta', 'marron', 'se convierte en abono.'],
  ['Cáscara de huevo', 'marron', 'se convierte en abono.'],
  [
    'Servilleta usada',
    'marron',
    'el papel sucio de comida se pudre bien.',
    'Es papel, pero está sucio de comida: ya no se puede reciclar como papel.',
  ],
  ['Pañal', 'resto', 'no se puede reciclar.'],
  [
    'Vaso roto',
    'resto',
    'el cristal de los vasos se funde de otra manera que el vidrio.',
    'Ojo: el cristal de un vaso no es igual que el vidrio de una botella.',
  ],
  ['Pila', 'punto', 'lleva metales que contaminan mucho.'],
  ['Teléfono viejo', 'punto', 'tiene metales valiosos y piezas peligrosas.'],
];
export const COSAS = R.map(([nombre, caja, porque, pista], id) => ({ id, nombre, caja, porque, pista }));
export const TARDA = [
  ['Cáscara de fruta', 'unas semanas', 1],
  ['Papel de periódico', 'unos meses', 2],
  ['Bolsa de plástico', 'decenas de años', 3],
  ['Botella de plástico', 'cientos de años', 4],
  ['Botella de vidrio', 'miles de años', 5],
].map(([nombre, tiempo, n]) => ({ nombre, tiempo, n }));
