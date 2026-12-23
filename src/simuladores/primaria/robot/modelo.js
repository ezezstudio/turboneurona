/* S salida (mirando a la derecha), G meta, # muro */
export const MAPAS = [
  { id: 1, nombre: '1. Todo recto', m: ['........', '........', '.S..G...', '........', '........', '........'] },
  { id: 2, nombre: '2. La esquina', m: ['........', '.S..#...', '###.#...', '..#.#...', '..#G#...', '..###...'] },
  { id: 3, nombre: '3. El pasillo', m: ['########', '########', 'S......G', '########', '########', '........'] },
  { id: 4, nombre: '4. La escalera', m: ['S.######', '#..#####', '##..####', '###..###', '####G###', '########'] },
  {
    id: 5,
    nombre: '5. El caracol',
    m: ['S.......', '#######.', '......#.', '.####.#.', '.#G...#.', '.######.', '........'],
  },
];
export const ORDENES = {
  av: ['Avanza', 'pi pi-arrow-up'],
  iz: ['Gira a la izquierda', 'pi pi-replay'],
  de: ['Gira a la derecha', 'pi pi-refresh'],
  si: ['Si hay muro delante, gira a la derecha', 'pi pi-question-circle'],
  rep: ['Repite', 'pi pi-sync'],
};
export const DIR = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
export function lee(m) {
  let s, g;
  m.forEach((f, y) =>
    [...f].forEach((c, x) => {
      if (c === 'S') s = { x, y, d: 0 };
      if (c === 'G') g = { x, y };
    }),
  );
  return { s, g };
}
export const cuenta = p => p.reduce((a, o) => a + 1 + (o.dentro?.length || 0), 0);
/* Ejecuta el programa paso a paso. Cada paso: { x, y, d, orden, dentro, choca, fin } */
export function* ejecuta(mapa, prog) {
  const { s, g } = lee(mapa);
  let r = { ...s };
  const muro = (x, y) => (mapa[y]?.[x] ?? '#') === '#',
    delante = () => [r.x + DIR[r.d][0], r.y + DIR[r.d][1]],
    meta = () => r.x === g.x && r.y === g.y;
  const hace = o => {
    if (o.t === 'av') {
      const [x, y] = delante();
      if (muro(x, y)) return { choca: true };
      r = { ...r, x, y };
    } else if (o.t === 'iz') r = { ...r, d: (r.d + 3) % 4 };
    else if (o.t === 'de') r = { ...r, d: (r.d + 1) % 4 };
    else if (o.t === 'si') {
      if (muro(...delante())) r = { ...r, d: (r.d + 1) % 4 };
      else return { nada: true };
    }
    return {};
  };
  for (let i = 0; i < prog.length; i++) {
    const o = prog[i];
    const vueltas = o.t !== 'rep' ? 1 : o.n === 'meta' ? 60 : o.n,
      l = o.t === 'rep' ? o.dentro : [o];
    for (let v = 0; v < vueltas; v++) {
      if (o.n === 'meta' && meta()) break;
      for (let k = 0; k < l.length; k++) {
        const q = hace(l[k]);
        yield { ...r, ...q, orden: i, dentro: o.t === 'rep' ? k : -1 };
        if (q.choca) return;
      }
    }
  }
  yield { ...r, orden: -1, dentro: -1, fin: true, llega: meta() };
}
