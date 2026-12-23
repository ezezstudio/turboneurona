/* El comando que crea simuladores: que copie la plantilla, la apunte en el catálogo y avise de lo que falta.
   Trabaja en una carpeta temporal, sin tocar la web. */
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { crea } from '../herramientas/nuevo.mjs';
import { RAIZ } from './ayuda.mjs';

const copia = mkdtempSync(join(tmpdir(), 'simuladores-'));
after(() => rmSync(copia, { recursive: true, force: true }));
const CATALOGO = 'src/simuladores/eso/catalogo.js';
cpSync(join(RAIZ, CATALOGO), join(copia, CATALOGO));
cpSync(join(RAIZ, 'package.json'), join(copia, 'package.json'));

test('crea la carpeta y la pone al final de su materia', async () => {
  const antes = readFileSync(join(copia, CATALOGO), 'utf8');
  const ficha = await crea('eso/tema-nuevo', 'Física', 'lab', copia);
  assert.match(readFileSync(ficha, 'utf8'), /titulo: 'Tema nuevo'/);
  assert.doesNotMatch(readFileSync(ficha, 'utf8'), /__[A-Z]+__/);

  const { default: catalogo } = await import(`file://${join(copia, CATALOGO).replaceAll('\\', '/')}?despues`);
  assert.equal(catalogo.materias.find(([m]) => m === 'Física')[2].at(-1), 'tema-nuevo');
  /* Lo demás se queda como estaba */
  assert.equal(readFileSync(join(copia, CATALOGO), 'utf8').replace(/\s*'tema-nuevo',/, ''), antes);
});

test('explica qué falta', async () => {
  await assert.rejects(crea('palancas', 'Física'), /Di el nivel y el tema/);
  await assert.rejects(crea('eso/palancas', 'Alquimia'), /Di la materia.*Física/);
  await assert.rejects(crea('eso/palancas', 'Física', 'juego'), /La plantilla tiene que ser/);
  await assert.rejects(crea('eso/fisica', 'Física', 'lab', copia), /ya es la dirección de una materia/);
});
