/* Lo que comparten los tests: cargar el código de la web y manejar un navegador sin instalar nada. */
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after } from 'node:test';
import { createServer as abreVite } from 'vite';

export const RAIZ = fileURLToPath(new URL('../', import.meta.url));
/* La web para publicar y la que se abre con doble clic */
export const DIST = join(RAIZ, 'dist');
export const DIST_LOCAL = join(RAIZ, 'dist-local');
export const NIVELES = ['primaria', 'eso', 'bachillerato'];
export const carpetas = nivel =>
  readdirSync(join(RAIZ, 'src/simuladores', nivel), { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);
export const espera = ms => new Promise(r => setTimeout(r, ms));

/* Devuelve carga('/src/…'), que importa un archivo de la web desde Node */
export async function abreFuentes() {
  const mudo = new Proxy(function () {}, {
    get: (_, k) => (k === 'currentTime' ? 0 : mudo),
    set: () => true,
    apply: () => mudo,
  });
  globalThis.AudioContext ??= class {
    constructor() {
      return mudo;
    }
  };
  const vite = await abreVite({
    root: RAIZ,
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
  });
  after(() => vite.close());
  return f => vite.ssrLoadModule(f);
}
export const fichasDe = (nivel, carga) =>
  carpetas(nivel).map(c => ({
    id: `${nivel}/${c}`,
    carga: async () => (await carga(`/src/simuladores/${nivel}/${c}/index.js`)).default,
  }));

/* Edge o Chrome, el que haya. Con la variable NAVEGADOR se elige otro. */
const SITIOS = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
/* Una página por navegador: en segundo plano, los navegadores frenan las animaciones */
export async function abreNavegador(ancho, alto) {
  const exe = process.env.NAVEGADOR ?? SITIOS.find(existsSync);
  if (!exe) throw new Error('No encuentro Edge ni Chrome. Pon su ruta en la variable NAVEGADOR.');
  const perfil = mkdtempSync(join(tmpdir(), 'simuladores-'));
  const p = spawn(
    exe,
    [
      '--headless=new',
      '--remote-debugging-port=0',
      `--user-data-dir=${perfil}`,
      '--no-first-run',
      '--mute-audio',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
      '--hide-scrollbars',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );
  const puerto = await new Promise((si, no) => {
    let t = '';
    p.stderr.on('data', d => {
      t += d;
      const m = t.match(/127\.0\.0\.1:(\d+)/);
      if (m) si(m[1]);
    });
    p.on('exit', () => no(new Error('El navegador se ha cerrado: ' + t.slice(0, 300))));
    setTimeout(() => no(new Error('El navegador no arranca')), 20000);
  });
  let hoja;
  for (let i = 0; i < 40 && !hoja; i++) {
    hoja = (await (await fetch(`http://127.0.0.1:${puerto}/json`)).json()).find(x => x.type === 'page');
    if (!hoja) await espera(100);
  }
  const ws = new WebSocket(hoja.webSocketDebuggerUrl);
  await new Promise(r => {
    ws.onopen = r;
  });
  const pend = new Map();
  let n = 0,
    errores = [];
  ws.onmessage = e => {
    const m = JSON.parse(e.data),
      q = m.params;
    if (m.id) {
      pend.get(m.id)?.(m.result ?? {});
      pend.delete(m.id);
    } else if (m.method === 'Runtime.exceptionThrown')
      errores.push(q.exceptionDetails.exception?.description?.slice(0, 400) ?? q.exceptionDetails.text);
    else if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(q.type))
      errores.push(
        q.args
          .map(a => a.value ?? a.description)
          .join(' ')
          .slice(0, 400),
      );
  };
  const cdp = (method, params = {}) =>
    new Promise((si, no) => {
      const id = ++n,
        r = setTimeout(() => no(new Error(`La página no responde (${method})`)), 20000);
      pend.set(id, v => {
        clearTimeout(r);
        si(v);
      });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const js = async expression => {
    const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result?.value;
  };
  await cdp('Runtime.enable');
  await cdp('Page.enable');
  await cdp('Emulation.setDeviceMetricsOverride', {
    width: ancho,
    height: alto,
    deviceScaleFactor: 1,
    mobile: ancho < 500,
  });
  return {
    cdp,
    js,
    /** Abre una dirección y espera a que termine de cargar. */
    async ve(url) {
      await js('window.anterior = true');
      await cdp('Page.navigate', { url });
      for (let i = 0; i < 400; i++) {
        /* Mientras cambia de página no se puede preguntar nada */
        if (await js(`!window.anterior && document.readyState === 'complete'`).catch(() => false)) return;
        await espera(25);
      }
      throw new Error(`No carga ${url}`);
    },
    errores: () => {
      const e = [...new Set(errores)];
      errores = [];
      return e;
    },
    async cierra() {
      cdp('Browser.close').catch(() => {});
      await Promise.race([new Promise(r => p.once('exit', r)), espera(3000)]);
      ws.close();
      try {
        rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
      } catch {
        /* lo borra el sistema */
      }
    },
  };
}

const TIPOS = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
};
/** Sirve una carpeta por http, dentro de `base`, como lo haría cualquier alojamiento. */
export async function sirve(carpeta, base = '') {
  const servidor = createServer(async (pide, responde) => {
    const { pathname } = new URL(pide.url, 'http://local');
    const archivo = join(carpeta, pathname.slice(base.length), pathname.endsWith('/') ? 'index.html' : '');
    try {
      if (!pathname.startsWith(`${base}/`)) throw new Error('Fuera de la web');
      const contenido = await readFile(archivo);
      responde.writeHead(200, { 'Content-Type': TIPOS[extname(archivo)] ?? 'application/octet-stream' }).end(contenido);
    } catch {
      responde.writeHead(404, { 'Content-Type': TIPOS['.html'] }).end(await readFile(join(carpeta, '404.html')));
    }
  });
  await new Promise(r => servidor.listen(0, '127.0.0.1', r));
  return {
    url: `http://127.0.0.1:${servidor.address().port}${base}`,
    cierra: () => {
      servidor.closeAllConnections();
      return new Promise(r => servidor.close(r));
    },
  };
}
