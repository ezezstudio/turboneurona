/* Sílabas, tónica, sinalefas y rima en español. */
const FUERTES = 'aáeéoó',
  DEBILES = 'iuü',
  VOCAL = /[aeiouáéíóúü]/;
const GRUPOS = new Set(['pr', 'br', 'tr', 'dr', 'cr', 'gr', 'fr', 'pl', 'bl', 'cl', 'gl', 'fl', 'ch', 'll', 'rr']);
const LLANO = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' };
const pelada = t => t.replace(/[áéíóúü]/g, c => LLANO[c]);

/* Letras con su papel: v (vocal) o c. La u de que, qui, gue y gui no suena. */
function letras(p) {
  return [...p].map((c, i) => {
    if (c === 'u' && (p[i - 1] === 'q' || (p[i - 1] === 'g' && /[eiéí]/.test(p[i + 1] ?? ''))))
      return { c, v: false, muda: true };
    if (c === 'y') return { c, v: i === p.length - 1 };
    return { c, v: VOCAL.test(c) };
  });
}
const debil = c => DEBILES.includes(c) || c === 'y',
  juntas = (a, b) =>
    !(FUERTES.includes(a) && FUERTES.includes(b)) &&
    (debil(a) || debil(b)) &&
    !(/[íú]/.test(a) && !debil(b)) &&
    !(/[íú]/.test(b) && !debil(a));

export function silabas(palabra) {
  const l = letras(palabra.toLowerCase()),
    nucleos = [];
  l.forEach((q, i) => {
    if (!q.v) return;
    const u = nucleos.at(-1);
    if (u && u[1] === i - 1 && juntas(l[i - 1].c, q.c)) u[1] = i;
    else nucleos.push([i, i]);
  });
  if (!nucleos.length) return [palabra];
  const cortes = [0];
  for (let k = 1; k < nucleos.length; k++) {
    const a = nucleos[k - 1][1] + 1,
      b = nucleos[k][0];
    /* La u muda va pegada a su consonante */
    const c = l.slice(a, b),
      mudas = c.filter(q => q.muda).length,
      n = c.length - mudas,
      dos = c
        .filter(q => !q.muda)
        .slice(-2)
        .map(q => q.c)
        .join('');
    const pasa = n <= 1 ? n : GRUPOS.has(dos) ? 2 : 1;
    cortes.push(b - pasa - mudas);
  }
  return cortes.map((c, i) => palabra.slice(c, cortes[i + 1]));
}
export function tonica(palabra) {
  const s = silabas(palabra),
    t = s.findIndex(q => /[áéíóú]/i.test(q));
  if (t >= 0) return t;
  return s.length === 1 || !/[aeiouns]$/i.test(palabra) ? s.length - 1 : s.length - 2;
}
export const palabrasDe = verso => verso.match(/[a-záéíóúüñ]+/gi) ?? [];

/* { silabas: [{ t, une }], n, metrica, final } — une: esa sílaba nace de una sinalefa */
export function mide(verso) {
  const ps = palabrasDe(verso),
    lista = [];
  ps.forEach((p, i) => {
    const s = silabas(p),
      b = p.toLowerCase(),
      antes = ps[i - 1]?.toLowerCase();
    const une =
      antes &&
      /[aeiouáéíóúüy]$/.test(antes) &&
      (/^h?[aeiouáéíóú]/.test(b) || b === 'y') &&
      !/^(hie|hue|ia|ie|io)/.test(b);
    s.forEach((t, k) => {
      if (!k && une) {
        lista.at(-1).t += '‿' + t;
        lista.at(-1).une = true;
      } else lista.push({ t, une: false });
    });
  });
  if (!ps.length) return { silabas: [], n: 0, metrica: 0, final: 0 };
  const u = ps.at(-1),
    desde = silabas(u).length - tonica(u),
    final = desde === 1 ? 1 : desde >= 3 ? -1 : 0;
  return { silabas: lista, n: lista.length, metrica: lista.length + final, final };
}
/* Lo que suena desde la última vocal tónica */
export function cola(verso) {
  const u = palabrasDe(verso).at(-1)?.toLowerCase();
  if (!u) return null;
  const s = silabas(u),
    k = tonica(u),
    t = s[k],
    vs = letras(t)
      .map((q, i) => ({ ...q, i }))
      .filter(q => q.v);
  if (!vs.length) return null;
  const v = vs.find(q => /[áéíóú]/.test(q.c)) ?? vs.find(q => FUERTES.includes(q.c)) ?? vs.at(-1);
  const resto = pelada(t.slice(v.i) + s.slice(k + 1).join(''))
    .replace(/h/g, '')
    .replace(/v/g, 'b')
    .replace(/ll/g, 'y')
    .replace(/qu/g, 'k')
    .replace(/z/g, 'c');
  const nucleo = q => {
    const x = letras(q)
      .filter(z => z.v)
      .map(z => pelada(z.c));
    return x.find(z => 'aeo'.includes(z)) ?? x.at(-1) ?? '';
  };
  return {
    sonido: resto,
    vocales:
      pelada(v.c) +
      s
        .slice(k + 1)
        .filter((_, i, a) => i === a.length - 1)
        .map(nucleo)
        .join(''),
  };
}
export function rima(a, b) {
  const x = cola(a),
    y = cola(b);
  if (!x || !y) return null;
  return x.sonido === y.sonido ? 'consonante' : x.vocales === y.vocales ? 'asonante' : null;
}
