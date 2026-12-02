<script setup lang="ts">
import { BubbleBackground } from "@/components/atoms";
import { SelectLanguage } from "@/components/molecules";
import { Footer } from "@/components/organisms";

defineSlots<{ default(): unknown }>();
</script>

<template>
  <BubbleBackground />
  <SelectLanguage class="base__language" />
  <main class="base__content">
    <slot />
  </main>
  <Footer class="base__content" />
</template>

<style lang="scss" scoped>
@keyframes fade-in {
  from {
    opacity: 0;
  }
}

.base__language {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 100;

  @media (prefers-reduced-motion: no-preference) {
    animation: fade-in 0.6s 2s ease-out both;
  }
}

.base__content {
  position: relative;
  z-index: 1;
}
</style>
