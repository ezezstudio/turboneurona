export const PERSONAS = [
  ['Yo', '1.ª persona', 'singular'],
  ['Tú', '2.ª persona', 'singular'],
  ['Ella', '3.ª persona', 'singular'],
  ['Nosotros', '1.ª persona', 'plural'],
  ['Vosotros', '2.ª persona', 'plural'],
  ['Ellas', '3.ª persona', 'plural'],
].map(([nombre, per, num], id) => ({ id, nombre, per, num }));
const T = (id, nombre, cuando, modo = 'indicativo') => ({ id, nombre, cuando, modo });
export const TIEMPOS = [
  T('presente', 'Presente', 'Ahora'),
  T('imperfecto', 'Pretérito imperfecto', 'Antes, todos los días,'),
  T('simple', 'Pretérito perfecto simple', 'Ayer'),
  T('compuesto', 'Pretérito perfecto compuesto', 'Hoy ya'),
  T('pluscuam', 'Pretérito pluscuamperfecto', 'Cuando llegaste, ya'),
  T('futuro', 'Futuro', 'Mañana'),
  T('condicional', 'Condicional', 'Con más tiempo,'),
  T('subj', 'Presente', 'Ojalá', 'subjuntivo'),
  T('subjimp', 'Pretérito imperfecto', 'Me gustaría que', 'subjuntivo'),
];
const p = t => t.split(' ');
/* Terminaciones de los verbos regulares: -ar, -er, -ir */
const FIN = {
  presente: [p('o as a amos áis an'), p('o es e emos éis en'), p('o es e imos ís en')],
  imperfecto: [p('aba abas aba ábamos abais aban'), p('ía ías ía íamos íais ían'), p('ía ías ía íamos íais ían')],
  simple: [p('é aste ó amos asteis aron'), p('í iste ió imos isteis ieron'), p('í iste ió imos isteis ieron')],
  subj: [p('e es e emos éis en'), p('a as a amos áis an'), p('a as a amos áis an')],
  subjimp: [
    p('ara aras ara áramos arais aran'),
    p('iera ieras iera iéramos ierais ieran'),
    p('iera ieras iera iéramos ierais ieran'),
  ],
};
const FUT = p('é ás á emos éis án'),
  COND = p('ía ías ía íamos íais ían'),
  HE = p('he has ha hemos habéis han'),
  HABIA = p('había habías había habíamos habíais habían');
export const VERBOS = [
  { id: 'cantar', resto: 'una canción.' },
  { id: 'comer', resto: 'una manzana.' },
  { id: 'escribir', resto: 'una carta.', part: 'escrito', irr: ['compuesto', 'pluscuam'] },
  {
    id: 'tener',
    resto: 'un perro.',
    fut: 'tendr',
    formas: {
      presente: p('tengo tienes tiene tenemos tenéis tienen'),
      simple: p('tuve tuviste tuvo tuvimos tuvisteis tuvieron'),
      subj: p('tenga tengas tenga tengamos tengáis tengan'),
      subjimp: p('tuviera tuvieras tuviera tuviéramos tuvierais tuvieran'),
    },
  },
  {
    id: 'hacer',
    resto: 'la cena.',
    fut: 'har',
    part: 'hecho',
    formas: {
      presente: p('hago haces hace hacemos hacéis hacen'),
      simple: p('hice hiciste hizo hicimos hicisteis hicieron'),
      subj: p('haga hagas haga hagamos hagáis hagan'),
      subjimp: p('hiciera hicieras hiciera hiciéramos hicierais hicieran'),
    },
  },
  {
    id: 'ir',
    resto: 'al cine.',
    part: 'ido',
    formas: {
      presente: p('voy vas va vamos vais van'),
      imperfecto: p('iba ibas iba íbamos ibais iban'),
      simple: p('fui fuiste fue fuimos fuisteis fueron'),
      subj: p('vaya vayas vaya vayamos vayáis vayan'),
      subjimp: p('fuera fueras fuera fuéramos fuerais fueran'),
    },
  },
  {
    id: 'ser',
    resto: 'de este pueblo.',
    formas: {
      presente: p('soy eres es somos sois son'),
      imperfecto: p('era eras era éramos erais eran'),
      simple: p('fui fuiste fue fuimos fuisteis fueron'),
      subj: p('sea seas sea seamos seáis sean'),
      subjimp: p('fuera fueras fuera fuéramos fuerais fueran'),
    },
  },
].map(v => ({ ...v, nombre: v.id, conj: ['ar', 'er', 'ir'].indexOf(v.id.slice(-2)) }));

/* { raiz, fin, forma, irregular } */
export function conjuga(v, t, i) {
  const raiz = v.id.slice(0, -2),
    part = v.part ?? raiz + ['ado', 'ido', 'ido'][v.conj];
  if (t === 'compuesto' || t === 'pluscuam')
    return {
      raiz: '',
      fin: '',
      forma: `${(t === 'compuesto' ? HE : HABIA)[i]} ${part}`,
      irregular: ['escrito', 'hecho'].includes(part),
    };
  if (t === 'futuro' || t === 'condicional') {
    const b = v.fut ?? v.id,
      f = (t === 'futuro' ? FUT : COND)[i];
    return { raiz: b, fin: f, forma: b + f, irregular: !!v.fut };
  }
  if (v.formas?.[t]) return { raiz: '', fin: '', forma: v.formas[t][i], irregular: true };
  const f = FIN[t][v.conj][i];
  return { raiz, fin: f, forma: raiz + f, irregular: false };
}
