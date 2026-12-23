/* Con cuántas monedas funciona bien cada servicio, y qué pasa si faltan o sobran */
export const SERVICIOS = [
  {
    id: 'limpieza',
    nombre: 'Limpieza y basuras',
    bien: 20,
    mal: 'La basura se acumula y huele mal.',
    ok: 'Las calles están limpias.',
  },
  {
    id: 'agua',
    nombre: 'Agua y alumbrado',
    bien: 18,
    mal: 'Hay tuberías rotas y calles a oscuras.',
    ok: 'Hay agua y luz en todas las calles.',
  },
  {
    id: 'colegios',
    nombre: 'Mantener los colegios',
    bien: 16,
    mal: 'En el colegio hay goteras y no funciona la calefacción.',
    ok: 'Los colegios están en buen estado.',
  },
  {
    id: 'bus',
    nombre: 'Autobuses',
    bien: 16,
    mal: 'El autobús pasa una vez cada hora y va lleno.',
    ok: 'El autobús pasa cada diez minutos.',
  },
  {
    id: 'policia',
    nombre: 'Policía y bomberos',
    bien: 16,
    mal: 'Tardan mucho en llegar a las emergencias.',
    ok: 'Llegan rápido a las emergencias.',
  },
  {
    id: 'ayudas',
    nombre: 'Ayuda a quien lo necesita',
    bien: 14,
    mal: 'Hay personas mayores solas y sin ayuda.',
    ok: 'Las personas que lo necesitan reciben ayuda.',
  },
  {
    id: 'parques',
    nombre: 'Parques y deporte',
    bien: 12,
    mal: 'Los columpios están rotos.',
    ok: 'Los parques y las pistas están cuidados.',
  },
  {
    id: 'fiestas',
    nombre: 'Cultura y fiestas',
    bien: 8,
    mal: 'Este año no hay fiestas y la biblioteca cierra por la tarde.',
    ok: 'Hay biblioteca, teatro y fiestas.',
  },
];
export const IMPUESTOS = [
  { id: 'bajos', nombre: 'Bajos', da: 80, dice: 'La gente paga poco, pero hay menos dinero.' },
  { id: 'medios', nombre: 'Medios', da: 100, dice: 'Ni mucho ni poco.' },
  { id: 'altos', nombre: 'Altos', da: 120, dice: 'Hay más dinero, pero a algunas familias les cuesta pagar.' },
];
export const nivel = (s, v) => v / s.bien;
export function animo(r, imp) {
  const m = SERVICIOS.map(s => Math.min(1.1, nivel(s, r[s.id]))),
    media = m.reduce((a, b) => a + b, 0) / m.length,
    peor = Math.min(...m);
  return Math.round(
    Math.max(0, Math.min(100, 100 * (0.75 * media + 0.25 * peor) - { bajos: 0, medios: 5, altos: 15 }[imp])),
  );
}
