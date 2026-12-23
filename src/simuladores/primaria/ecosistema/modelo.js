/* Modelo de presa y depredador con plantas. El tiempo va en meses.
   Es una versión muy simplificada: sirve para ver relaciones, no para predecir. */
export const INICIO = { plantas: 700, conejos: 50, zorros: 14 };

export function avanza(P, meses, lluvia) {
  const pasos = Math.max(1, Math.ceil(meses / 0.05)),
    dt = meses / pasos;
  let { plantas: p, conejos: c, zorros: z } = P;
  const tope = Math.max(20, 1000 * lluvia),
    crece = 0.6 * lluvia;
  for (let i = 0; i < pasos; i++) {
    const dp = crece * p * (1 - p / tope) - 0.003 * p * c + 0.5 * lluvia; /* siempre llega alguna semilla */
    const dc = 0.0008 * p * c - 0.02 * c * z - 0.12 * c;
    const dz = 0.002 * c * z - 0.16 * z;
    p = Math.max(0, p + dp * dt);
    c = Math.max(0, c + dc * dt);
    z = Math.max(0, z + dz * dt);
    /* Con menos de uno, la especie desaparece */
    if (c < 1) c = 0;
    if (z < 0.8) z = 0;
  }
  return { plantas: p, conejos: c, zorros: z };
}
