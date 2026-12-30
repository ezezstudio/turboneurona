/* Complemento de Vite: al compilar, escribe un archivo HTML para cada página de la web.
   Así cada una tiene su dirección, se puede guardar en favoritos y los buscadores leen su título, su descripción
   y su texto sin ejecutar nada. Al abrirla, Vue sustituye ese texto por la página de verdad. */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';
import { moduloDeFichas } from './fichas.mjs';

const escapa = t =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const raizDe = sitio => sitio.url.replace(/\/$/, '');
const parrafo = t => `<p>${escapa(t)}</p>`;
const lista = elementos => `<ul>${elementos.map(e => `<li>${e}</li>`).join('')}</ul>`;

/* Carga el código de la web desde Node. Los simuladores solo usan el navegador al dibujar. */
export async function leeWeb(raiz) {
  const vite = await createServer({
    root: raiz,
    configFile: false,
    plugins: [vue(), moduloDeFichas()],
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
  });
  const carga = archivo => vite.ssrLoadModule(archivo);
  const web = {
    sitio: (await carga('/sitio.config.js')).default,
    ...(await carga('/src/paginas.js')),
    ...(await carga('/src/simuladores/niveles.js')),
    ...(await carga('/src/simuladores/catalogo.js')),
    AYUDA: (await carga('/src/ayuda/index.js')).AYUDA,
    TEXTOS: {
      colaborar: (await carga('/src/textos/colaborar.js')).COLABORAR,
      privacidad: (await carga('/src/textos/privacidad.js')).PRIVACIDAD,
    },
    misiones: {},
    cursos: {},
  };
  for (const { id } of web.SIMULADORES) {
    const { cursos, lab, taller } = await web.cargaSimulador(id);
    web.cursos[id] = cursos;
    if (lab) web.misiones[id] = lab.misiones.map(m => m[0]);
    else if (taller) web.misiones[id] = taller.retos.map(r => r.mision[0]);
    else web.misiones[id] = (await carga(`/src/simuladores/${id}/misiones.js`)).MISIONES.map(m => m.texto);
  }
  await vite.close();
  return web;
}

/* El texto de cada tipo de página. `enlace(ruta, texto)` escribe un enlace relativo a la página en la que está. */
function textoDe(pagina, web, enlace) {
  const { NIVELES, CATALOGO, AYUDA, misiones, direccion, nivelDe } = web;
  const enlaces = simuladores =>
    lista(simuladores.map(s => `${enlace(direccion(s.id), s.titulo)}: ${escapa(s.texto)}`));

  if (pagina.tipo === 'inicio')
    return NIVELES.map(
      n =>
        `<h2>${enlace(direccion(n.id), n.nombre)}</h2>${parrafo(`${n.edad}. ${n.texto}`)}${lista(CATALOGO[n.id].areas.map(a => enlace(direccion(n.id, a.id), a.nombre)))}`,
    ).join('');

  if (pagina.tipo === 'nivel' || pagina.tipo === 'materia')
    return CATALOGO[pagina.nivel].materias
      .filter(m => !pagina.materia || m.areas.includes(pagina.materia))
      .map(m => `<h2>${escapa(m.nombre)}</h2>${enlaces(m.simuladores)}`)
      .join('');

  const conTitulo = ([titulo, ...textos]) => `<h2>${escapa(titulo)}</h2>${textos.map(parrafo).join('')}`;
  if (pagina.tipo === 'ayuda') {
    const { entrada, pasos, apartados } = AYUDA[pagina.nivel];
    return parrafo(entrada) + [...pasos, ...apartados].map(conTitulo).join('');
  }
  const deLectura = web.TEXTOS[pagina.tipo];
  if (deLectura) return parrafo(deLectura.entrada) + deLectura.apartados.map(conTitulo).join('');

  if (pagina.tipo === 'simulador') {
    const { ficha, materia } = pagina;
    const porCurso = web.cursos[ficha.id];
    const cursos = nivelDe(pagina.nivel).cursos.filter(c => porCurso[c]);
    const explicaciones = cursos.map(c => {
      const detalles = (porCurso[`mas${c}`] ?? []).map(([titulo, t]) => `<h3>${escapa(titulo)}</h3>${parrafo(t)}`);
      return `<h2>Explicación de ${c}.º</h2>${porCurso[c].map(parrafo).join('')}${detalles.join('')}`;
    });
    const parecidos = CATALOGO[pagina.nivel].materias
      .find(m => m.simuladores.some(s => s.id === ficha.id))
      .simuladores.filter(s => s.id !== ficha.id);
    return (
      parrafo(ficha.texto) +
      parrafo(`${materia.nombre}. ${ficha.curso} de ${nivelDe(pagina.nivel).nombre}.`) +
      explicaciones.join('') +
      `<h2>Misiones</h2>${lista(misiones[ficha.id].map(escapa))}` +
      `<h2>Más actividades</h2>${enlaces(parecidos)}`
    );
  }
  throw new Error(`No sé qué texto lleva una página de tipo ${pagina.tipo}`);
}

