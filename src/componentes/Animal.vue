<script setup>
/* Animal o planta dibujado, igual en todos los dispositivos. Dentro de otro SVG, colócalo con x, y, width y height. */
import DIBUJOS from '../datos/animales.json';
defineProps({ id: String });
</script>

<template><svg viewBox="0 0 32 32" aria-hidden="true" v-html="DIBUJOS[id]" /></template>
