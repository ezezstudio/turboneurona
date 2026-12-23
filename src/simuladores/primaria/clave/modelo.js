export const GRUPOS = {
  mamifero: ['Mamíferos', 'Tienen pelo y las crías maman.'],
  ave: ['Aves', 'Tienen plumas, pico y alas.'],
  reptil: ['Reptiles', 'Tienen escamas secas y ponen huevos en tierra.'],
  anfibio: ['Anfibios', 'Tienen la piel húmeda y sin escamas. De crías viven en el agua.'],
  pez: ['Peces', 'Tienen aletas y respiran por branquias.'],
  insecto: ['Insectos', 'Tienen seis patas.'],
  aracnido: ['Arácnidos', 'Tienen ocho patas y no tienen antenas.'],
  crustaceo: ['Crustáceos', 'Tienen caparazón y diez patas o más.'],
  molusco: ['Moluscos', 'Tienen el cuerpo blando, muchos con concha.'],
};
/* Nodo: { q, r: rasgo, si, no }. Una hoja es el nombre de un grupo. */
export const CLAVE = {
  q: '¿Tiene huesos por dentro?',
  r: 'huesos',
  si: {
    q: '¿Tiene plumas?',
    r: 'plumas',
    si: 'ave',
    no: {
      q: '¿Maman sus crías?',
      r: 'mama',
      si: 'mamifero',
      no: {
        q: '¿Respira por branquias toda su vida?',
        r: 'branquias',
        si: 'pez',
        no: { q: '¿Tiene escamas secas?', r: 'escamas', si: 'reptil', no: 'anfibio' },
      },
    },
  },
  no: {
    q: '¿Tiene patas con articulaciones?',
    r: 'patas',
    si: {
      q: '¿Tiene seis patas?',
      r: 'seis',
      si: 'insecto',
      no: {
        q: '¿Tiene ocho patas para andar y vive casi siempre en tierra?',
        r: 'ocho',
        si: 'aracnido',
        no: 'crustaceo',
      },
    },
    no: 'molusco',
  },
};
export const ANIMALES = [
  ['Abeja', 'abeja', 'insecto', 'Tiene seis patas, dos pares de alas y ningún hueso.'],
  ['Búho', 'buho', 'ave', 'Tiene huesos ligeros, plumas muy suaves y pone huevos.'],
  ['Delfín', 'delfin', 'mamifero', 'Vive en el mar, respira con pulmones y las crías toman leche.'],
  ['Caracol', 'caracol', 'molusco', 'Tiene el cuerpo blando, una concha y se arrastra sobre un pie.'],
  ['Rana', 'rana', 'anfibio', 'Tiene huesos y la piel húmeda. De renacuajo tenía branquias; de adulta, pulmones.'],
  ['Serpiente', 'serpiente', 'reptil', 'Tiene muchísimos huesos, escamas secas y no tiene patas.'],
  ['Cangrejo', 'cangrejo', 'crustaceo', 'Tiene caparazón y diez patas, contando las pinzas.'],
  ['Pez payaso', 'pez', 'pez', 'Tiene espinas, que son sus huesos, aletas y branquias.'],
  ['Murciélago', 'murcielago', 'mamifero', 'Vuela, pero tiene pelo y da de mamar a sus crías.'],
  ['Araña', 'arana', 'aracnido', 'Tiene ocho patas y teje telas. No tiene huesos ni antenas.'],
  ['Pingüino', 'pinguino', 'ave', 'No vuela, pero tiene plumas y pico.'],
  ['Pulpo', 'pulpo', 'molusco', 'Tiene el cuerpo blando y ocho brazos sin articulaciones.'],
  ['Tortuga', 'tortuga', 'reptil', 'Tiene escamas, un caparazón pegado a la columna y pone los huevos en tierra.'],
  ['Escorpión', 'escorpion', 'aracnido', 'Tiene ocho patas para andar, dos pinzas y un aguijón. Vive en tierra.'],
].map(([nombre, dibujo, grupo, ficha]) => ({ nombre, dibujo, grupo, ficha }));
export function camino(grupo, nodo = CLAVE) {
  if (typeof nodo === 'string') return nodo === grupo ? [] : null;
  const a = camino(grupo, nodo.si);
  if (a) return [true, ...a];
  const b = camino(grupo, nodo.no);
  return b ? [false, ...b] : null;
}
