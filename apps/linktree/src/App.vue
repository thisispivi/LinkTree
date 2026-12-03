<script setup lang="ts">
import { ChevronIcon } from "@/assets";
import BubbleBackground from "@/components/BubbleBackground.vue";
import Footer from "@/components/Footer.vue";
import Header from "@/components/Header.vue";
import Projects from "@/components/Projects.vue";
import SelectLanguage from "@/components/SelectLanguage.vue";
import Tooltip from "@/components/Tooltip.vue";
</script>

<template>
  <BubbleBackground />
  <SelectLanguage class="base__language" />
  <main class="base__content">
    <Header />
    <Projects />
  </main>
  <Footer class="base__content" />
  <Tooltip class="base__top" :text="$t('backToTop.label')">
    <a class="base__top-link" href="#top" :aria-label="$t('backToTop.label')">
      <ChevronIcon aria-hidden="true" />
    </a>
  </Tooltip>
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

@keyframes reveal-on-scroll {
  0%,
  60% {
    visibility: hidden;
    opacity: 0;
  }
}

.base__top {
  position: fixed;
  bottom: max(1.25rem, env(safe-area-inset-bottom));
  left: 50%;
  translate: -50% 0;
  z-index: 100;

  @supports (animation-timeline: scroll(root)) {
    animation: reveal-on-scroll linear both;
    animation-timeline: scroll(root);
    animation-range: 0 100svh;
  }
}

.base__top-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  color: v.$on-surface;
  background: v.$glass-bg;
  box-shadow: v.$glass-highlight;
  backdrop-filter: blur(0.75rem);
  transition:
    background 0.3s ease,
    box-shadow 0.3s ease,
    translate 0.3s ease;

  svg {
    width: 1.25rem;
    height: 1.25rem;
    rotate: 90deg;
  }

  &:hover,
  &:focus-visible {
    translate: 0 -0.125rem;
    background: v.$surface-3;
    box-shadow:
      v.$glass-highlight,
      0 0 1.5rem rgba(v.$pink, 0.25);
  }

  &:focus-visible {
    outline: 0.125rem solid v.$pink;
    outline-offset: 0.125rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover,
    &:focus-visible {
      translate: none;
    }
  }
}

.base__content {
  position: relative;
  z-index: 1;
}
</style>
