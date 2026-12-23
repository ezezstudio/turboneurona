<script setup>
import { computed, reactive, ref, watch } from 'vue';
import InputText from 'primevue/inputtext';
import Message from 'primevue/message';
import Textarea from 'primevue/textarea';
import { coloca, CUENTO, nuevo } from './modelo.js';
import { MISIONES } from './misiones.js';

const CLAVE = 'turboneurona:historia',
  copia = o => JSON.parse(JSON.stringify(o));
function recupera() {
  try {
    const h = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(h) && h.length ? h : null;
  } catch {
    return null;
  }
}
const guardado = ref(recupera());
const E = reactive({
  modo: 'leer',
  pags: copia(CUENTO),
  id: 1,
  propio: false,
  pasos: 1,
  finales: [],
  opcion: '',
  destino: 'nueva',
});
const pag = computed(() => E.pags.find(p => p.id === E.id)),
  sitio = computed(() => coloca(E.pags));
const flechas = computed(() =>
  E.pags.flatMap(p =>
    p.opciones
      .map((o, i) => {
        const a = sitio.value[p.id],
          b = sitio.value[o.a];
        return (
          b && {
            k: `${p.id}-${i}`,
            d:
              b.x > a.x
                ? `M${a.x + 32} ${a.y}L${b.x - 40} ${b.y}`
                : `M${a.x} ${a.y - 24}C${a.x} ${a.y - 90} ${b.x} ${b.y - 90} ${b.x} ${b.y - 30}`,
          }
        );
      })
      .filter(Boolean),
  ),
);
watch(
  () => E.pags,
  p => {
    if (!E.propio) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(p));
    } catch {
      /* sin almacenamiento, el cuento dura lo que la página */
    }
  },
  { deep: true },
);
function va(id) {
  E.id = id;
  E.pasos++;
}
watch(pag, p => {
  if (E.modo === 'leer' && p && !p.opciones.length && p.texto && !E.finales.includes(p.id)) E.finales.push(p.id);
});
function abre(pags, propio) {
  Object.assign(E, { pags: copia(pags), id: 1, propio, pasos: 1, finales: [], opcion: '', destino: 'nueva' });
  if (propio) {
    E.modo = pags.length > 1 ? 'leer' : 'escribir';
  }
}
function anade() {
  let a = E.destino;
  if (a === 'nueva') {
    a = Math.max(...E.pags.map(p => p.id)) + 1;
    E.pags.push({ id: a, texto: '', opciones: [] });
  }
  pag.value.opciones.push({ texto: E.opcion.trim(), a });
  E.opcion = '';
  E.destino = 'nueva';
}
function borra() {
  const id = E.id;
  E.pags = E.pags.filter(p => p.id !== id).map(p => ({ ...p, opciones: p.opciones.filter(o => o.a !== id) }));
  E.id = 1;
}
const destinos = computed(() => [
  { id: 'nueva', nombre: 'Página nueva' },
  ...E.pags.filter(p => p.id !== E.id).map(p => ({ id: p.id, nombre: `Página ${p.id}` })),
]);
const sueltas = computed(() => Object.values(sitio.value).filter(s => s.suelta).length),
  acaban = computed(() => E.pags.filter(p => !p.opciones.length).length);
</script>

