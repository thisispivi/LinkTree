<script setup lang="ts">
defineProps<{ href: string }>();
defineSlots<{ default(): unknown }>();
</script>

<template>
  <a class="cta-link" :href>
    <span class="cta-link__glow" aria-hidden="true"></span>
    <span class="cta-link__inner"><slot /></span>
  </a>
</template>

<style lang="scss" scoped>
@property --cta-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

@keyframes cta-spin {
  to {
    --cta-angle: 1turn;
  }
}

.cta-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 3rem;
  padding: 0 2rem;
  border: 0.125rem solid transparent;
  border-radius: 999rem;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  background:
    linear-gradient(v.$surface-0, v.$surface-0) padding-box,
    conic-gradient(
        from var(--cta-angle),
        v.$surface-0 0turn,
        v.$pink 0.25turn,
        v.$orange 0.45turn,
        v.$pink 0.65turn,
        v.$surface-0 0.85turn
      )
      border-box;
  box-shadow: 0 0.5rem 1.5rem rgba(v.$shadow, 0.25);
  animation: cta-spin 4s linear infinite;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-0.125rem);
    animation-duration: 1.5s;
    box-shadow:
      0 0.75rem 2rem rgba(v.$shadow, 0.35),
      0 0 1.5rem rgba(v.$pink, 0.15);
  }

  &:focus-visible {
    outline: 0.125rem solid v.$pink;
    outline-offset: 0.25rem;
  }

  &:active {
    transform: translateY(0);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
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
}
</style>
