/* Hace src/datos/mapas.json. Uso: node herramientas/mapas.mjs <carpeta es/ del paquete es-atlas 0.6.0> src/datos/mapas.json
   España: IGN (CC BY 4.0) a través de es-atlas. Países: Natural Earth, a través de world-atlas.
   Natural Earth dibuja Crimea dentro de Rusia; aquí se devuelve a Ucrania, como la reconocen la ONU y España. */
import fs from 'fs';
import { createRequire } from 'module';
const R = createRequire(import.meta.url);
const { feature } = R('topojson-client');
const lee = f => JSON.parse(fs.readFileSync(f)),
  r = n => Math.round(n * 10) / 10;
const dentro = (a, x, y) => {
  let d = false;
  for (let i = 0, j = a.length - 1; i < a.length; j = i++)
    if (a[i][1] > y !== a[j][1] > y && x < ((a[j][0] - a[i][0]) * (y - a[i][1])) / (a[j][1] - a[i][1]) + a[i][0])
      d = !d;
  return d;
};
const area = a =>
  Math.abs(
    a.reduce((s, p, i) => {
      const q = a[(i + 1) % a.length];
      return s + p[0] * q[1] - q[0] * p[1];
    }, 0) / 2,
  );
/* Punto interior más lejos del borde, para el rótulo */
function centro(a) {
  const xs = a.map(p => p[0]),
    ys = a.map(p => p[1]),
    [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  let m = [-1];
  for (let i = 1; i < 24; i++)
    for (let j = 1; j < 24; j++) {
      const x = x0 + ((x1 - x0) * i) / 24,
        y = y0 + ((y1 - y0) * j) / 24;
      if (!dentro(a, x, y)) continue;
      let d = 1e9;
      for (const p of a) d = Math.min(d, Math.hypot(p[0] - x, p[1] - y));
      if (d > m[0]) m = [d, x, y];
    }
  return m[0] < 0 ? [xs[0], ys[0]] : m.slice(1);
}
const simple = a => {
  const o = [];
  for (const p of a) {
    const q = [r(p[0]), r(p[1])],
      u = o.at(-1);
    if (!u || Math.hypot(u[0] - q[0], u[1] - q[1]) >= 0.7) o.push(q);
  }
  return o;
};
function pieza(f, proy, id, nombre, min) {
  const ps = (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).map(p =>
    p.map(a => a.map(proy)),
  );
  const g = ps.map(p => p[0]).sort((a, b) => area(b) - area(a)),
    mayor = area(g[0]);
  const buenas = ps.filter(p => area(p[0]) > min || p[0] === g[0]);
  return {
    id,
    nombre,
    x: r(centro(g[0])[0]),
    y: r(centro(g[0])[1]),
    a: Math.round(mayor),
    d: buenas
      .map(p =>
        p
          .map(simple)
          .filter(a => a.length > 2)
          .map(a => 'M' + a.map(q => q.join(' ')).join('L') + 'z')
          .join(''),
      )
      .join(''),
  };
}
/* España: 960 × 640; Canarias, en su recuadro */
const K = 66,
  C = Math.cos((40 * Math.PI) / 180),
  esp = ([x, y]) =>
    y < 30 ? [16 + (x + 18.4) * K * C, 630 + (27.5 - y) * K] : [165 + (x + 9.6) * K * C * 1.0, 18 + (44.0 - y) * K];
const COM = {
  '01': 'Andalucía',
  '02': 'Aragón',
  '03': 'Asturias',
  '04': 'Islas Baleares',
  '05': 'Canarias',
  '06': 'Cantabria',
  '07': 'Castilla y León',
  '08': 'Castilla-La Mancha',
  '09': 'Cataluña',
  10: 'Comunidad Valenciana',
  11: 'Extremadura',
  12: 'Galicia',
  13: 'Madrid',
  14: 'Murcia',
  15: 'Navarra',
  16: 'País Vasco',
  17: 'La Rioja',
  18: 'Ceuta',
  19: 'Melilla',
};
const PRO =
  'Álava,Albacete,Alicante,Almería,Ávila,Badajoz,Islas Baleares,Barcelona,Burgos,Cáceres,Cádiz,Castellón,Ciudad Real,Córdoba,A Coruña,Cuenca,Girona,Granada,Guadalajara,Gipuzkoa,Huelva,Huesca,Jaén,León,Lleida,La Rioja,Lugo,Madrid,Málaga,Murcia,Navarra,Ourense,Asturias,Palencia,Las Palmas,Pontevedra,Salamanca,Santa Cruz de Tenerife,Cantabria,Segovia,Sevilla,Soria,Tarragona,Teruel,Toledo,Valencia,Valladolid,Bizkaia,Zamora,Zaragoza,Ceuta,Melilla'.split(
    ',',
  );
const T1 = lee(process.argv[2] + '/autonomous_regions.json'),
  T2 = lee(process.argv[2] + '/provinces.json');
const com = feature(T1, T1.objects.autonomous_regions)
  .features.filter(f => COM[f.id])
  .map(f => pieza(f, esp, f.id, COM[f.id], 0.6));
const pro = feature(T2, T2.objects.provinces)
  .features.filter(f => +f.id >= 1 && +f.id <= 52)
  .map(f => pieza(f, esp, f.id, PRO[+f.id - 1], 0.6));
/* Europa: proyección acimutal equivalente con centro en 52° N, 12° E */
const W = R('world-atlas/countries-50m.json'),
  G = Math.PI / 180,
  f0 = 52 * G,
  l0 = 12 * G;
const eur = ([x, y]) => {
  const f = y * G,
    l = x * G - l0,
    k = Math.sqrt(2 / (1 + Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(l))),
    E = 905;
  return [
    440 + E * k * Math.cos(f) * Math.sin(l),
    395 - E * k * (Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(l)),
  ];
};
const PAIS = {
  '008': ['Albania', 'Tirana'],
  '020': ['Andorra', 'Andorra la Vieja'],
  '040': ['Austria', 'Viena'],
  112: ['Bielorrusia', 'Minsk'],
  '056': ['Bélgica', 'Bruselas'],
  '070': ['Bosnia y Herzegovina', 'Sarajevo'],
  100: ['Bulgaria', 'Sofía'],
  191: ['Croacia', 'Zagreb'],
  203: ['Chequia', 'Praga'],
  208: ['Dinamarca', 'Copenhague'],
  233: ['Estonia', 'Tallin'],
  246: ['Finlandia', 'Helsinki'],
  250: ['Francia', 'París'],
  276: ['Alemania', 'Berlín'],
  300: ['Grecia', 'Atenas'],
  348: ['Hungría', 'Budapest'],
  352: ['Islandia', 'Reikiavik'],
  372: ['Irlanda', 'Dublín'],
  380: ['Italia', 'Roma'],
  428: ['Letonia', 'Riga'],
  440: ['Lituania', 'Vilna'],
  442: ['Luxemburgo', 'Luxemburgo'],
  470: ['Malta', 'La Valeta'],
  498: ['Moldavia', 'Chisináu'],
  499: ['Montenegro', 'Podgorica'],
  528: ['Países Bajos', 'Ámsterdam'],
  807: ['Macedonia del Norte', 'Skopie'],
  578: ['Noruega', 'Oslo'],
  616: ['Polonia', 'Varsovia'],
  620: ['Portugal', 'Lisboa'],
  642: ['Rumanía', 'Bucarest'],
  643: ['Rusia', 'Moscú'],
  688: ['Serbia', 'Belgrado'],
  703: ['Eslovaquia', 'Bratislava'],
  705: ['Eslovenia', 'Liubliana'],
  724: ['España', 'Madrid'],
  752: ['Suecia', 'Estocolmo'],
  756: ['Suiza', 'Berna'],
  804: ['Ucrania', 'Kiev'],
  826: ['Reino Unido', 'Londres'],
  196: ['Chipre', 'Nicosia'],
};
const UE = new Set(
  '040 056 100 191 196 203 208 233 246 250 276 300 348 372 380 428 440 442 470 528 616 620 642 703 705 724 752'.split(
    ' ',
  ),
);
const fs2 = feature(W, W.objects.countries).features,
  poli = f => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates);
