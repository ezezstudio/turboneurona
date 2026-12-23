<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import Subraya from '../../../componentes/Subraya.vue';
import { CAJAS, COSAS, TEXTOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [{ id: 'frases', nombre: 'Frases' }, ...TEXTOS];
const E = reactive({ modo: 'frases', bien: 0, mal: 0, marcas: { noticia: {}, anuncio: {} }, aviso: null });
const x = computed(() => TEXTOS.find(t => t.id === E.modo)),
  van = id => Object.values(E.marcas[id]).filter(m => m === 'bien').length;
function toca(i) {
  const q = x.value.trozos[i];
  E.marcas[E.modo][i] = q.opina ? 'bien' : 'mal';
  E.aviso = q.opina
    ? { tipo: 'success', texto: 'Sí, es una opinión: otra persona podría pensar lo contrario.' }
    : { tipo: 'warn', texto: 'Eso es un hecho: se puede comprobar.' };
}
</script>

<template>
  <Simulador
    titulo="¿Hecho u opinión?"
    pestana="Tu cuenta"
    :misiones="MISIONES"
    :estado="() => ({ bien: E.bien, noticia: van('noticia'), anuncio: van('anuncio') })"
  >
    <template #titular
      ><Opciones
        :model-value="E.modo"
        :opciones="MODOS"
        etiqueta="Qué analizas"
        @update:model-value="
          m => {
            E.modo = m;
            E.aviso = null;
          }
        "
    /></template>
    <Clasifica
      v-show="E.modo === 'frases'"
      :cosas="COSAS"
      :cajas="CAJAS"
      @cambio="
        c => {
          E.bien = c.bien;
          E.mal = c.mal;
        }
      "
    />
    <template v-if="x"
      ><p class="pide">Toca las frases que son una opinión.</p>
      <Subraya :trozos="x.trozos" :marcados="E.marcas[E.modo]" :etiqueta="x.nombre" @toca="toca" />
      <div role="status" class="aviso">
        <Message v-if="E.aviso" :severity="E.aviso.tipo">{{ E.aviso.texto }}</Message>
      </div></template
    >
    <template #principal>
      <Datos
        :filas="[
          ['Frases colocadas', `${E.bien} de ${COSAS.length}`],
          ['Fallos', E.mal],
          ['Opiniones en la noticia', `${van('noticia')} de 3`],
          ['Opiniones en el anuncio', `${van('anuncio')} de 3`],
        ]"
      />
      <h2 class="otro">La pregunta clave</h2>
      <p>¿Se puede comprobar? Si la respuesta es sí, es un hecho.</p>
    </template>
    <template #mas
      ><h2>Un hecho puede ser falso</h2>
      <p>
        «Madrid está en la costa» no es una opinión: se puede comprobar, y es mentira. Que algo sea comprobable no
        quiere decir que sea verdad.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.pide {
  margin-bottom: 12px;
  font-weight: 700;
}
</style>