/* Datos para los buscadores, con el vocabulario de schema.org */
function datosDe(pagina, { sitio, nivelDe, canonicaDe, PAGINAS }) {
  const url = canonicaDe(pagina) ?? undefined;
  const comun = {
    '@context': 'https://schema.org',
    name: pagina.nombre,
    description: pagina.descripcion,
    inLanguage: 'es',
    url,
  };
  if (pagina.tipo !== 'simulador')
    return [
      {
        ...comun,
        '@type':
          pagina.tipo === 'inicio'
            ? 'WebSite'
            : ['nivel', 'materia'].includes(pagina.tipo)
              ? 'CollectionPage'
              : 'WebPage',
      },
    ];
  const nivel = nivelDe(pagina.nivel).nombre;
  const recurso = {
    ...comun,
    '@type': 'LearningResource',
    learningResourceType: pagina.ficha.simulador ? 'Simulador interactivo' : 'Actividad interactiva',
    educationalLevel: `${pagina.ficha.curso} de ${nivel}`,
    about: pagina.materia.nombre,
    isAccessibleForFree: true,
    author: { '@type': 'Organization', name: sitio.autor },
  };
  if (!url) return [recurso];
  const camino = [
    PAGINAS[0],
    PAGINAS.find(p => p.tipo === 'nivel' && p.nivel === pagina.nivel),
    PAGINAS.find(p => p.tipo === 'materia' && p.nivel === pagina.nivel && p.materia === pagina.materia.id),
    pagina,
  ];
  const migas = camino.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nombre, item: canonicaDe(p) }));
  return [recurso, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: migas }];
}

function escribeHtml(plantilla, pagina, web, precarga) {
  const { sitio } = web;
  const subir = '../'.repeat(pagina.ruta.split('/').filter(Boolean).length) || './';
  const enlace = (ruta, texto) => `<a href="${subir}${ruta.slice(1)}">${escapa(texto)}</a>`;
  const titulo = escapa(web.tituloDe(pagina));
  const descripcion = escapa(pagina.descripcion);
  const canonica = web.canonicaDe(pagina);
  const cabecera = [
    `<title>${titulo}</title>`,
    `<meta name="description" content="${descripcion}">`,
    canonica && `<link rel="canonical" href="${canonica}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="es_ES">`,
    `<meta property="og:site_name" content="${escapa(sitio.nombre)}">`,
    `<meta property="og:title" content="${titulo}">`,
    `<meta property="og:description" content="${descripcion}">`,
    canonica && `<meta property="og:url" content="${canonica}">`,
    canonica && `<meta property="og:image" content="${raizDe(sitio)}/compartir.png">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    ...precarga.map(archivo => `<link rel="modulepreload" href="./${archivo}">`),
    ...datosDe(pagina, web).map(
      d => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`,
    ),
  ];
  const nivel = pagina.nivel && web.nivelDe(pagina.nivel);
  const camino = [enlace('/', sitio.nombre), nivel && enlace(web.direccion(nivel.id), nivel.nombre)];
  const cuerpo = `<div class="previa"><nav>${camino.filter(Boolean).join(' › ')}</nav><main><h1>${escapa(pagina.tipo === 'simulador' ? pagina.nombre : pagina.titulo)}</h1>${textoDe(pagina, web, enlace)}</main></div>`;
  const estilo = Object.entries(web.estiloDe(pagina)).map(([k, v]) => ` data-${k}="${v}"`);
  return plantilla
    .replace('<html lang="es"', t => t + estilo.join(''))
    .replace(/<title>[^]*?<meta\s+name="description"[^>]*>/, () => cabecera.filter(Boolean).join('\n'))
    .replace(/(src|href)="\.\//g, `$1="${subir}`)
    .replace('<div id="app"></div>', () => `<div id="app">${cuerpo}</div>`);
}

/** Todos los archivos que se añaden a la web compilada: { ruta: contenido }. */
export function archivosDe(plantilla, web, precargaDe = () => []) {
  const { PAGINAS, sitio, canonicaDe } = web;
  const archivos = {};
  for (const pagina of PAGINAS)
    archivos[`${pagina.ruta.slice(1)}index.html`] = escribeHtml(plantilla, pagina, web, precargaDe(pagina));

  /* Lo que se ve en una dirección que no existe. No se sabe a qué profundidad saldrá: necesita rutas completas */
  const carpeta = sitio.url ? new URL(`${raizDe(sitio)}/`).pathname : '/';
  archivos['404.html'] = plantilla
    .replace(/(src|href)="\.\//g, `$1="${carpeta}`)
    .replace('</title>', '</title>\n<meta name="robots" content="noindex">');

  const robots = ['User-agent: *', 'Allow: /'];
  if (sitio.url) {
    const direcciones = PAGINAS.map(p => `  <url><loc>${canonicaDe(p)}</loc></url>`);
    archivos['sitemap.xml'] = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...direcciones,
      '</urlset>\n',
    ].join('\n');
    robots.push('', `Sitemap: ${raizDe(sitio)}/sitemap.xml`);
  }
  archivos['robots.txt'] = `${robots.join('\n')}\n`;
  return archivos;
}

