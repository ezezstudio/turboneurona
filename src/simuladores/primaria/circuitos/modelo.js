/* Tablero de puntos. Cada pieza ocupa el hueco entre dos puntos vecinos. */
export const COLS = 6,
  FILAS = 4;
export const HUECOS = [];
for (let y = 0; y < FILAS; y++)
  for (let x = 0; x < COLS; x++) {
    if (x < COLS - 1) HUECOS.push({ id: `h${x}${y}`, a: y * COLS + x, b: y * COLS + x + 1, x, y, vertical: false });
    if (y < FILAS - 1) HUECOS.push({ id: `v${x}${y}`, a: y * COLS + x, b: (y + 1) * COLS + x, x, y, vertical: true });
  }
const VOLTIOS = 1.5,
  INTERNA = 0.5,
  OHMIOS = { cable: 0.01, interruptor: 0.01, bombilla: 10 };

/* Resuelve el circuito por el método de los nudos (leyes de Kirchhoff).
   piezas = { idHueco: { tipo, vuelta?, abierto? } }. La pila tiene el polo + en b, o en a si `vuelta`.
   Devuelve, por hueco, la corriente de a hacia b (amperios) y, en las bombillas, su tensión. */
export function resuelve(piezas) {
  const n = COLS * FILAS,
    G = Array.from({ length: n }, (_, i) => {
      const f = new Array(n + 1).fill(0);
      f[i] = 1e-9;
      return f;
    });
  const puestas = HUECOS.filter(h => piezas[h.id] && !piezas[h.id].abierto);
  for (const h of puestas) {
    const p = piezas[h.id],
      g = 1 / (p.tipo === 'pila' ? INTERNA : OHMIOS[p.tipo]);
    G[h.a][h.a] += g;
    G[h.b][h.b] += g;
    G[h.a][h.b] -= g;
    G[h.b][h.a] -= g;
    if (p.tipo === 'pila') {
      const i = VOLTIOS * g * (p.vuelta ? -1 : 1);
      G[h.b][n] += i;
      G[h.a][n] -= i;
    }
  }
  for (let c = 0; c < n; c++) {
    let m = c;
    for (let f = c + 1; f < n; f++) if (Math.abs(G[f][c]) > Math.abs(G[m][c])) m = f;
    [G[c], G[m]] = [G[m], G[c]];
    for (let f = c + 1; f < n; f++) {
      const k = G[f][c] / G[c][c];
      if (k) for (let j = c; j <= n; j++) G[f][j] -= k * G[c][j];
    }
  }
  const V = new Array(n).fill(0);
  for (let f = n - 1; f >= 0; f--) {
    let s = G[f][n];
    for (let j = f + 1; j < n; j++) s -= G[f][j] * V[j];
    V[f] = s / G[f][f];
  }
  const corriente = {},
    tension = {};
  let corto = false;
  for (const h of puestas) {
    const p = piezas[h.id],
      dv = V[h.a] - V[h.b];
    corriente[h.id] = p.tipo === 'pila' ? (dv + VOLTIOS * (p.vuelta ? -1 : 1)) / INTERNA : dv / OHMIOS[p.tipo];
    if (Math.abs(corriente[h.id]) < 1e-4) corriente[h.id] = 0;
    if (p.tipo === 'bombilla') tension[h.id] = Math.abs(dv);
    if (p.tipo === 'pila' && Math.abs(corriente[h.id]) > 1.5) corto = true;
  }
  return { corriente, tension, corto };
}

export function resumen(piezas) {
  const r = resuelve(piezas),
    de = t => Object.entries(piezas).filter(([, p]) => p.tipo === t);
  const luces = de('bombilla').map(([id]) => r.tension[id] || 0);
  const abiertos = de('interruptor').some(([, p]) => p.abierto);
  let cerrando = 0;
  if (abiertos) {
    const cerrado = Object.fromEntries(Object.entries(piezas).map(([id, p]) => [id, { ...p, abierto: false }]));
    const q = resuelve(cerrado);
    cerrando = Object.values(q.tension).filter(v => v > 0.3).length;
  }
  const pilas = de('pila').map(([id]) => Math.abs(r.corriente[id] || 0));
  const intensidad = de('bombilla').map(([id]) => Math.abs(r.corriente[id] || 0));
  return {
    ...r,
    bombillas: luces.length,
    encendidas: luces.filter(v => v > 0.3).length,
    luces,
    intensidad,
    pilas,
    nPilas: pilas.length,
    interruptores: de('interruptor').length,
    abiertos,
    cerrando,
  };
}

const pon = (tipo, ...ids) => Object.fromEntries(ids.map(id => [id, { tipo }]));
export const EJEMPLOS = {
  inicio: {
    ...pon('cable', 'h11', 'h31', 'v11', 'v41', 'h12', 'h22'),
    h21: { tipo: 'bombilla' },
    h32: { tipo: 'pila' },
  },
  serie: {
    ...pon('cable', 'h20', 'v10', 'v11', 'v40', 'v41', 'h12', 'h32'),
    h10: { tipo: 'bombilla' },
    h30: { tipo: 'bombilla' },
    h22: { tipo: 'pila' },
  },
  paralelo: {
    ...pon('cable', 'h10', 'h30', 'h11', 'h31', 'h12', 'h32', 'v10', 'v11', 'v40', 'v41'),
    h20: { tipo: 'bombilla' },
    h21: { tipo: 'bombilla' },
    h22: { tipo: 'pila' },
  },
};
delete EJEMPLOS.inicio.h22; /* falta un cable: lo tiene que poner el niño */