<template>
  <Simulador
    titulo="Historias con caminos"
    pestana="El cuento"
    :misiones="MISIONES"
    :estado="
      () => ({
        finales: E.propio ? 0 : E.finales.length,
        escribe: E.modo === 'escribir',
        opciones: E.pags.reduce((a, p) => a + p.opciones.length, 0),
        propio: E.propio,
        escritas: E.pags.filter(p => p.texto.trim().length > 3).length,
        acaban,
        sueltas,
      })
    "
  >
    <template #titular
      ><Opciones
        v-model="E.modo"
        :opciones="[
          { id: 'leer', nombre: 'Leer' },
          { id: 'escribir', nombre: 'Escribir' },
        ]"
        etiqueta="Leer o escribir"
    /></template>
    <Tablero recorta :ancho="960" :alto="300" etiqueta="Mapa del cuento">
      <defs
        ><marker
          id="punta-historia"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
          ><path d="M0 0L10 5L0 10z" fill="#64748b" /></marker
      ></defs>
      <rect width="960" height="300" fill="#f1f5f9" /><path
        v-for="f in flechas"
        :key="f.k"
        :d="f.d"
        fill="none"
        stroke="#64748b"
        stroke-width="3"
        marker-end="url(#punta-historia)"
      />
      <g
        v-for="p in E.pags"
        :key="p.id"
        :transform="`translate(${sitio[p.id].x} ${sitio[p.id].y})`"
        :role="E.modo === 'escribir' ? 'button' : undefined"
        :tabindex="E.modo === 'escribir' ? 0 : undefined"
        :aria-label="`Página ${p.id}`"
        @click="E.modo === 'escribir' && (E.id = p.id)"
        @keydown.enter="E.modo === 'escribir' && (E.id = p.id)"
        ><rect
          x="-32"
          y="-24"
          width="64"
          height="48"
          rx="6"
          :fill="p.id === E.id ? '#0369a1' : p.opciones.length ? '#fff' : '#bbf7d0'"
          stroke="#334155"
          stroke-width="3"
          :stroke-dasharray="sitio[p.id].suelta ? '7 6' : undefined"
        /><text
          y="9"
          text-anchor="middle"
          font-size="24"
          font-weight="700"
          :fill="p.id === E.id ? '#fff' : '#1e293b'"
          >{{ p.id }}</text
        ></g
      >
    </Tablero>
    <div v-if="E.modo === 'leer'" class="hoja">
      <p class="texto">{{ pag.texto || 'Esta página está en blanco. Pasa a «Escribir» para llenarla.' }}</p>
      <div v-if="pag.opciones.length" class="opc">
        <Button v-for="(o, i) in pag.opciones" :key="i" :label="o.texto || `Ir a la página ${o.a}`" @click="va(o.a)" />
      </div>
      <div v-else class="opc">
        <strong>Fin</strong
        ><Button
          label="Volver al principio"
          icon="pi pi-undo"
          severity="secondary"
          @click="
            E.id = 1;
            E.pasos = 1;
          "
        />
      </div>
    </div>
    <div v-else class="hoja edita">
      <label for="texto-historia">Página {{ E.id }}</label
      ><Textarea id="texto-historia" v-model="pag.texto" rows="4" maxlength="600" placeholder="¿Qué pasa aquí?" />
      <ul v-if="pag.opciones.length">
        <li v-for="(o, i) in pag.opciones" :key="i">
          <span
            ><strong>{{ o.texto }}</strong> → página {{ o.a }}</span
          ><Button
            icon="pi pi-trash"
            text
            severity="secondary"
            :aria-label="`Quitar la opción ${o.texto}`"
            @click="pag.opciones.splice(i, 1)"
          />
        </li>
      </ul>
      <p v-else class="nota">Sin opciones, esta página es un final.</p>
      <div v-if="pag.opciones.length < 3" class="nueva">
        <label for="opcion-historia">Otra opción</label
        ><InputText
          id="opcion-historia"
          v-model="E.opcion"
          maxlength="60"
          placeholder="Abrir la puerta"
          @keydown.enter="E.opcion.trim() && anade()"
        /><span>lleva a</span><Opciones v-model="E.destino" :opciones="destinos" etiqueta="A qué página lleva" /><Button
          label="Añadir opción"
          icon="pi pi-plus"
          :disabled="!E.opcion.trim()"
          @click="anade"
        />
      </div>
      <Button
        v-if="E.id !== 1"
        class="borra"
        label="Borrar esta página"
        icon="pi pi-trash"
        text
        severity="secondary"
        @click="borra"
      />
    </div>
    <template #principal>
      <h2 class="lema">{{ E.propio ? 'Tu cuento' : 'La llave dorada' }}</h2>
      <Message v-if="sueltas && E.modo === 'escribir'" severity="warn"
        >Hay páginas a las que no se llega: las del borde a rayas.</Message
      >
      <Datos
        :filas="[
          ['Páginas', E.pags.length],
          ['Finales', acaban],
          ['Finales leídos', E.finales.length],
        ]"
      />
      <div class="pila">
        <Button label="Cuento nuevo" icon="pi pi-plus" severity="secondary" @click="abre(nuevo(), true)" /><Button
          v-if="!E.propio && guardado"
          label="Abrir mi cuento guardado"
          icon="pi pi-folder-open"
          severity="secondary"
          @click="abre(recupera() ?? guardado, true)"
        /><Button
          v-if="E.propio"
          label="Volver a «La llave dorada»"
          icon="pi pi-book"
          severity="secondary"
          @click="
            guardado = recupera();
            abre(CUENTO, false);
          "
        />
      </div>
      <p class="nota guarda">
        Tu cuento se guarda solo en este navegador. Si empiezas otro, se borra el anterior al escribir.
      </p>
    </template>
    <template #mas
      ><h2>Consejos para escribir</h2>
      <p>
        Escribe en segunda persona: «Abres la puerta». Acaba cada página justo cuando haya que decidir algo. Y no hagas
        que una opción sea claramente la buena.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.hoja {
  margin-top: 16px;
  min-height: 230px;
}
.texto {
  font-size: 1.5rem;
  line-height: 1.5;
  max-width: 34em;
  min-height: 6em;
}
.opc {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}
.edita {
  display: grid;
  gap: 12px;
}
.edita label {
  font-weight: 700;
}
.edita ul {
  list-style: none;
  padding: 0;
}
.edita li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--p-surface-200);
}
.nueva {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.nueva :deep(input) {
  flex: 1 1 220px;
}
.borra {
  justify-self: start;
}
.guarda {
  margin-top: 14px;
}
</style>