/* Qué archivos de código necesita cada simulador, para pedirlos a la vez y no uno detrás de otro */
function precargas(trozos, raiz) {
  const deModulo = new Map();
  for (const t of trozos) if (t.facadeModuleId) deModulo.set(relative(raiz, t.facadeModuleId).replaceAll('\\', '/'), t);
  const porNombre = new Map(trozos.map(t => [t.fileName, t]));
  const principal = trozos.find(t => t.isEntry).fileName;

  return ({ ficha }) => {
    if (!ficha) return [];
    const carpeta = `src/simuladores/${ficha.id}`;
    const indice = deModulo.get(`${carpeta}/index.js`);
    const paginas = indice?.dynamicImports.map(f => porNombre.get(f)) ?? [];
    const pendientes = [indice, deModulo.get(`${carpeta}/cursos.js`), ...paginas].filter(Boolean);
    const archivos = new Set();
    for (const t of pendientes) {
      if (t.fileName === principal || archivos.has(t.fileName)) continue;
      archivos.add(t.fileName);
      pendientes.push(...t.imports.map(f => porNombre.get(f)).filter(Boolean));
    }
    return [...archivos];
  };
}

export function paginasEstaticas() {
  let raiz, salida, precargaDe;
  return {
    name: 'paginas-estaticas',
    apply: 'build',
    configResolved(config) {
      raiz = config.root;
      salida = resolve(config.root, config.build.outDir);
    },
    generateBundle(_, archivos) {
      precargaDe = precargas(
        Object.values(archivos).filter(a => a.type === 'chunk'),
        raiz,
      );
    },
    async closeBundle() {
      const portada = join(salida, 'index.html');
      if (!existsSync(portada)) return;
      const web = await leeWeb(raiz);
      for (const [ruta, contenido] of Object.entries(archivosDe(readFileSync(portada, 'utf8'), web, precargaDe))) {
        mkdirSync(dirname(join(salida, ruta)), { recursive: true });
        writeFileSync(join(salida, ruta), contenido);
      }
      if (!web.sitio.url) this.warn('Falta la dirección de la web en sitio.config.js: se compila sin mapa del sitio.');
    },
  };
}

/** Complemento de Vite: junta en licencias.txt las de lo que va dentro de la web, que piden que se incluya su texto. */
export function licencias() {
  let raiz;
  const lee = (...ruta) => readFileSync(join(raiz, ...ruta), 'utf8');
  return {
    name: 'licencias',
    apply: 'build',
    configResolved(config) {
      raiz = config.root;
    },
    generateBundle() {
      const textos = Object.keys(JSON.parse(lee('package.json')).dependencies).map(nombre => {
        const archivo = readdirSync(join(raiz, 'node_modules', nombre)).find(f => /^licen[cs]e/i.test(f));
        const texto = archivo
          ? lee('node_modules', nombre, archivo).trim()
          : JSON.parse(lee('node_modules', nombre, 'package.json')).license;
        return `${nombre}\n${'='.repeat(nombre.length)}\n\n${texto}\n`;
      });
      this.emitFile({ type: 'asset', fileName: 'licencias.txt', source: textos.join('\n\n') });
    },
  };
}
