<script setup lang="ts">
defineProps<{ href: string; label: string }>();
defineSlots<{ default(): unknown }>();
</script>

<template>
  <a
    class="icon-link"
    :href
    :aria-label="label"
    :title="label"
    target="_blank"
    rel="noopener noreferrer"
  >
    <slot />
  </a>
</template>

<style lang="scss" scoped>
.icon-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.75rem;
  color: v.$on-surface;
  background: v.$glass-bg;
  box-shadow: v.$glass-highlight;
  transition:
    background 0.3s ease,
    box-shadow 0.3s ease;

  :slotted(svg) {
    width: 1.25rem;
    height: 1.25rem;
    fill: currentColor;
    opacity: 0.6;
    transition: opacity 0.2s ease-in-out;
  }

  &:hover,
  &:focus-visible {
    background: v.$surface-3;
    box-shadow:
      v.$glass-highlight,
      0 0 1.5rem rgba(v.$pink, 0.15);

    :slotted(svg) {
      opacity: 1;
    }
  }

  &:focus-visible {
    outline: 0.125rem solid v.$pink;
    outline-offset: 0.125rem;
  }
}
</style>
