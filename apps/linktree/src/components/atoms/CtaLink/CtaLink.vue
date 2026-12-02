<script setup lang="ts">
import { useId } from "vue";

defineProps<{ href: string }>();
defineSlots<{ default(): unknown }>();

const gradientId = `cta-gradient-${useId()}`;
const gradientUrl = `url(#${gradientId})`;
</script>

<template>
  <a class="cta-link" :href>
    <span class="cta-link__glow" aria-hidden="true"></span>
    <svg class="cta-link__frame" aria-hidden="true">
      <defs>
        <linearGradient :id="gradientId">
          <stop class="cta-link__stop-start" offset="0" />
          <stop class="cta-link__stop-end" offset="1" />
        </linearGradient>
      </defs>
      <rect class="cta-link__trace" pathLength="100" />
    </svg>
    <span class="cta-link__inner"><slot /></span>
  </a>
</template>

<style lang="scss" scoped>
@keyframes cta-trace {
  to {
    stroke-dashoffset: -100;
  }
}

@keyframes cta-pulse {
  50% {
    box-shadow:
      0 0.75rem 2.5rem rgba(v.$pink, 0.45),
      0 0 3rem rgba(v.$orange, 0.3);
  }
}

.cta-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 3rem;
  padding: 0 2rem;
  border-radius: 999rem;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  background: v.$surface-0;
  box-shadow: 0 0.5rem 1.5rem rgba(v.$shadow, 0.25);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-0.125rem);
    box-shadow:
      0 0.75rem 2rem rgba(v.$pink, 0.3),
      0 0 2rem rgba(v.$orange, 0.2);
    animation: cta-pulse 1.6s ease-in-out infinite;

    .cta-link__trace {
      stroke-dasharray: 100 0;
    }
  }

  &:focus-visible {
    outline: 0.125rem solid v.$pink;
    outline-offset: 0.25rem;
  }

  &:active {
    transform: translateY(0);
  }

  .cta-link__glow {
    position: absolute;
    inset: -0.125rem;
    border-radius: inherit;
    background: radial-gradient(
      60% 80% at 50% 120%,
      rgba(v.$pink, 0.2),
      rgba(v.$orange, 0.15),
      transparent 70%
    );
    filter: blur(0.75rem);
    pointer-events: none;
  }

  .cta-link__frame {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }

  .cta-link__stop-start {
    stop-color: v.$pink;
  }

  .cta-link__stop-end {
    stop-color: v.$orange;
  }

  .cta-link__trace {
    x: 0.0625rem;
    y: 0.0625rem;
    width: calc(100% - 0.125rem);
    height: calc(100% - 0.125rem);
    rx: 1.4375rem;
    fill: none;
    stroke: v-bind(gradientUrl);
    stroke-width: 0.125rem;
    stroke-dasharray: 13 87;
    animation: cta-trace 4s linear infinite;
    transition: stroke-dasharray 0.6s ease;
  }

  .cta-link__inner {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: v.$pink;

    :slotted(svg) {
      width: 1rem;
      height: 1rem;
    }

    :slotted(span) {
      @include m.text-gradient;
      filter: brightness(1.3);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover,
    &:focus-visible {
      animation: none;
    }

    .cta-link__trace {
      stroke-dasharray: 100 0;
      animation: none;
      transition: none;
    }
  }
}
</style>
