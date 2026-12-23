<script setup>
import { computed, reactive, watch } from 'vue';
import Message from 'primevue/message';
import Textarea from 'primevue/textarea';
import { ABC, cesar, frecuentes, INTERCEPTADOS, limpia } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'cifrar', nombre: 'Cifrar' },
  { id: 'descifrar', nombre: 'Descifrar' },
  { id: 'espia', nombre: 'Interceptar' },
];
const E = reactive({
  modo: 'cifrar',
  texto: 'HOLA',
  recibido: '',
  clave: 1,
  cual: 1,
  leidos: [],
  intentos: { 1: 0, 2: 0, 3: 0 },
  original: '',
  vuelta: false,
});
const m = computed(() => INTERCEPTADOS.find(x => x.id === E.cual)),
  entrada = computed(() => (E.modo === 'cifrar' ? E.texto : E.modo === 'descifrar' ? E.recibido : m.value.cifrado)),
  signo = computed(() => (E.modo === 'cifrar' ? 1 : -1)),
  salida = computed(() => cesar(entrada.value, signo.value * E.clave)),
  leido = computed(() => E.modo === 'espia' && salida.value === m.value.claro);
/* Arrastrar por encima de una clave no cuenta como intento: se espera a que se quede quieta */
let hora;
watch(
  () => [E.clave, E.cual, E.modo],
  () => {
    clearTimeout(hora);
    if (E.modo !== 'espia') return;
    hora = setTimeout(() => {
      if (E.leidos.includes(E.cual)) return;
      if (E.clave) E.intentos[E.cual]++;
      if (leido.value) E.leidos.push(E.cual);
    }, 700);
  },
);
watch(salida, s => {
  if (E.modo === 'descifrar' && E.original && s === limpia(E.original) && E.clave) E.vuelta = true;
});
function espia(id) {
  E.clave = 0;
  E.cual = id;
}
function modo(id) {
  E.modo = id;
  if (id === 'espia') E.clave = 0;
}
function manda() {
  if ([...limpia(E.texto)].filter(c => ABC.includes(c)).length >= 15 && E.clave) E.original = E.texto;
  else E.original = '';
  E.recibido = salida.value;
  E.modo = 'descifrar';
  E.clave = 0;
}
const letra = (i, r, giro = 0) => {
  const a = ((i + giro) * 2 * Math.PI) / 27 - Math.PI / 2;
  return { x: 250 + r * Math.cos(a), y: 250 + r * Math.sin(a) + 8 };
};
const frec = computed(() => frecuentes(entrada.value)),
  ej = computed(() => [...limpia(entrada.value)].find(c => ABC.includes(c)) ?? 'A');
</script>

