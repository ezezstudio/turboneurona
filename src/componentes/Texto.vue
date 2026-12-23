<script setup>
/* Página de lectura: su título, una entrada y varios apartados, [título, párrafo, párrafo…].
   Lo que se ponga dentro va después de la entrada. */
import { useRoute } from 'vue-router';

defineProps({ entrada: String, apartados: Array });
const { titulo } = useRoute().meta.pagina;
</script>

<template>
  <main class="texto">
    <h1>{{ titulo }}</h1>
    <p class="entrada">{{ entrada }}</p>
    <slot />
    <section v-for="[nombre, ...textos] in apartados" :key="nombre">
      <h2>{{ nombre }}</h2>
      <p v-for="t in textos" :key="t">{{ t }}</p>
    </section>
  </main>
</template>
