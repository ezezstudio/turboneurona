export const SECTORES = {
  1: { nombre: 'Primario', que: 'saca productos de la naturaleza', color: '#15803d', fondo: '#dcfce7' },
  2: { nombre: 'Secundario', que: 'los transforma en otros', color: '#b45309', fondo: '#fef3c7' },
  3: { nombre: 'Terciario', que: 'da servicios: transporta, vende…', color: '#6d28d9', fondo: '#ede9fe' },
};
const p = (id, nombre, quien, s, suma) => ({ id, nombre, quien, s, suma });
/* suma: céntimos que se añaden al precio en cada paso (inventados, para entender la idea) */
export const PRODUCTOS = [
  {
    id: 'pan',
    nombre: 'Pan',
    una: 'Una barra de pan',
    pasos: [
      p('siembra', 'Sembrar y segar el trigo', 'Agricultora', 1, 12),
      p('cam1', 'Llevar el grano al molino', 'Camionero', 3, 5),
      p('molino', 'Moler el grano para hacer harina', 'Molinero', 2, 11),
      p('horno', 'Amasar y hornear', 'Panadera', 2, 52),
      p('tienda', 'Vender el pan', 'Dependiente', 3, 20),
    ],
  },
  {
    id: 'leche',
    nombre: 'Yogur',
    una: 'Un yogur',
    pasos: [
      p('ordena', 'Cuidar y ordeñar las vacas', 'Ganadera', 1, 9),
      p('cisterna', 'Llevar la leche en un camión cisterna', 'Camionera', 3, 3),
      p('hierve', 'Calentar la leche para matar los microbios', 'Técnico de la fábrica', 2, 5),
      p('fermento', 'Añadir fermentos y envasar', 'Operaria de la fábrica', 2, 14),
      p('frio', 'Llevar los yogures en un camión refrigerado', 'Camionero', 3, 5),
      p('super', 'Vender en el refrigerador del supermercado', 'Reponedora', 3, 14),
    ],
  },
  {
    id: 'tomate',
    nombre: 'Tomate frito',
    una: 'Un bote de tomate frito',
    pasos: [
      p('planta', 'Plantar y regar las tomateras', 'Agricultor', 1, 14),
      p('recoge', 'Recoger los tomates maduros', 'Jornalera', 1, 15),
      p('camion', 'Llevar los tomates a la fábrica', 'Camionera', 3, 5),
      p('frie', 'Lavar, triturar y freír', 'Operario de la fábrica', 2, 32),
      p('bota', 'Meter en botes y cerrarlos', 'Operaria de la fábrica', 2, 24),
      p('vende', 'Vender en la tienda', 'Tendero', 3, 35),
    ],
  },
  {
    id: 'sardinas',
    nombre: 'Sardinas en lata',
    una: 'Una lata de sardinas',
    pasos: [
      p('pesca', 'Pescar las sardinas', 'Pescadora', 1, 38),
      p('lonja', 'Venderlas en la subasta de la lonja', 'Subastador', 3, 7),
      p('limpia', 'Limpiar y cocer el pescado', 'Conservera', 2, 35),
      p('lata', 'Poner aceite y cerrar la lata', 'Conservero', 2, 40),
      p('reparte', 'Repartir las cajas', 'Camionero', 3, 8),
      p('compra', 'Vender en el supermercado', 'Cajera', 3, 42),
    ],
  },
];
