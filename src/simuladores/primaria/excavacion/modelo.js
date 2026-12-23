export const CAPAS = [
  { id: 'actual', nombre: 'Época actual', hace: 'hace menos de 100 años', color: '#8a6a45' },
  { id: 'media', nombre: 'Edad Media', hace: 'hace unos 900 años', color: '#b08a55' },
  { id: 'roma', nombre: 'Época romana', hace: 'hace unos 1.900 años', color: '#9a6642' },
  { id: 'prehistoria', nombre: 'Prehistoria', hace: 'hace unos 5.000 años', color: '#66503f' },
];
/* Dibujos centrados en 0,0, de unos 60 de ancho */
export const OBJETOS = [
  {
    id: 'chapa',
    capa: 0,
    nombre: 'Chapa de refresco',
    dice: 'Es de metal y tiene letras impresas a máquina.',
    d: '<circle r="19" fill="#dc2626" stroke="#e2e8f0" stroke-width="6" stroke-dasharray="6 4"/><circle r="9" fill="#fff"/>',
  },
  {
    id: 'peseta',
    capa: 0,
    nombre: 'Moneda de una peseta',
    dice: 'Se usó en España hasta 2002, antes del euro.',
    d: '<circle r="21" fill="#e0b84a" stroke="#8a6415" stroke-width="3"/><text y="9" text-anchor="middle" font-size="25" font-weight="700" fill="#6b4c0c">1</text>',
  },
  {
    id: 'herradura',
    capa: 1,
    nombre: 'Herradura',
    dice: 'Protegía los cascos de los caballos.',
    d: '<path d="M-14 22C-30 -30 30 -30 14 22" fill="none" stroke="#475569" stroke-width="10"/>',
  },
  {
    id: 'candil',
    capa: 1,
    nombre: 'Candil andalusí',
    dice: 'Una lámpara de aceite de Al-Ándalus. La mecha salía por el pico.',
    d: '<path d="M-24 4Q-24 20 -4 20H6Q18 18 32 2L10 0Q0 -8 -24 4z" fill="#3f8f6b" stroke="#1f5a41" stroke-width="2"/><path d="M-22 6Q-36 -6 -20 -8" fill="none" stroke="#1f5a41" stroke-width="5"/><rect x="-11" y="-16" width="13" height="16" fill="#3f8f6b" stroke="#1f5a41" stroke-width="2"/>',
  },
  {
    id: 'anfora',
    capa: 2,
    nombre: 'Ánfora',
    dice: 'Servía para llevar aceite, vino o salsa de pescado en barco.',
    d: '<path d="M-8 -28H8V-18Q22 -8 12 14L0 32L-12 14Q-22 -8 -8 -18z" fill="#d97745" stroke="#8a3f1c" stroke-width="2.5"/><path d="M-8 -25Q-25 -22 -16 -6M8 -25Q25 -22 16 -6" fill="none" stroke="#8a3f1c" stroke-width="4"/>',
  },
  {
    id: 'mosaico',
    capa: 2,
    nombre: 'Trozo de mosaico',
    dice: 'Los suelos de las casas ricas se hacían con miles de piedrecitas.',
    d: [0, 1, 2, 3]
      .flatMap(i =>
        [0, 1, 2, 3].map(
          j =>
            `<rect x="${i * 12 - 24}" y="${j * 12 - 24}" width="10.500" height="10.500" fill="${['#f1e6cf', '#b3392f', '#26476b'][i === j || i + j === 3 ? 1 : (i * j) % 3 ? 2 : 0]}"/>`,
        ),
      )
      .join(''),
  },
  {
    id: 'flecha',
    capa: 3,
    nombre: 'Punta de flecha de sílex',
    dice: 'Está tallada en piedra, a golpes. La usaban para cazar.',
    d: '<path d="M0 -28L15 8L6 8L5 24H-5L-6 8L-15 8z" fill="#cbd5e1" stroke="#334155" stroke-width="2.500"/><path d="M0 -20L-6 4M0 -20L6 2" stroke="#64748b" stroke-width="2"/>',
  },
  {
    id: 'cuenco',
    capa: 3,
    nombre: 'Cuenco hecho a mano',
    dice: 'Es de barro, sin torno, con rayas de adorno.',
    d: '<path d="M-27 -14H27Q24 22 0 22T-27 -14z" fill="#a8623a" stroke="#5b2f16" stroke-width="2.500"/><path d="M-24 -4L-16 4L-8 -4L0 4L8 -4L16 4L24 -4" fill="none" stroke="#f3dcc0" stroke-width="3"/>',
  },
];
export const COLS = 8,
  FILAS = 4;
export const HERRAMIENTAS = [
  { id: 'pala', nombre: 'Pala', horas: 1 },
  { id: 'paletin', nombre: 'Paletín', horas: 2 },
  { id: 'brocha', nombre: 'Brocha', horas: 1 },
];
/* Cada capa esconde sus dos objetos en columnas distintas */
export function yacimiento(azar) {
  const m = {};
  for (let f = 0; f < FILAS; f++) {
    const a = Math.floor(azar() * COLS),
      b = (a + 1 + Math.floor(azar() * (COLS - 1))) % COLS,
      l = OBJETOS.filter(o => o.capa === f);
    m[`${a}-${f}`] = l[0].id;
    m[`${b}-${f}`] = l[1].id;
  }
  return m;
}
export const PRIMERO = {
  '2-0': 'chapa',
  '6-0': 'peseta',
  '1-1': 'herradura',
  '5-1': 'candil',
  '3-2': 'anfora',
  '6-2': 'mosaico',
  '2-3': 'flecha',
  '5-3': 'cuenco',
};