<template>
  <Simulador
    titulo="Mensajes secretos"
    pestana="La clave"
    :misiones="MISIONES"
    :estado="() => ({ modo: E.modo, salida, leidos: [...E.leidos], intentos3: E.intentos[3], vuelta: E.vuelta })"
  >
    <template #titular
      ><Opciones :model-value="E.modo" :opciones="MODOS" etiqueta="Qué quieres hacer" @update:model-value="modo"
    /></template>
    <div class="dos">
      <Tablero :ancho="500" :alto="500" :etiqueta="`Rueda con clave ${E.clave}`"
        ><circle cx="250" cy="250" r="245" fill="#e2e8f0" /><circle cx="250" cy="250" r="190" fill="#fbbf24" /><circle
          cx="250"
          cy="250"
          r="132"
          fill="#fff"
        />
        <text
          v-for="(c, i) in ABC"
          :key="c"
          v-bind="letra(i, 217)"
          text-anchor="middle"
          font-size="24"
          font-weight="700"
          :fill="c === ej ? '#b91c1c' : '#1e293b'"
          >{{ c }}</text><text
          v-for="(c, i) in ABC"
          :key="`d${c}`"
          v-bind="letra(i, 161, -signo * E.clave)"
          text-anchor="middle"
          font-size="22"
          :font-weight="c === cesar(ej, signo * E.clave) ? 700 : 400"
          :fill="c === cesar(ej, signo * E.clave) ? '#b91c1c' : '#451a03'"
          >{{ c }}</text
        >
        <text x="250" y="238" text-anchor="middle" font-size="24" fill="#475569">Clave</text
        ><text x="250" y="292" text-anchor="middle" font-size="56" font-weight="700" fill="#1e293b">{{
          E.clave
        }}</text></Tablero
      >
      <div>
        <Opciones
          v-if="E.modo === 'espia'"
          :model-value="E.cual"
          :opciones="INTERCEPTADOS"
          etiqueta="Mensaje interceptado"
          class="sep"
          @update:model-value="espia"
        />
        <label for="secreto"
          ><strong>{{ E.modo === 'cifrar' ? 'Tu mensaje' : 'Mensaje cifrado' }}</strong></label
        >
        <Textarea v-if="E.modo === 'cifrar'" id="secreto" v-model="E.texto" rows="3" maxlength="140" /><Textarea
          v-else-if="E.modo === 'descifrar'"
          id="secreto"
          v-model="E.recibido"
          rows="3"
          maxlength="140"
          placeholder="Pega o escribe aquí el mensaje cifrado"
        />
        <p v-else id="secreto" class="caja">{{ m.cifrado }}</p>
        <Deslizador v-model="E.clave" nombre="Clave" :valor="E.clave" :min="0" :max="26" :step="1" />
        <p class="tit">
          <strong>{{ E.modo === 'cifrar' ? 'Mensaje cifrado' : 'Con esa clave dice' }}</strong>
        </p>
        <p class="caja sale" aria-live="polite">{{ salida || '…' }}</p>
        <Button v-if="E.modo === 'cifrar'" label="Descifrar este mensaje" severity="secondary" @click="manda" />
      </div>
    </div>
    <Message v-if="E.modo === 'espia'" :severity="E.leidos.includes(E.cual) ? 'success' : 'info'" class="sep">{{
      E.leidos.includes(E.cual)
        ? `¡Mensaje leído! La clave era ${m.clave}. Intentos: ${E.intentos[E.cual]}.`
        : `${m.nota} Intentos: ${E.intentos[E.cual]}.`
    }}</Message>
    <Button
      v-if="E.modo === 'espia' && E.intentos[E.cual]"
      label="Volver a intentarlo"
      icon="pi pi-undo"
      severity="secondary"
      class="sep"
      @click="
        E.leidos = E.leidos.filter(i => i !== E.cual);
        E.intentos[E.cual] = 0;
        E.clave = 0;
      "
    />
    <template #principal>
      <h2 class="lema">{{ ej }} → {{ cesar(ej, signo * E.clave) }}</h2>
      <p>
        {{
          E.clave
            ? `Cada letra ${signo > 0 ? 'avanza' : 'retrocede'} ${E.clave} ${E.clave === 1 ? 'puesto' : 'puestos'} en el abecedario.`
            : 'Con la clave 0 no cambia nada.'
        }}
      </p>
      <template v-if="frec.length"
        ><h2 class="tit">Letras más repetidas</h2>
        <Datos :filas="frec.map(([c, n]) => [c, n])" />
        <p class="nota">En español, la letra más usada suele ser la E, y después la A.</p></template
      >
    </template>
    <template #mas
      ><p class="nota">
        Este código es un juego: se rompe en un momento. No lo uses para contraseñas. Y nunca compartas tus contraseñas
        con nadie que no sea tu familia.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.dos {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 28px;
  align-items: center;
}
textarea {
  width: 100%;
  margin: 6px 0 14px;
}
.caja {
  min-height: 3.2em;
  padding: 10px 14px;
  margin: 6px 0 14px;
  font-size: 1.25rem;
  letter-spacing: 0.05em;
  background: var(--p-surface-100);
  border-radius: 6px;
  overflow-wrap: anywhere;
}
.sale {
  background: #fef3c7;
  font-weight: 700;
}
.sep {
  margin-top: 12px;
  margin-bottom: 12px;
}
@media (max-width: 760px) {
  .dos {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
