/* Título, curso y texto de todos los simuladores, sin cargar los simuladores.
   La web los importa de `virtual:fichas`: así las portadas, los buscadores y las rutas conocen los 348,
   pero cada uno solo se descarga cuando se abre. Se leen del código de cada index.js, sin ejecutarlo. */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseAst } from 'vite';

const NIVELES = ['primaria', 'eso', 'bachillerato'];
const DATOS = ['titulo', 'curso', 'texto'];

function leeFicha(archivo) {
  const { body } = parseAst(readFileSync(archivo, 'utf8'));
  const ficha = body.find(n => n.type === 'ExportDefaultDeclaration')?.declaration;
  const datos = {};
  for (const dato of DATOS) {
    const valor = ficha?.properties?.find(p => p.key?.name === dato)?.value;
    if (typeof valor?.value !== 'string')
      throw new Error(`${archivo}: «${dato}» tiene que ser un texto entre comillas, sin variables`);
    datos[dato] = valor.value;
  }
  return datos;
}

/** { 'eso/hooke': { titulo, curso, texto }, … } */
export function leeFichas(raiz) {
  const fichas = {};
  for (const nivel of NIVELES)
    for (const tema of readdirSync(join(raiz, 'src/simuladores', nivel))) {
      const archivo = join(raiz, 'src/simuladores', nivel, tema, 'index.js');
      if (existsSync(archivo)) fichas[`${nivel}/${tema}`] = leeFicha(archivo);
    }
  return fichas;
}

/** Complemento de Vite que ofrece las fichas como módulo. */
export function moduloDeFichas() {
  const NOMBRE = 'virtual:fichas';
  const INTERNO = `\0${NOMBRE}`;
  let raiz;
  return {
    name: 'fichas',
    configResolved(config) {
      raiz = config.root;
    },
    resolveId: id => (id === NOMBRE ? INTERNO : null),
    load: id => (id === INTERNO ? `export default ${JSON.stringify(leeFichas(raiz))}` : null),
    /* Mientras se trabaja, se rehace al crear, cambiar o borrar un simulador */
    configureServer(servidor) {
      servidor.watcher.on('all', (_, archivo) => {
        if (!/simuladores[\\/]\w+[\\/][^\\/]+[\\/]index\.js$/.test(archivo)) return;
        const modulo = servidor.moduleGraph.getModuleById(INTERNO);
        if (!modulo) return;
        servidor.moduleGraph.invalidateModule(modulo);
        servidor.ws.send({ type: 'full-reload' });
      });
    },
  };
}
