/* Tests de los simuladores que se describen con datos (`lab` o `taller`), uno por simulador.
   Miran que haya explicación para cada curso, que el dibujo no tenga huecos, que ninguna misión salga hecha
   y que todas se puedan resolver moviendo los mandos al azar. El azar empieza siempre igual: el resultado no cambia de una vez a otra. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { abreFuentes, fichasDe } from './ayuda.mjs';
import { INFINITO, SOLUCION } from './soluciones.mjs';

const carga = await abreFuentes();
const { mandos, estado, misiones } = await carga('/src/motor/laboratorio.js'),
  { cursosDe } = await carga('/src/motor/curso.js');
let semilla = 1,
  fallos = [];
const siembra = id => {
  semilla = [...id].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
};
const azar = (Math.random = () => {
  semilla = (semilla + 0x6d2b79f5) >>> 0;
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
});
const elige = l => l[Math.floor(azar() * l.length)];
const dice = (id, t) => {
  fallos.push(t);
};

function pruebaLab(id, lab) {
  const M = mandos(lab),
    T = lab.titular ? mandos({ mandos: [lab.titular] }) : [],
    todos = [...T, ...M],
    R = misiones(lab),
    hechas = new Set();
  if (R.length < 4 || R.length > 6) dice(id, `${R.length} misiones`);
  if (R.some(m => !m.texto || !m.pista || !m.logro || !m.prueba)) dice(id, 'misión incompleta');
  for (const m of todos) if (m.id && lab.inicio[m.id] === undefined) dice(id, `sin inicio para ${m.id}`);
  for (const m of M)
    if (m.tipo === 'cantidad') {
      const v = lab.inicio[m.id];
      if (v < m.min || v > m.max || Math.abs((v - m.min) / m.paso - Math.round((v - m.min) / m.paso)) > 1e-6)
        dice(id, `inicio de ${m.id} fuera de los pasos`);
      if (((m.max - m.min) / m.paso) % 1 > 1e-6 && 1 - (((m.max - m.min) / m.paso) % 1) > 1e-6)
        dice(id, `pasos de ${m.id} no llegan al máximo`);
    }
  const E0 = structuredClone(lab.inicio),
    s0 = estado(lab, E0);
  R.forEach((m, i) => {
    if (m.prueba(s0)) dice(id, `misión ${i + 1} hecha al entrar`);
  });
  const mira = E => {
    const s = estado(lab, E);
    let t;
    try {
      t =
        lab.dibuja(s) +
        JSON.stringify(lab.panel(s, 1)) +
        (lab.dice?.(s) ?? '') +
        (typeof lab.etiqueta === 'function' ? lab.etiqueta(s) : lab.etiqueta) +
        (typeof lab.nota === 'function' ? lab.nota(s) : '');
    } catch (e) {
      dice(id, `${e.message} con ${JSON.stringify(E).slice(0, 200)}`);
      return false;
    }
    const malo = t.match(/.{0,50}(NaN|undefined|Infinity|∞|\[object).{0,30}/);
    if (malo && !(malo[1] === '∞' && INFINITO.includes(id))) {
      dice(id, `«${malo[0]}» con ${JSON.stringify(E).slice(0, 200)}`);
      return false;
    }
    return true;
  };
  if (!mira(E0)) return;
  const revisa = E => {
    const s = estado(lab, E);
    R.forEach((m, i) => {
      if (!hechas.has(i) && m.prueba(s)) hechas.add(i);
    });
  };
  const botones = E => M.filter(m => m.tipo === 'boton' && (!m.si || m.si(estado(lab, E))) && !m.no?.(estado(lab, E)));
  const mueve = (E, p) => {
    for (const m of todos)
      if (m.tipo !== 'boton' && azar() < p && (!m.si || m.si(estado(lab, E))))
        E[m.id] =
          m.tipo === 'opciones'
            ? elige(m.opciones).id
            : +(m.min + m.paso * Math.floor(azar() * (Math.floor((m.max - m.min) / m.paso + 1e-6) + 1))).toFixed(6);
  };
  const t0 = Date.now(),
    vueltas = lab.anima ? 500 : 30000;
  for (let v = 0; v < vueltas && hechas.size < R.length && Date.now() - t0 < 30000; v++) {
    const E = structuredClone(lab.inicio),
      p = elige([0.3, 0.6, 1]);
    mueve(E, p);
    mueve(E, 0.2);
    revisa(E);
    const gusto = new Map(M.map(m => [m, azar() ** 4]));
    for (
      let k = 0;
      k <
      (botones(E).length || lab.pulsa ? elige(M.every(m => m.tipo === 'boton') ? [3, 8, 20, 45] : [1, 2, 6, 14]) : 0);
      k++
    ) {
      if (lab.pulsa && azar() < 0.6) lab.pulsa(E, azar() * 960, azar() * (lab.alto ?? 480));
      else {
        const l = botones(E);
        let r = azar() * l.reduce((a, m) => a + gusto.get(m), 0);
        l.find(m => (r -= gusto.get(m)) <= 0)?.hace(E);
      }
      if (lab.anima)
        for (let q = 0; q < elige([5, 40, 200]); q++) {
          lab.anima(E, 0.05);
          revisa(E);
        }
      if (azar() < 0.3) mueve(E, 0.3);
      revisa(E);
    }
    if (lab.anima)
      for (let q = 0; q < 300; q++) {
        lab.anima(E, 0.05);
        if (q % 2) revisa(E);
      }
    if (v < 60 && !mira(E)) return;
  }
  /* Y ahora, con orden: cada pareja de deslizadores, con cada opción */
  const Q = M.filter(m => m.tipo === 'cantidad'),
    O = todos
      .filter(m => m.tipo === 'opciones')
      .reduce((l, m) => l.flatMap(E => m.opciones.map(o => ({ ...E, [m.id]: o.id }))), [{}]);
  if (hechas.size < R.length && O.length <= 40)
    for (const o of O)
      for (const a of Q)
        for (const b of Q) {
          const na = Math.round((a.max - a.min) / a.paso),
            nb = Math.round((b.max - b.min) / b.paso);
          if ((a === b && Q.length > 1) || na * nb > 60000 || hechas.size === R.length) continue;
          for (let i = 0; i <= na; i++)
            for (let j = 0; j <= nb; j++)
              revisa({
                ...structuredClone(lab.inicio),
                ...o,
                [b.id]: +(b.min + j * b.paso).toFixed(6),
                [a.id]: +(a.min + i * a.paso).toFixed(6),
              });
        }
  /* Si caben, todas las combinaciones de deslizadores */
  const cuantos = Q.map(m => Math.round((m.max - m.min) / m.paso) + 1),
    total = cuantos.reduce((a, b) => a * b, 1);
  if (hechas.size < R.length && Q.length > 2 && total * O.length <= 250000)
    for (const o of O)
      for (let k = 0; k < total && hechas.size < R.length; k++) {
        let r = k;
        const E = { ...structuredClone(lab.inicio), ...o };
        Q.forEach((m, i) => {
          E[m.id] = +(m.min + (r % cuantos[i]) * m.paso).toFixed(6);
          r = Math.floor(r / cuantos[i]);
        });
        revisa(E);
      }
  for (const [n, E] of SOLUCION[id] ?? [])
    if (R[n - 1].prueba(estado(lab, { ...structuredClone(lab.inicio), ...E }))) hechas.add(n - 1);
  R.forEach((m, i) => {
    if (!hechas.has(i)) dice(id, `misión ${i + 1} sin resolver: ${m.texto}`);
  });
}
function pruebaTaller(id, taller) {
  if (taller.retos.length < 3 || taller.retos.length > 5) dice(id, `${taller.retos.length} actividades`);
  for (const r of taller.retos) {
    const mal = t => dice(id, `«${r.nombre}»: ${t}`),
      repe = l => new Set(l).size !== l.length;
    if (r.mision?.length !== 3) mal('misión incompleta');
    if (/undefined|\[object/.test(JSON.stringify(r))) mal('texto con huecos');
    if (r.tipo === 'clasifica') {
      const c = r.cajas.map(q => q[0]);
      r.cosas.forEach(q => {
        if (!c.includes(q[1])) mal(`caja ${q[1]}`);
        if (!q[2]) mal(`sin porqué: ${q[0]}`);
      });
      c.forEach(k => {
        if (!r.cosas.some(q => q[1] === k)) mal(`caja vacía ${k}`);
      });
      if (repe(r.cosas.map(q => q[0]))) mal('ficha repetida');
    } else if (r.tipo === 'ordena') {
      if (r.cosas.length < 4 || repe(r.cosas.map(q => q[0]))) mal('pocas fichas o repetidas');
    } else if (r.tipo === 'compone')
      r.frases.forEach(f => {
        if (!f.pide || !f.explica || f.piezas.length < 2) mal(`frase incompleta ${f.pide}`);
      });
    else if (r.tipo === 'analiza') {
      const e = r.etiquetas.map(q => q[0]);
      r.textos.forEach(t =>
        t.forEach(q => {
          if (q[1] !== null && !e.includes(q[1])) mal(`etiqueta ${q[1]}`);
        }),
      );
      e.forEach(k => {
        if (!r.textos.flat().some(q => q[1] === k)) mal(`etiqueta sin usar ${k}`);
      });
    } else if (r.tipo === 'responde')
      r.preguntas.forEach(q => {
        if (!q.p || q.ops.length < 2 || repe(q.ops) || !q.explica) mal(`pregunta ${q.p}`);
      });
    else if (r.tipo === 'senala') {
      const [o, n, e, s] = r.mapa ?? [0, r.alto ?? 480, 960, 0];
      r.puntos.forEach(q => {
        if (q[1] < o || q[1] > e || q[2] > n || q[2] < s || !q[3]) mal(`punto ${q[0]}`);
      });
    } else if (r.tipo === 'decide') {
      let bien = 0,
        total = 0;
      const ids = r.medidores.map(q => q[0]);
      const va = (m, i) => {
        if (i === r.pasos.length) {
          total++;
          if (r.meta(m)) bien++;
          r.fin(m);
          return;
        }
        for (const o of r.pasos[i].ops) {
          if (!o[2]) mal(`sin consecuencia: ${o[0]}`);
          const q = { ...m };
          for (const k in o[1]) {
            if (!ids.includes(k)) mal(`medidor ${k}`);
            q[k] = Math.max(0, Math.min(100, q[k] + o[1][k]));
          }
          va(q, i + 1);
        }
      };
      va(Object.fromEntries(r.medidores.map(q => [q[0], q[2]])), 0);
      if (!bien || bien > total * 0.7) mal(`se logra en ${bien} de ${total}`);
    } else mal(`tipo ${r.tipo}`);
  }
}
export function pruebaNivel(nivel) {
  for (const { id, carga: ficha } of fichasDe(nivel, carga))
    test(id, async () => {
      siembra(id);
      fallos = [];
      const s = await ficha(),
        propia = !s.lab && !s.taller;
      const cursos = propia ? (await carga(`/src/simuladores/${id}/cursos.js`)).default : s.cursos;
      for (const k of cursosDe({ curso: s.curso, nivel }))
        if (!cursos?.[k]?.length) dice(id, `sin explicación de ${k}.º`);
      if (
        Object.entries(cursos ?? {}).some(
          ([k, v]) => k.startsWith('mas') && !v.every(q => q.length === 2 && Array.isArray(q)),
        )
      )
        dice(id, 'detalles mal escritos');
      if (s.lab) pruebaLab(id, s.lab);
      else if (s.taller) {
        pruebaTaller(id, s.taller);
        if (!s.dibujo) dice(id, 'sin dibujo de portada');
      } else {
        /* Con página propia: sus misiones se juegan en el navegador; aquí, que estén completas */
        const { MISIONES } = await carga(`/src/simuladores/${id}/misiones.js`);
        if (MISIONES.length < 4 || MISIONES.length > 6) dice(id, `${MISIONES.length} misiones`);
        MISIONES.forEach((m, i) => {
          if (!m.texto || !m.pista || !m.logro || typeof m.prueba !== 'function')
            dice(id, `misión ${i + 1} incompleta`);
        });
        if (!s.pagina || !s.dibujo) dice(id, 'sin página o sin dibujo de portada');
      }
      assert.deepEqual(fallos, []);
    });
}
