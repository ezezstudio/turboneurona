/* Recorrido en coordenadas del dibujo y lo que pasa en cada parada */
export const PARADAS = [
  { id: 'boca', nombre: 'Boca', x: 300, y: 92, accion: 'Masticar', veces: 6, tiempo: 'unos 30 segundos', texto: 'Los dientes trituran la comida y la saliva la ablanda. Ahora es una pasta: el bolo alimenticio.' },
  { id: 'esofago', nombre: 'Esófago', x: 318, y: 205, accion: 'Empujar', veces: 3, tiempo: 'unos 10 segundos', texto: 'Es un tubo con músculos que empujan el bolo hacia abajo. Funcionaría aunque estuvieras boca abajo.' },
  { id: 'estomago', nombre: 'Estómago', x: 372, y: 318, accion: 'Remover', veces: 5, tiempo: 'de 2 a 4 horas', texto: 'Remueve la comida y le echa jugos ácidos, que la deshacen y matan a muchos microbios.' },
  { id: 'delgado', nombre: 'Intestino delgado', x: 322, y: 452, accion: 'Absorber nutrientes', veces: 5, tiempo: 'de 3 a 5 horas', texto: 'Mide unos 6 metros. Por sus paredes pasan los nutrientes a la sangre, que los reparte por todo el cuerpo.' },
  { id: 'grueso', nombre: 'Intestino grueso', x: 228, y: 432, accion: 'Recuperar agua', veces: 4, tiempo: 'de 12 horas a 2 días', texto: 'Recupera el agua de lo que ha sobrado y forma las heces.' },
  { id: 'fin', nombre: 'Recto y ano', x: 318, y: 560, accion: null, veces: 0, tiempo: '', texto: 'Lo que el cuerpo no puede aprovechar sale en forma de heces. Fin del viaje.' }];
export const COMIDAS = [{ id: 'pan', nombre: 'Pan', color: '#d6a55c', da: 'Hidratos de carbono: energía', deja: 1 }, { id: 'pollo', nombre: 'Pollo', color: '#e3b38a', da: 'Proteínas: para crecer y reparar', deja: 1 }, { id: 'manzana', nombre: 'Manzana', color: '#d6373b', da: 'Vitaminas, azúcares y fibra', deja: 2 }];
