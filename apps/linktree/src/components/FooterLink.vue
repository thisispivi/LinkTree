<script setup lang="ts">
defineProps<{ href: string }>();
defineSlots<{ default: () => unknown }>();
</script>

<template>
  <a class="footer-link" :href target="_blank" rel="noopener noreferrer"
    ><slot /><span class="footer-link__hint">
      {{ $t("footer.newTab") }}</span
    ></a
  >
</template>

<style lang="scss" scoped>
.footer-link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.2em;
  white-space: nowrap;

  &:focus-visible {
    outline: 0.125rem solid v.$pink;
    outline-offset: 0.125rem;
  }

  .footer-link__hint {
    position: absolute;
    width: 0.0625rem;
    height: 0.0625rem;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}
</style>
