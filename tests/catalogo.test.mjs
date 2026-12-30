/* Que no falte ni sobre ninguna actividad en los catálogos, en las rutas ni en el documento del currículo. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { NIVELES, RAIZ, abreFuentes, carpetas, fichasDe } from './ayuda.mjs';

const carga = await abreFuentes(),
  lee = f => readFileSync(join(RAIZ, f), 'utf8');
for (const nivel of NIVELES) {
  test(`${nivel}: el catálogo y las carpetas coinciden`, async () => {
    const {
        default: { areas, materias },
      } = await carga(`/src/simuladores/${nivel}/catalogo.js`),
      hay = carpetas(nivel),
      puestos = new Set(materias.flatMap(m => m[2])),
      ids = areas.map(a => a.id);
    assert.deepEqual(
      [...puestos].filter(c => !hay.includes(c)),
      [],
      'en el catálogo, pero sin carpeta',
    );
    assert.deepEqual(
      hay.filter(c => !puestos.has(c)),
      [],
      'con carpeta, pero fuera del catálogo',
    );
    assert.deepEqual(
      materias.flatMap(m => m[1]).filter(a => !ids.includes(a)),
      [],
      'materias que no existen',
    );
  });
  test(`${nivel}: las fichas están completas y no se repiten títulos`, async () => {
    const vistos = new Map();
    for (const { id, carga: ficha } of fichasDe(nivel, carga)) {
      const { titulo, curso, texto } = await ficha();
      assert.ok(titulo && curso && texto, `${id}: falta título, curso o texto`);
      assert.match(curso, /^\d\.º(( a | y )\d\.º)?$/, `${id}: curso mal escrito`);
      assert.ok(!vistos.has(titulo), `«${titulo}» está en ${id} y en ${vistos.get(titulo)}`);
      vistos.set(titulo, id);
    }
  });
}
test('solo se llaman simuladores las páginas que lo son', async () => {
  const { PAGINAS } = await carga('/src/paginas.js');
  for (const nivel of NIVELES)
    for (const { id, carga: ficha } of fichasDe(nivel, carga)) {
      const { simulador, taller } = await ficha();
      const { titulo, descripcion } = PAGINAS.find(p => p.ficha?.id === id);
      assert.ok(!(simulador && taller), `${id}: un taller no es un simulador`);
      assert.equal(/: simulador de /.test(titulo), !!simulador, `${id}: ${titulo}`);
      assert.equal(/ Simulador interactivo /.test(descripcion), !!simulador, `${id}: ${descripcion}`);
    }
  for (const p of PAGINAS)
    if (!p.ficha) assert.doesNotMatch(p.titulo + p.descripcion, /simulador/i, `${p.ruta}: se habla de todas`);
});
test('el documento por niveles está al día', async () => {
  const doc = lee('SIMULADORES-POR-NIVEL.md');
  for (const nivel of NIVELES)
    for (const { id, carga: ficha } of fichasDe(nivel, carga)) {
      const { titulo, texto } = await ficha();
      assert.ok(doc.includes(`**${titulo}** | ${texto}`), `falta ${id}: ejecuta «node herramientas/lista.mjs»`);
    }
});

/* Un lienzo de mentira que se queja si le llega un número o un color que no lo es */
function lienzoVigilado() {
  const avisos = [];
  const nada = () => ctx;
  const ctx = new Proxy(
    { measureText: t => ({ width: String(t).length * 8 }), canvas: { width: 160, height: 90 } },
    {
      get: (o, k) =>
        o[k] ??
        ((...datos) => {
          if (datos.flat().some(d => d === undefined || Number.isNaN(d))) avisos.push(`${String(k)}(${datos})`);
          return nada();
        }),
      set(o, k, v) {
        const mal = /Style$/.test(k) ? !v || typeof v === 'number' : v === undefined || Number.isNaN(v);
        if (mal) avisos.push(`${k} = ${v}`);
        return true;
      },
    },
  );
  return { ctx, avisos };
}
test('las imágenes de las portadas se dibujan', async () => {
  globalThis.Path2D ??= class {};
  const mal = [];
  for (const nivel of NIVELES)
    for (const { id, carga: ficha } of fichasDe(nivel, carga)) {
      const { dibujo, lab } = await ficha();
      if (!dibujo) {
        if (!lab) mal.push(`${id}: sin dibujo`);
        continue;
      }
      const { ctx, avisos } = lienzoVigilado();
      try {
        dibujo(ctx, 160, 90);
      } catch (e) {
        /* Los planetas necesitan un lienzo de verdad: se ven en los tests con navegador */
        if (!/(document|window) is not defined/.test(e.message)) avisos.push(e.message);
      }
      if (avisos.length) mal.push(`${id}: ${avisos.slice(0, 3).join('; ')}`);
    }
  assert.deepEqual(mal, []);
});

test('cada curso se presenta con una actividad suya', async () => {
  const { NIVELES } = await carga('/src/simuladores/niveles.js');
  const { simuladoresDe } = await carga('/src/simuladores/catalogo.js');
  const { cursosDe } = await carga('/src/motor/curso.js');
  for (const n of NIVELES)
    for (const c of n.cursos) {
      const id = n.dibujos[c];
      const ficha = simuladoresDe(n.id).find(s => s.id === `${n.id}/${id}`);
      assert.ok(ficha && cursosDe(ficha).includes(c), `${c}.º de ${n.nombre}: ${id}`);
    }
});
