export const ABC = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
export const limpia = t =>
  [...t.toUpperCase()].map(c => ({ Á: 'A', É: 'E', Í: 'I', Ó: 'O', Ú: 'U', Ü: 'U' })[c] ?? c).join('');
export const cesar = (t, k) =>
  [...limpia(t)]
    .map(c => {
      const i = ABC.indexOf(c);
      return i < 0 ? c : ABC[(i + k + 270) % 27];
    })
    .join('');
export const frecuentes = t => {
  const n = {};
  for (const c of limpia(t)) if (ABC.includes(c)) n[c] = (n[c] || 0) + 1;
  return Object.entries(n)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5);
};
/* clave: lo que se ha sumado a cada letra */
export const INTERCEPTADOS = [
  {
    id: 1,
    nombre: 'Mensaje 1',
    claro: 'NOS VEMOS EN EL RECREO',
    clave: 3,
    nota: 'Sabes que la clave es 3, la que usaba Julio César.',
  },
  {
    id: 2,
    nombre: 'Mensaje 2',
    claro: 'EL TESORO ESTA DEBAJO DEL ARBOL MAS VIEJO',
    clave: 11,
    nota: 'No sabes la clave. Solo hay 26 posibles.',
  },
  {
    id: 3,
    nombre: 'Mensaje 3',
    claro: 'EL PERRO DEL VECINO ENTIERRA HUESOS EN EL HUERTO DE PEPE',
    clave: 19,
    nota: 'Fíjate en la letra que más se repite.',
  },
].map(m => ({ ...m, cifrado: cesar(m.claro, m.clave) }));
