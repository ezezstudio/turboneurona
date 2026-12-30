/* Crea una actividad que ya funciona, para cambiarle el contenido:
     npm run nuevo -- eso/palancas "Tecnología"
     npm run nuevo -- primaria/refranes "Lengua" taller
   Copia una plantilla en su carpeta y lo apunta en el catálogo de su nivel. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { format, resolveConfig } from 'prettier';

const RAIZ = fileURLToPath(new URL('../', import.meta.url));
const PLANTILLAS = ['lab', 'taller'];
/* Con qué cursos se crea. Después se cambian en su index.js */
const CURSOS = { primaria: [5, 6], eso: [3, 4], bachillerato: [1, 2] };

const escribe = async (archivo, codigo) => {
  const estilo = await resolveConfig(join(RAIZ, 'package.json'));
  mkdirSync(dirname(archivo), { recursive: true });
  writeFileSync(archivo, await format(codigo, { ...estilo, parser: 'babel' }));
};

export async function crea(nombre = '', materia = '', plantilla = 'lab', raiz = RAIZ) {
  const [, nivel, tema] = nombre.match(/^(primaria|eso|bachillerato)\/([a-z][a-z0-9-]*)$/) ?? [];
  if (!nivel) throw new Error('Di el nivel y el tema, en minúsculas y sin tildes: eso/palancas');
  if (!PLANTILLAS.includes(plantilla)) throw new Error(`La plantilla tiene que ser ${PLANTILLAS.join(' o ')}`);

  const carpeta = join(raiz, 'src/simuladores', nivel);
  const ficha = join(carpeta, tema, 'index.js');
  if (existsSync(dirname(ficha))) throw new Error(`Ya existe ${nombre}`);

  const { default: catalogo } = await import(pathToFileURL(join(carpeta, 'catalogo.js')));
  const materias = catalogo.materias.map(([m]) => m);
  const elegida = catalogo.materias.find(([m]) => m === materia);
  if (!elegida) throw new Error(`Di la materia, entre comillas. En ${nivel} hay: ${materias.join('; ')}`);
  if (catalogo.areas.some(a => a.id === tema)) throw new Error(`«${tema}» ya es la dirección de una materia`);

  const [desde, hasta] = CURSOS[nivel];
  const titulo = (tema[0].toUpperCase() + tema.slice(1)).replaceAll('-', ' ');
  const cursos = `${desde}: ['La idea, con palabras de todos los días.'],
    ${hasta}: ['Lo que se añade en este curso.'],
    mas${hasta}: [['Un detalle', 'Para quien quiera saber más.']]`;
  await escribe(
    ficha,
    readFileSync(join(RAIZ, 'herramientas/plantillas', `${plantilla}.js`), 'utf8')
      .replace('__TITULO__', titulo)
      .replace('__CURSO__', `${desde}.º y ${hasta}.º`)
      .replace('__CURSOS__', cursos),
  );

  /* Se escribe al final de su lista, sin tocar el resto del archivo */
  const archivo = join(carpeta, 'catalogo.js');
  const codigo = readFileSync(archivo, 'utf8');
  const donde = codigo.indexOf(`'${elegida[2].at(-1)}'`, codigo.indexOf(`'${materia}',`, codigo.indexOf('materias:')));
  const fin = codigo.indexOf(']', donde);
  await escribe(archivo, `${codigo.slice(0, fin).trimEnd().replace(/,$/, '')}, '${tema}'${codigo.slice(fin)}`);
  return ficha;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [nombre, materia, plantilla] = process.argv.slice(2);
  try {
    await crea(nombre, materia, plantilla);
    console.log(`Creado src/simuladores/${nombre}/index.js

1. Míralo con «npm run dev», en /${nombre}/
2. Cambia el contenido. La guía es CONTRIBUTING.md
3. Apúntalo en herramientas/curriculo.txt y ejecuta «npm run lista»
4. Pruébalo con «npm test»`);
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
