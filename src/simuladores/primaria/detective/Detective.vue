<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import Subraya from '../../../componentes/Subraya.vue';
import { TEXTOS, TIPOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ k: 0, marcas: TEXTOS.map(() => ({})), aviso: null, resueltos: [], fallados: [] });
const x = computed(() => TEXTOS[E.k]),
  total = computed(() => x.value.trozos.filter(q => q.pista).length),
  pistas = computed(() => x.value.trozos.filter((q, i) => E.marcas[E.k][i] === 'bien')),
  listo = computed(() => E.resueltos.includes(E.k));
function abre(k) {
  E.k = k;
  E.aviso = null;
}
function toca(i) {
  const q = x.value.trozos[i];
  E.marcas[E.k][i] = q.pista ? 'bien' : 'mal';
  E.aviso = q.pista
    ? { tipo: 'success', texto: `¡Pista! ${q.pista}` }
    : { tipo: 'warn', texto: 'Eso podría estar en cualquier texto. Busca algo más especial.' };
}
</script>

<template>
  <Simulador
    titulo="Detective de textos"
    pestana="Tus pistas"
    :misiones="MISIONES"
    :estado="
      () => ({
        k: E.k,
        pistas: pistas.length,
        total,
        resueltos: E.resueltos.slice(),
        limpios: E.resueltos.filter(k => !E.fallados.includes(k)).length,
      })
    "
  >
    <Opciones
      :model-value="E.k"
      :opciones="TEXTOS.map(q => ({ id: q.id, nombre: `Caso ${q.id + 1}`, hecho: E.resueltos.includes(q.id) }))"
      etiqueta="Caso"
      @update:model-value="abre"
    />
    <Subraya :trozos="x.trozos" :marcados="E.marcas[E.k]" etiqueta="Texto" @toca="toca" />
    <div role="status" class="aviso">
      <Message v-if="E.aviso" :severity="E.aviso.tipo">{{ E.aviso.texto }}</Message>
      <p v-else class="nota">Toca las partes que te dan una pista.</p>
    </div>
    <Respuesta
      pregunta="¿Qué tipo de texto es?"
      :opciones="TIPOS"
      :correcta="x.tipo"
      :explica="x.para"
      falla="No encaja. Vuelve a mirar las pistas."
      :clave="E.k"
      @acierto="E.resueltos.includes(E.k) || E.resueltos.push(E.k)"
      @fallo="E.fallados.includes(E.k) || E.fallados.push(E.k)"
    />
    <template #principal>
      <h2 class="lema">{{ pistas.length }} de {{ total }} pistas</h2>
      <ul>
        <li v-for="p in pistas" :key="p.t">
          <strong>«{{ p.t }}»</strong><br />{{ p.pista }}
        </li>
      </ul>
      <p v-if="listo"><strong>Para qué sirve:</strong> {{ x.para.toLowerCase() }}</p>
    </template>
    <template #mas
      ><h2>La intención lo decide</h2>
      <p>
        Pregúntate para qué se ha escrito. Una noticia informa, un cuento entretiene, una receta da instrucciones y un
        anuncio quiere convencerte.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}
li {
  margin-bottom: 12px;
}
</style>
