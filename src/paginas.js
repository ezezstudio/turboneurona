/* Todas las páginas de la web, con su dirección y lo que se cuenta de ellas a los buscadores.
   De aquí salen las rutas (rutas.js), los archivos HTML (herramientas/estaticas.mjs) y el mapa del sitio.
   Todas las direcciones empiezan y acaban en /. */
import sitio from '../sitio.config.js';
import { NIVELES, nivelDe } from './simuladores/niveles.js';
import { CATALOGO, SIMULADORES } from './simuladores/catalogo.js';

export const direccion = (...partes) => `/${partes.filter(Boolean).join('/')}/`.replace('//', '/');

/* El área que da nombre a una página: la primera de las suyas */
const materiaDe = ficha => {
  const { areas, materias } = CATALOGO[ficha.nivel];
  const [primera] = materias.find(m => m.simuladores.some(s => s.id === ficha.id)).areas;
  return areas.find(a => a.id === primera);
};

const inicio = {
  tipo: 'inicio',
  ruta: '/',
  nombre: sitio.nombre,
  titulo: `${sitio.nombre}: actividades interactivas de Primaria, ESO y Bachillerato`,
  descripcion: `${SIMULADORES.length} actividades interactivas y gratuitas de todas las asignaturas para aprender moviendo las cosas y viendo qué pasa. Con explicaciones por curso y misiones.`,
};

const portadas = NIVELES.flatMap(({ id: nivel, nombre, edad }) => {
  const { areas, materias } = CATALOGO[nivel];
  const temas = area => materias.filter(m => !area || m.areas.includes(area)).flatMap(m => m.simuladores);
  const ejemplos = lista =>
    lista
      .slice(0, 3)
      .map(s => s.titulo)
      .join(', ');
  const todas = {
    tipo: 'nivel',
    ruta: direccion(nivel),
    nivel,
    nombre,
    titulo: `Actividades interactivas de ${nombre}`,
    descripcion: `Actividades interactivas y gratuitas de ${nombre} (${edad.toLowerCase()}): ${areas.map(a => a.nombre).join(', ')}. Con explicaciones por curso y misiones.`,
  };
  const porMateria = areas.map(area => ({
    tipo: 'materia',
    ruta: direccion(nivel, area.id),
    nivel,
    materia: area.id,
    nombre: area.nombre,
    titulo: `Actividades de ${area.nombre} de ${nombre}`,
    descripcion: `${new Set(temas(area.id)).size} actividades interactivas y gratuitas de ${area.nombre} para ${nombre}: ${ejemplos(temas(area.id))} y más.`,
  }));
  return [todas, ...porMateria];
});

const ayudas = NIVELES.map(({ id: nivel, nombre }) => ({
  tipo: 'ayuda',
  ruta: direccion(nivel, 'como-se-usa'),
  nivel,
  nombre: 'Cómo se usa',
  titulo: `Cómo se usan las actividades de ${nombre}`,
  descripcion: `Guía corta para sacar partido a las actividades de ${nombre}, en casa y en clase.`,
}));

const simuladores = SIMULADORES.map(ficha => {
  const nivel = nivelDe(ficha.nivel).nombre;
  const materia = materiaDe(ficha);
  return {
    tipo: 'simulador',
    ruta: direccion(ficha.id),
    nivel: ficha.nivel,
    materia,
    ficha,
    nombre: ficha.titulo,
    titulo: `${ficha.titulo}: ${ficha.simulador ? 'simulador' : 'actividad'} de ${ficha.curso} de ${nivel}`,
    descripcion: `${ficha.texto} ${ficha.simulador ? 'Simulador interactivo y gratuito' : 'Actividad interactiva y gratuita'} de ${materia.nombre} para ${ficha.curso} de ${nivel}.`,
  };
});

const colaborar = {
  tipo: 'colaborar',
  ruta: direccion('colaborar'),
  nombre: 'Colaborar',
  titulo: 'Colabora con el proyecto',
  descripcion:
    'Las contribuciones de desarrolladores son bienvenidas: cómo ayudar con las actividades, qué se busca y dónde está el código.',
};

const privacidad = {
  tipo: 'privacidad',
  ruta: direccion('privacidad'),
  nombre: 'Privacidad y seguridad',
  titulo: 'Privacidad y seguridad',
  descripcion:
    'Sin cookies, sin anuncios, sin registro y sin rastreo: una web gratuita, limpia y segura para estudiantes.',
};

export const PAGINAS = [inicio, ...portadas, ...ayudas, ...simuladores, colaborar, privacidad];

/* Título de la pestaña del navegador */
export const tituloDe = pagina => (pagina.tipo === 'inicio' ? pagina.titulo : `${pagina.titulo} | ${sitio.nombre}`);
/* Dirección completa, si ya se sabe dónde se publica */
export const canonicaDe = pagina => (sitio.url ? sitio.url.replace(/\/$/, '') + pagina.ruta : null);
/* Dirección de un archivo del repositorio, en su rama principal */
export const enRepositorio = archivo => `${sitio.repositorio.replace(/\/$/, '')}/blob/HEAD/${archivo}`;
/* Dirección para abrir un bug en GitHub sobre una página, si ya hay repositorio */
export const nuevoBug = ruta =>
  sitio.repositorio
    ? `${sitio.repositorio.replace(/\/$/, '')}/issues/new?${new URLSearchParams({ template: 'error.md', title: `Fallo en ${ruta}` })}`
    : null;

/** Los atributos data- de <html> que ponen el estilo de su nivel a una página (src/niveles.css). */
export const estiloDe = ({ nivel, tipo }) => ({
  ...(nivel && { nivel }),
  ...(['nivel', 'materia'].includes(tipo) && { elige: '' }),
});
