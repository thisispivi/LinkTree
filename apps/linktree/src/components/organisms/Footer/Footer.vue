<script setup lang="ts">
import { repositoryUrl } from "@/data/links";

const version = __APP_VERSION__;
const year = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__line"></div>
    <p class="site-footer__text">
      &copy; {{ year }} Andrea Piras ·
      <a
        :href="`${repositoryUrl}/releases/tag/v${version}`"
        target="_blank"
        rel="noopener noreferrer"
        >v{{ version }}</a
      >
      ·
      <a :href="repositoryUrl" target="_blank" rel="noopener noreferrer"
        >GitHub</a
      >
    </p>
  </footer>
</template>

<style lang="scss" scoped>
.site-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 3rem 2rem 4rem;
  scroll-snap-align: end;

  .site-footer__line {
    width: 3rem;
    height: 0.125rem;
    border-radius: 0.0625rem;
    background: v.$gradient-pink-orange;
    opacity: 0.4;
  }

  .site-footer__text {
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: v.$on-surface-muted;

    a {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }
  }
}
</style>
