/* Edificios de 80 × 80 con el origen arriba a la izquierda */
const col = (xs, y, h) =>
    xs.map(x => `<rect x="${x}" y="${y}" width="7" height="${h}" fill="#fff" stroke="#8a7a5c"/>`).join(''),
  arcos = (y, n, w, x0) =>
    Array.from({ length: n }, (_, i) => {
      const x = x0 + i * w;
      return `<path d="M${x + 2} ${y + 14}V${y + 6}a${w / 2 - 2} ${w / 2 - 2} 0 0 1 ${w - 4} 0V${y + 14}z" fill="#6b5638"/>`;
    }).join('');
export const EDIFICIOS = [
  {
    id: 'foro',
    nombre: 'Foro',
    max: 1,
    dice: 'La plaza principal. Allí se hacían los negocios, los juicios y las reuniones.',
    d: `<rect x="4" y="10" width="72" height="62" fill="#efe3c8" stroke="#8a7a5c"/><rect x="4" y="10" width="72" height="9" fill="#c8553d"/><rect x="4" y="19" width="9" height="53" fill="#c8553d"/><rect x="67" y="19" width="9" height="53" fill="#c8553d"/>${col([17, 28, 39, 50, 59], 20, 13)}<rect x="35" y="48" width="10" height="16" fill="#94a3b8"/><circle cx="40" cy="43" r="5" fill="#94a3b8"/>`,
  },
  {
    id: 'templo',
    nombre: 'Templo',
    max: 2,
    dice: 'La casa de un dios, como Júpiter o Minerva. Solía estar al lado del foro.',
    d: `<path d="M6 30L40 8L74 30z" fill="#c8553d" stroke="#7c2d1b"/><rect x="8" y="30" width="64" height="6" fill="#efe3c8" stroke="#8a7a5c"/><rect x="14" y="36" width="52" height="28" fill="#b9a27a"/>${col([11, 23, 36.5, 50, 62], 36, 28)}<rect x="4" y="64" width="72" height="9" fill="#efe3c8" stroke="#8a7a5c"/>`,
  },
  {
    id: 'casas',
    nombre: 'Ínsula',
    gente: 200,
    dice: 'Un edificio de viviendas de alquiler, donde vivía casi todo el mundo. Abajo había tiendas.',
    d: `<rect x="12" y="14" width="56" height="58" fill="#e3a96f" stroke="#8a5a2c"/><path d="M8 15L16 5H64L72 15z" fill="#c8553d" stroke="#7c2d1b"/>${[21, 37].map(y => [19, 35, 51].map(x => `<rect x="${x}" y="${y}" width="10" height="10" fill="#5b4326"/>`).join('')).join('')}${arcos(57, 3, 17, 14)}`,
  },
  {
    id: 'domus',
    nombre: 'Domus',
    gente: 20,
    dice: 'La casa de una familia rica, con patio y jardín.',
    d: '<rect x="4" y="18" width="72" height="52" fill="#c8553d" stroke="#7c2d1b"/><rect x="17" y="29" width="18" height="28" fill="#efe3c8"/><rect x="21" y="36" width="10" height="13" fill="#38bdf8"/><rect x="42" y="29" width="24" height="28" fill="#86b36b"/><circle cx="50" cy="38" r="5" fill="#3f7a35"/><circle cx="58" cy="49" r="5" fill="#3f7a35"/>',
  },
  {
    id: 'mercado',
    nombre: 'Mercado',
    dice: 'El macellum: puestos de carne, pescado, pan y fruta.',
    d: `<rect x="6" y="26" width="68" height="46" fill="#efe3c8" stroke="#8a7a5c"/>${arcos(50, 4, 16, 8)}<path d="M6 26H74L68 12H12z" fill="#c8553d" stroke="#7c2d1b"/><circle cx="18" cy="42" r="4" fill="#dc2626"/><circle cx="29" cy="42" r="4" fill="#eab308"/><circle cx="51" cy="42" r="4" fill="#65a30d"/><circle cx="62" cy="42" r="4" fill="#dc2626"/>`,
  },
  {
    id: 'termas',
    nombre: 'Termas',
    max: 2,
    dice: 'Baños públicos con piscinas fría, templada y caliente. También se iba a charlar.',
    d: '<rect x="6" y="34" width="68" height="38" fill="#e8cf9f" stroke="#8a7a5c"/><path d="M14 34a16 16 0 0 1 32 0z" fill="#c8553d" stroke="#7c2d1b"/><path d="M50 34a10 10 0 0 1 20 0z" fill="#c8553d" stroke="#7c2d1b"/><rect x="13" y="50" width="54" height="15" fill="AGUA" stroke="#5b7f94"/>',
  },
  {
    id: 'teatro',
    nombre: 'Teatro',
    max: 1,
    dice: 'Un semicírculo con gradas, para ver comedias y tragedias.',
    d: '<path d="M4 52a36 36 0 0 1 72 0z" fill="#efe3c8" stroke="#8a7a5c"/><path d="M14 52a26 26 0 0 1 52 0M24 52a16 16 0 0 1 32 0" fill="none" stroke="#8a7a5c" stroke-width="2"/><rect x="8" y="55" width="64" height="14" fill="#c8553d" stroke="#7c2d1b"/>',
  },
  {
    id: 'anfiteatro',
    nombre: 'Anfiteatro',
    max: 1,
    dice: 'Redondo como una plaza de toros, para luchas de gladiadores.',
    d: '<ellipse cx="40" cy="42" rx="37" ry="30" fill="#efe3c8" stroke="#8a7a5c"/><ellipse cx="40" cy="42" rx="29" ry="22" fill="none" stroke="#8a7a5c" stroke-width="2"/><ellipse cx="40" cy="42" rx="19" ry="13" fill="#e2b96d" stroke="#8a7a5c"/>',
  },
];
export const COLS = 8,
  FILAS = 6;
const borde = (c, f) => !c || !f || c === COLS - 1 || f === FILAS - 1,
  cruce = (c, f) => (c === 3 || c === 4) && (f === 2 || f === 3);
/* Por qué no se puede poner ahí. Vacío si se puede. */
export function pega(id, c, f, puestos) {
  const e = EDIFICIOS.find(x => x.id === id),
    l = Object.entries(puestos),
    n = l.filter(([, v]) => v === id).length;
  if (e.max && n >= e.max) return `Ya hay ${n === 1 ? 'uno' : n}. Con eso basta para esta ciudad.`;
  if (id === 'foro' && !cruce(c, f)) return 'El foro va en el centro, donde se cruzan las dos calles principales.';
  if (id === 'anfiteatro' && !borde(c, f))
    return 'El anfiteatro reunía a muchísima gente: ponlo en el borde, junto a la muralla.';
  if (id === 'templo') {
    const fo = l.find(([, v]) => v === 'foro');
    if (!fo) return 'Pon antes el foro: el templo principal va a su lado.';
    const [a, b] = fo[0].split('-').map(Number);
    if (Math.abs(a - c) + Math.abs(b - f) > 1) return 'El templo va pegado al foro.';
  }
  return '';
}
export function mide(p, agua) {
  const n = id => Object.values(p).filter(v => v === id).length,
    gente = n('casas') * 200 + n('domus') * 20;
  return {
    gente,
    agua: agua ? 1600 : 200,
    comida: n('mercado') * 600,
    ocio: (n('termas') && agua ? 1 : 0) + n('teatro') + n('anfiteatro'),
    foro: n('foro'),
    templo: n('templo'),
    termas: n('termas'),
    tipos: new Set(Object.values(p)).size,
  };
}
