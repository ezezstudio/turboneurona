<script setup>
/* «Cómo se usa», con el contenido de su nivel (src/ayuda/<nivel>.js). */
import { useRoute } from 'vue-router';
import Muestra from '../componentes/Muestra.vue';
import { AYUDA } from '../ayuda/index.js';
import { direccion } from '../paginas.js';
import { nivelDe } from '../simuladores/niveles.js';

const { nivel } = defineProps({ nivel: String });
const { entrada, prueba, pasos, apartados } = AYUDA[nivel];
const { titulo } = useRoute().meta.pagina;
</script>

<template>
  <main class="texto">
    <h1>{{ titulo }}</h1>
    <p class="entrada">{{ entrada }}</p>
    <section class="prueba">
      <h2>{{ prueba.titulo }}</h2>
      <p>{{ prueba.texto }}</p>
      <Muestra :lab="prueba" />
    </section>
    <ol>
      <li v-for="[nombre, ...textos] in pasos" :key="nombre">
        <h2>{{ nombre }}</h2>
        <p v-for="t in textos" :key="t">{{ t }}</p>
      </li>
    </ol>
    <section v-for="[nombre, ...textos] in apartados" :key="nombre">
      <h2>{{ nombre }}</h2>
      <p v-for="t in textos" :key="t">{{ t }}</p>
    </section>
    <router-link :to="direccion(nivel)">Ver los simuladores y actividades de {{ nivelDe(nivel).nombre }}</router-link>
  </main>
</template>

<style scoped>
.prueba .muestra {
  margin-top: 14px;
}
ol {
  margin-top: 32px;
  padding: 0;
  list-style: none;
  counter-reset: paso;
}
li {
  position: relative;
  padding: 0 0 20px 52px;
  counter-increment: paso;
}
li::before {
  content: counter(paso);
  position: absolute;
  left: 0;
  top: -2px;
  width: 36px;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--p-primary-color);
}
a {
  display: inline-block;
  margin-top: 28px;
  padding: 10px 0;
  font-weight: 700;
}
</style>
