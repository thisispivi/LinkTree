<script setup lang="ts">
defineProps<{ color: string }>();
defineSlots<{ default(): unknown }>();
</script>

<template>
  <span class="pill" :style="{ '--pill': color }"><slot /></span>
</template>

<style lang="scss" scoped>
.pill {
  padding: 0.2rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--pill);
  background: color-mix(in srgb, var(--pill) 15%, transparent);
}
</style>
