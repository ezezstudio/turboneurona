export const COSAS = [
  { id: 'clip', nombre: 'Clip de acero', atrae: true, porque: 'El acero está hecho sobre todo de hierro.' },
  { id: 'lata', nombre: 'Lata de aluminio', porque: 'El aluminio es un metal, pero el imán no lo atrae.' },
  {
    id: 'tornillo',
    nombre: 'Tornillo de hierro',
    atrae: true,
    porque: 'El hierro es el metal que mejor atraen los imanes.',
  },
  { id: 'anillo', nombre: 'Anillo de oro', porque: 'El oro es un metal, pero el imán no lo atrae.' },
  { id: 'lapiz', nombre: 'Lápiz de madera', porque: 'La madera no es magnética.' },
  {
    id: 'niquel',
    nombre: 'Trozo de níquel',
    atrae: true,
    porque: 'El níquel es otro de los pocos metales que atraen los imanes.',
  },
  { id: 'hilo', nombre: 'Hilo de cobre', porque: 'El cobre es un metal, pero el imán no lo atrae.' },
  { id: 'vaso', nombre: 'Vaso de plástico', porque: 'El plástico no es magnético.' },
];
/* Cuantas más pilas y más vueltas, más fuerza. Sin hierro dentro, casi nada. */
export const clips = e =>
  e.corriente ? Math.min(24, Math.round(((e.pilas * e.vueltas) / 5) * (e.nucleo === 'hierro' ? 1 : 0.05))) : 0;
