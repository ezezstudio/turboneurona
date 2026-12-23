<script setup>
defineProps({ f: Object, grande: Boolean });
</script>

<template>
  <span class="fraccion" :class="{ grande }" role="img" :aria-label="`${f.n} partido por ${f.d}`"
    ><span>{{ f.n }}</span
    ><span>{{ f.d }}</span></span
  >
</template>

<style scoped>
.fraccion {
  display: inline-grid;
  justify-items: center;
  font-weight: 700;
  line-height: 1.15;
  vertical-align: middle;
}
.fraccion span {
  padding: 0 0.3em;
}
.fraccion span:first-child {
  border-bottom: 3px solid currentColor;
}
.grande {
  font-size: 2rem;
}
</style>
