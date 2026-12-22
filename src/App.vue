<script setup>
import Button from 'primevue/button';
</script>

<template>
  <header class="cabecera">
    <router-link to="/" class="marca">Simuladores de Primaria</router-link>
    <router-link v-if="$route.path !== '/'" v-slot="{ href, navigate }" to="/" custom>
      <Button as="a" :href="href" label="Ver todos" icon="pi pi-th-large" severity="secondary" text @click="navigate" />
    </router-link>
  </header>
  <router-view />
</template>