const ru = fs2.find(f => f.id === '643'),
  ua = fs2.find(f => f.id === '804'),
  en = (f, x, y) => poli(f).findIndex(p => dentro(p[0], x, y));
const k = en(ru, 34.3, 45.2);
if (k >= 0) {
  const p = poli(ru);
  ua.geometry = { type: 'MultiPolygon', coordinates: [...poli(ua), p[k]] };
  ru.geometry = { type: 'MultiPolygon', coordinates: p.filter((_, i) => i !== k) };
}
const cae = p => p[0].some(([x, y]) => x > -30 && x < 75 && y > 26 && y < 75);
/* Fuera de la vista no hace falta detalle: se recorta al recuadro */
function corta(a) {
  const L = [
    [p => p[0] >= -30, 0, -30],
    [p => p[0] <= 990, 0, 990],
    [p => p[1] >= -30, 1, -30],
    [p => p[1] <= 750, 1, 750],
  ];
  for (const [ok, e, v] of L) {
    const o = [];
    a.forEach((p, i) => {
      const q = a[(i + 1) % a.length];
      if (ok(p)) o.push(p);
      if (ok(p) !== ok(q)) {
        const t = (v - p[e]) / (q[e] - p[e]);
        o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    });
    a = o;
    if (!a.length) break;
  }
  return a;
}
const hazE = (f, id, n) => {
  const ps = poli(f)
    .map(p => p.map(a => (f.id === '643' ? a.map(([x, y]) => [x < -100 ? x + 360 : x, y]) : a)))
    .filter(cae)
    .map(p => p.map(a => corta(a.map(eur))).filter(a => a.length > 2))
    .filter(p => p.length);
  if (!ps.length) return null;
  return pieza({ geometry: { type: 'MultiPolygon', coordinates: ps } }, p => p, id, n, 2);
};
const paises = [],
  resto = [];
for (const f of fs2) {
  const p = PAIS[f.id],
    q = hazE(f, f.id, p?.[0]);
  if (!q) continue;
  if (p) paises.push({ ...q, capital: p[1], ue: UE.has(f.id) });
  else resto.push(q.d);
}
/* Portugal, Francia, Marruecos… detrás de España */
const vecinos = fs2
  .filter(f => ['620', '250', '504', '012', '020'].includes(f.id))
  .map(f => {
    const ps = poli(f)
      .map(p => p.map(a => corta(a.map(([x, y]) => [165 + (x + 9.6) * K * C, 18 + (44 - y) * K]))))
      .filter(p => p[0].length > 2);
    return pieza({ geometry: { type: 'MultiPolygon', coordinates: ps } }, p => p, f.id, '', 2).d;
  })
  .join('');
fs.writeFileSync(
  process.argv[3],
  JSON.stringify({ comunidades: com, provincias: pro, paises, resto: resto.join(''), vecinos }),
);
