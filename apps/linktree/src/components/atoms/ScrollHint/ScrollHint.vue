<template>
  <div class="scroll-hint" aria-hidden="true">
    <span v-for="i in 3" :key="i" class="scroll-hint__chevron"></span>
  </div>
</template>

<style lang="scss" scoped>
@keyframes scroll-hint {
  0%,
  100% {
    opacity: 0.15;
    transform: translateY(-0.2rem) rotate(45deg);
  }
  40% {
    opacity: 1;
    transform: translateY(0.2rem) rotate(45deg);
  }
}

.scroll-hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  pointer-events: none;

  .scroll-hint__chevron {
    width: 0.85rem;
    height: 0.85rem;
    margin-top: -0.35rem;
    border-right: 0.15rem solid v.$pink;
    border-bottom: 0.15rem solid v.$orange;
    border-radius: 0 0 0.15rem 0;
    transform: rotate(45deg);
    animation: scroll-hint 1.6s ease-in-out infinite;

    &:nth-child(2) {
      animation-delay: 0.18s;
    }

    &:nth-child(3) {
      animation-delay: 0.36s;
    }

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  }
}
</style>
