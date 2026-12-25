<script setup>
/* «Reportar un fallo», debajo de cada simulador. Se marca qué pasa, sin escribir nada, y se manda.
   Aparte, un enlace a GitHub para quien tenga nivel técnico. Solo sale si hay un servidor que reciba los avisos. */
import { ref } from 'vue';
import Message from 'primevue/message';
import { FALLOS, avisa, sePuedeAvisar } from '../motor/avisos.js';
import { nuevoBug } from '../paginas.js';

const { pagina, curso } = defineProps({ pagina: String, curso: { type: Number, default: null } });
const bug = nuevoBug(pagina);

const abierto = ref(false);
const fallo = ref(null);
/* '', 'enviando', 'enviado' o 'error' */
const estado = ref('');

async function envia() {
  estado.value = 'enviando';
  try {
    await avisa({ pagina, curso, fallo: fallo.value });
    estado.value = 'enviado';
  } catch {
    estado.value = 'error';
  }
}
</script>

<template>
  <section v-if="sePuedeAvisar()" class="reportar" aria-label="Reportar un fallo">
    <Button
      label="Reportar un fallo"
      icon="pi pi-flag"
      severity="secondary"
      text
      :aria-expanded="abierto"
      @click="abierto = !abierto"
    />
    <div v-if="abierto" class="hoja">
      <template v-if="estado !== 'enviado'">
        <h2>¿Qué le pasa a este simulador?</h2>
        <Opciones v-model="fallo" :opciones="FALLOS" etiqueta="Qué pasa" />
        <Button
          class="envia"
          label="Enviar"
          icon="pi pi-send"
          :disabled="!fallo || estado === 'enviando'"
          @click="envia"
        />
        <p class="nota">El aviso solo lleva qué página es, el curso y lo que has marcado. Nada sobre ti.</p>
      </template>
      <div role="status">
        <Message v-if="estado === 'enviado'" severity="success">Enviado. Gracias por avisar: lo miraremos.</Message>
        <Message v-if="estado === 'error'" severity="warn">No se ha podido enviar. Prueba dentro de un rato.</Message>
      </div>
      <p v-if="bug" class="tecnico">
        <strong>Para gente con nivel técnico, no para estudiantes:</strong> también puedes
        <a :href="bug">abrir un bug en GitHub</a> con los detalles. Hace falta una cuenta, y lo que escribas será
        público.
      </p>
    </div>
  </section>
</template>

<style scoped>
.reportar {
  padding: 0 16px 20px;
}
@media (max-width: 640px) {
  .reportar {
    padding: 0 4px 20px;
  }
}
.hoja {
  max-width: 860px;
  padding: 10px 12px 0;
}
h2 {
  margin-bottom: 10px;
  font-size: 1.1rem;
}
.envia {
  display: flex;
  margin-top: 14px;
}
.nota,
.tecnico {
  margin-top: 14px;
}
</style>
