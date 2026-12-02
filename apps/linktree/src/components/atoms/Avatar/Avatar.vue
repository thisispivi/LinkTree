<script setup lang="ts">
defineProps<{ src: string; alt: string }>();
</script>

<template>
  <div class="avatar">
    <img class="avatar__image" :src :alt width="112" height="112" />
  </div>
</template>

<style lang="scss" scoped>
.avatar {
  position: relative;
  width: 7rem;
  height: 7rem;
  border-radius: 50%;

  &::before {
    content: "";
    position: absolute;
    inset: -0.1875rem;
    z-index: -1;
    border-radius: 50%;
    background: v.$gradient-pink-orange;
    opacity: 0.7;
  }

  &::after {
    content: "";
    position: absolute;
    inset: -1rem;
    z-index: -2;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(v.$pink, 0.2) 0%,
      rgba(v.$orange, 0.12) 40%,
      transparent 70%
    );
    filter: blur(1rem);
  }

  .avatar__image {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
}
</style>
