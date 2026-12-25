export const TIPOS = {
  verdura: { nombre: 'Verdura y hortalizas', color: '#3f9142', ideal: 50, da: 'vitaminas, minerales y fibra' },
  cereal: { nombre: 'Cereales y tubérculos', color: '#d29a2f', ideal: 25, da: 'energía' },
  proteina: { nombre: 'Proteínas', color: '#b9483f', ideal: 25, da: 'lo que necesitas para crecer' },
  extra: { nombre: 'De vez en cuando', color: '#7c6f64', ideal: 0, da: 'mucha grasa, azúcar o sal' },
};
export const COMIDA = [
  ['ensalada', 'Ensalada', 'verdura'],
  ['brocoli', 'Brócoli', 'verdura'],
  ['zanahoria', 'Zanahoria', 'verdura'],
  ['judias', 'Espinacas', 'verdura'],
  ['arroz', 'Arroz integral', 'cereal'],
  ['pasta', 'Pasta', 'cereal'],
  ['patata', 'Patata o papa cocida', 'cereal'],
  ['pescado', 'Pescado', 'proteina'],
  ['pollo', 'Pollo', 'proteina'],
  ['lentejas', 'Lentejas', 'proteina'],
  ['huevo', 'Huevo', 'proteina'],
  ['fritas', 'Patatas o papas fritas', 'extra'],
  ['salchicha', 'Salchichas', 'extra'],
].map(([id, nombre, tipo]) => ({ id, nombre, tipo }));
export const POSTRES = [
    { id: 'fruta', nombre: 'Fruta' },
    { id: 'yogur', nombre: 'Yogur natural' },
    { id: 'tarta', nombre: 'Pastel' },
  ],
  BEBIDAS = [
    { id: 'agua', nombre: 'Agua' },
    { id: 'zumo', nombre: 'Jugo' },
    { id: 'refresco', nombre: 'Refresco' },
  ];
export function valora(plato, postre, bebida) {
  const n = plato.length,
    por = t => (n ? (100 * plato.filter(id => COMIDA.find(c => c.id === id).tipo === t).length) / n : 0),
    p = Object.fromEntries(Object.keys(TIPOS).map(t => [t, por(t)])),
    a = [];
  if (n < 4) a.push('Al plato le falta comida: pon cuatro raciones.');
  else {
    if (p.verdura < 45) a.push('Falta verdura: debería ocupar la mitad del plato.');
    else if (p.verdura > 60) a.push('Hay tanta verdura que falta otra cosa.');
    if (!p.cereal) a.push('Falta algo que dé energía: arroz, pasta o patata.');
    else if (p.cereal > 30) a.push('Hay demasiado cereal o tubérculo: basta con un cuarto.');
    if (!p.proteina) a.push('Falta proteína: pescado, huevo, legumbres o carne.');
    else if (p.proteina > 30) a.push('Hay demasiada proteína: basta con un cuarto.');
    if (p.extra) a.push('Los fritos y las salchichas, solo de vez en cuando.');
  }
  if (postre === 'tarta') a.push('El pastel, para los días especiales. De postre, mejor fruta.');
  if (bebida !== 'agua')
    a.push(
      bebida === 'zumo'
        ? 'El jugo tiene el azúcar de la fruta sin su fibra. Mejor agua.'
        : 'Un refresco puede llevar más de 30 g de azúcar. Mejor agua.',
    );
  return { p, avisos: a, bien: !a.length };
}
