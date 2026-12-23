/* Gotas que recorren el ciclo del agua. Coordenadas de 0 a 1 en el dibujo. */
export const MAR = 0.74,
  COSTA = 0.36;
export const suelo = x => {
  if (x <= COSTA) return MAR;
  const t = (x - COSTA) / (1 - COSTA);
  const cima = Math.exp(-(((t - 0.68) / 0.25) ** 2));
  return MAR - 0.02 - 0.1 * t - 0.4 * cima;
};
export const ESTADOS = {
  mar: ['En el mar', 'Aquí está la mayor parte del agua de la Tierra. El Sol calienta la superficie.'],
  sube: [
    'Evaporación',
    'El Sol la ha calentado y se ha convertido en vapor. El vapor sube y no se ve: aquí lo pintamos para seguirlo.',
  ],
  nube: [
    'Condensación',
    'Arriba hace frío. El vapor se enfría y vuelve a ser gotitas, que forman una nube. El viento la empuja.',
  ],
  llueve: ['Precipitación: lluvia', 'Las gotitas se juntan, pesan demasiado y caen.'],
  nieva: ['Precipitación: nieve', 'Hace menos de 0 °C y cae como nieve.'],
  nieve: ['Nieve en la montaña', 'Se queda aquí hasta que suba la temperatura y se derrita.'],
  rio: ['En el río', 'Baja por la montaña hacia el mar.'],
  tierra: ['Agua subterránea', 'Se ha filtrado por el suelo. Viaja muy despacio bajo tierra.'],
};
const r = Math.random;
export const creaGotas = n =>
  Array.from({ length: n }, (_, i) => {
    if (i % 9 === 0) return { e: 'rio', x: 0.4 + r() * 0.35, y: 0, t: 0, d: r() };
    if (i % 13 === 0) {
      const x = 0.45 + r() * 0.3;
      return { e: 'tierra', x, y: suelo(x) + 0.09, t: 0, d: r() };
    }
    if (i % 7 === 0) return { e: 'nube', x: r() * 0.5, y: 0.1 + r() * 0.08, t: 0, d: r() };
    return { e: 'mar', x: r() * COSTA, y: MAR + 0.02 + r() * 0.2, t: 0, d: r() };
  });
function pasa(g, e) {
  g.e = e;
  g.t = 0;
  g.d = r();
}

export function mueve(gotas, dt, { sol, viento, temperatura, seguida }) {
  for (const [i, g] of gotas.entries()) {
    g.t += dt;
    if (g.e === 'mar') {
      /* Cada gota tiende a un sitio propio, para que el mar quede repartido */
      g.x += ((0.01 + g.d * (COSTA - 0.02) - g.x) * 0.3 + Math.sin(g.t * 0.7 + g.d * 9) * 0.01) * dt;
      g.y += (MAR + 0.02 + ((g.d * 7.3) % 1) * 0.2 - g.y) * dt;
      /* La que se sigue se evapora antes, para no aburrir */
      if (r() < (sol / 100) * (i === seguida ? 0.5 : 0.14) * dt) {
        pasa(g, 'sube');
        g.y = MAR;
      }
    } else if (g.e === 'sube') {
      g.y -= 0.11 * dt;
      g.x += ((viento / 100) * 0.05 + Math.sin(g.t * 3 + g.d * 9) * 0.02) * dt;
      g.x = Math.max(0.02, g.x);
      if (g.y < 0.1 + g.d * 0.08) pasa(g, 'nube');
    } else if (g.e === 'nube') {
      g.x = Math.min(0.93, g.x + (viento / 100) * 0.1 * dt);
      const montana = g.x > 0.62 + g.d * 0.2;
      if (montana || g.t > 11 + g.d * 8) pasa(g, temperatura < 0 && g.x > 0.55 ? 'nieva' : 'llueve');
    } else if (g.e === 'llueve' || g.e === 'nieva') {
      g.y += (g.e === 'nieva' ? 0.12 : 0.42) * dt;
      if (g.e === 'nieva') g.x += Math.sin(g.t * 3 + g.d * 9) * 0.02 * dt;
      if (g.y >= suelo(g.x)) {
        const nevaba = g.e === 'nieva';
        pasa(g, g.x < COSTA ? 'mar' : nevaba ? 'nieve' : r() < 0.3 ? 'tierra' : 'rio');
        g.y = suelo(g.x);
      }
    } else if (g.e === 'nieve') {
      if (temperatura > 0 && r() < temperatura * 0.025 * dt) pasa(g, i !== seguida && r() < 0.2 ? 'tierra' : 'rio');
    } else {
      const abajo = g.e === 'tierra';
      g.x -= (abajo ? 0.03 : 0.085) * dt;
      const hondo = suelo(g.x) + (abajo ? 0.07 + g.d * 0.05 : 0);
      g.y = abajo ? g.y + (hondo - g.y) * Math.min(1, dt * 1.2) : hondo;
      if (g.x <= COSTA) {
        pasa(g, 'mar');
        g.y = MAR + 0.03;
      }
    }
  }
}
export function reparto(gotas) {
  const c = { mar: 0, aire: 0, nieve: 0, rio: 0, tierra: 0 };
  for (const g of gotas) c[['sube', 'nube', 'llueve', 'nieva'].includes(g.e) ? 'aire' : g.e]++;
  return c;
}
