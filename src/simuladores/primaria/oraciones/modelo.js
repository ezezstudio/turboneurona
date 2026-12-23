/* g = género (m, f), n = número (s, p), per = persona. Sin g o sin n: sirve para los dos. */
const D = (t, g, n) => ({ t, g, n }),
  N = (t, g, n, vivo) => ({ t, g, n, vivo }),
  V = (t, per, n, tipo) => ({ t, per, n, tipo });
export const BANCO = {
  det: {
    nombre: 'Determinante',
    piezas: [
      D('el', 'm', 's'),
      D('la', 'f', 's'),
      D('los', 'm', 'p'),
      D('las', 'f', 'p'),
      D('un', 'm', 's'),
      D('unas', 'f', 'p'),
      D('mi', null, 's'),
      D('mis', null, 'p'),
    ],
  },
  nombre: {
    nombre: 'Nombre',
    piezas: [
      N('perro', 'm', 's', true),
      N('gata', 'f', 's', true),
      N('niños', 'm', 'p', true),
      N('abuelas', 'f', 'p', true),
      N('mesa', 'f', 's', false),
      N('zapatos', 'm', 'p', false),
    ],
  },
  adj: {
    nombre: 'Adjetivo',
    piezas: [
      D('pequeño', 'm', 's'),
      D('pequeña', 'f', 's'),
      D('pequeños', 'm', 'p'),
      D('pequeñas', 'f', 'p'),
      D('alegre', null, 's'),
      D('alegres', null, 'p'),
    ],
  },
  pron: {
    nombre: 'Pronombre',
    piezas: [
      { t: 'yo', per: 1, n: 's' },
      { t: 'tú', per: 2, n: 's' },
      { t: 'ella', per: 3, n: 's' },
      { t: 'nosotros', per: 1, n: 'p' },
      { t: 'vosotras', per: 2, n: 'p' },
      { t: 'ellos', per: 3, n: 'p' },
    ],
  },
  verbo: {
    nombre: 'Verbo',
    piezas: [
      V('como', 1, 's', 'comer'),
      V('comes', 2, 's', 'comer'),
      V('come', 3, 's', 'comer'),
      V('comemos', 1, 'p', 'comer'),
      V('coméis', 2, 'p', 'comer'),
      V('comen', 3, 'p', 'comer'),
      V('canto', 1, 's', 'cantar'),
      V('cantas', 2, 's', 'cantar'),
      V('canta', 3, 's', 'cantar'),
      V('cantamos', 1, 'p', 'cantar'),
      V('cantáis', 2, 'p', 'cantar'),
      V('cantan', 3, 'p', 'cantar'),
    ],
  },
  comp: {
    nombre: 'Complemento',
    piezas: [
      { t: 'una manzana', solo: 'comer' },
      { t: 'una canción', solo: 'cantar' },
      { t: 'en el parque' },
      { t: 'muy despacio' },
    ],
  },
};
const GENERO = { m: 'masculino', f: 'femenino' },
  NUMERO = { s: 'singular', p: 'plural' };
const PERSONA = { 1: 'primera', 2: 'segunda', 3: 'tercera' };
const choca = (a, b, k) => a[k] && b[k] && a[k] !== b[k];
const c = t => `«${t}»`;

/* Revisa la frase: { estado: 'incompleta' | 'error' | 'bien', mensaje, malas: [huecos], rara, tacito } */
export function revisa(f) {
  const { det, nombre, adj, pron, verbo, comp } = f;
  const errores = [],
    malas = new Set();
  const error = (texto, ...h) => {
    errores.push(texto);
    h.forEach(x => malas.add(x));
  };
  for (const [k, p] of [
    ['det', det],
    ['adj', adj],
  ]) {
    if (!p || !nombre) continue;
    if (choca(p, nombre, 'g'))
      error(`${c(nombre.t)} es ${GENERO[nombre.g]} y ${c(p.t)} es ${GENERO[p.g]}.`, k, 'nombre');
    if (choca(p, nombre, 'n'))
      error(`${c(nombre.t)} está en ${NUMERO[nombre.n]} y ${c(p.t)} está en ${NUMERO[p.n]}.`, k, 'nombre');
  }
  const sujeto = pron || (nombre && { ...nombre, per: 3 });
  if (sujeto && verbo) {
    const h = pron ? 'pron' : 'nombre';
    if (sujeto.n !== verbo.n)
      error(`El sujeto está en ${NUMERO[sujeto.n]} y ${c(verbo.t)} está en ${NUMERO[verbo.n]}.`, h, 'verbo');
    else if (sujeto.per !== verbo.per)
      error(
        `${c(verbo.t)} va con la ${PERSONA[verbo.per]} persona, y ${c(sujeto.t)} es ${PERSONA[sujeto.per]} persona.`,
        h,
        'verbo',
      );
  }
  if (errores.length) return { estado: 'error', mensaje: errores[0], malas };
  const falta = t => ({ estado: 'incompleta', mensaje: t, malas });
  if ((det || adj) && !nombre) return falta('Falta el nombre: ¿de quién o de qué hablas?');
  if (nombre && !det) return falta(`Falta un determinante delante de ${c(nombre.t)}.`);
  if (!verbo) return falta(sujeto ? 'Falta el verbo: ¿qué hace?' : 'Elige piezas para formar una oración.');
  if (!sujeto && verbo.per === 3) return falta(`¿Quién ${verbo.t}? Puede ser él, ella, un animal… Añade un sujeto.`);
  const rara = (sujeto && nombre && !nombre.vivo) || (comp?.solo && comp.solo !== verbo.tipo);
  return {
    estado: 'bien',
    rara: !!rara,
    tacito: !sujeto,
    malas,
    mensaje: !sujeto
      ? `No hace falta decir quién: por el verbo sabemos que es ${c({ '1s': 'yo', '2s': 'tú', '1p': 'nosotros', '2p': 'vosotros' }[verbo.per + verbo.n])}. Es un sujeto omitido.`
      : rara
        ? 'Todas las palabras concuerdan, aunque lo que dice es un disparate.'
        : 'Todas las palabras concuerdan.',
  };
}
export const escribe = f => {
  const t = [f.pron?.t, f.det?.t, f.nombre?.t, f.adj?.t, f.verbo?.t, f.comp?.t].filter(Boolean).join(' ');
  return t && t[0].toUpperCase() + t.slice(1) + '.';
};
