<script setup lang="ts">
import { computed } from "vue";

import type { Project } from "../../../data/projects";

const { project } = defineProps<{ project: Project }>();

const mode = computed(() => {
  const kinds = project.screens.map((s) => s.kind);
  if (kinds.includes("widget")) return "widgets";
  if (kinds.length === 1) return "single";
  if (!kinds.includes("desktop")) return "handheld";
  return kinds.includes("phone") ? "mixed" : "desktops";
});

const sizes = {
  desktop: "(max-width: 1023px) 75vw, 40vw",
  phone: "(max-width: 1023px) 30vw, 15vw",
  widget: "(max-width: 1023px) 35vw, 18vw",
};

const spots = ["85% 10%", "10% 90%", "15% 15%", "90% 85%"];
const background = computed(() =>
  project.colors.background
    .map(
      (c, i) =>
        `radial-gradient(60% 70% at ${spots[i % spots.length]}, color-mix(in oklab, ${c} 38%, transparent), transparent 70%)`
    )
    .join(", ")
);
</script>

<template>
  <div
    class="screens"
    :class="[`screens--${mode}`, `screens--n${project.screens.length}`]"
    aria-hidden="true"
  >
    <div class="screens__bg" :style="{ backgroundImage: background }"></div>
    <img
      v-for="(s, i) in project.screens"
      :key="s.src"
      class="screens__layer"
      :class="[
        `screens__layer--${s.kind}`,
        `screens__layer--f${project.screens.length - 1 - i}`,
      ]"
      :style="s.kind === 'widget' ? { '--w': s.width } : undefined"
      :src="s.src"
      :srcset="`${s.src.replace('.webp', '-sm.webp')} ${s.width / 2}w, ${s.src} ${s.width}w`"
      :sizes="sizes[s.kind]"
      :data-depth="0.4 + i * 0.5"
      alt=""
      loading="lazy"
      decoding="async"
    />
  </div>
</template>

<style lang="scss" scoped>
@use "../../../styles/variables.scss" as v;

.screens {
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  container-type: size;

  .screens__bg {
    position: absolute;
    inset: -10%;
    z-index: -1;
    background-color: v.$surface-1;
  }

  .screens__layer {
    position: absolute;
    display: block;
    object-fit: cover;
    object-position: top left;
    border-radius: 0.75rem;
    box-shadow: 0 1.2rem 3rem rgba(0, 0, 0, 0.45);
    user-select: none;

    &--desktop {
      aspect-ratio: 16 / 9;
    }

    &--phone {
      aspect-ratio: 9 / 19.5;
      object-position: top center;
      border-radius: 1.1rem;
      outline: 0.0625rem solid v.$surface-3;
      outline-offset: -0.0625rem;
    }
  }

  &--mixed {
    .screens__layer--f2 {
      right: -4%;
      top: 6%;
      width: 62%;
      opacity: 0.55;
    }
    .screens__layer--f1 {
      left: 5%;
      top: 18%;
      width: 72%;
    }
    .screens__layer--f0 {
      right: 6%;
      top: 24%;
      height: 88%;
    }
  }

  &--desktops .screens__layer {
    width: var(--w);
    margin-top: calc(var(--w) * -9 / 32);
  }

  &--desktops.screens--n2 {
    .screens__layer--f1 {
      --w: 66%;
      right: -4%;
      top: 32%;
      opacity: 0.6;
    }
    .screens__layer--f0 {
      --w: 70%;
      left: 6%;
      top: 66%;
    }
  }

  &--desktops.screens--n3 {
    .screens__layer--f2 {
      --w: 60%;
      right: -3%;
      top: 24%;
      opacity: 0.5;
    }
    .screens__layer--f1 {
      --w: 62%;
      left: 4%;
      top: 50%;
      opacity: 0.8;
    }
    .screens__layer--f0 {
      --w: 64%;
      right: 5%;
      top: 76%;
    }

    @container (min-aspect-ratio: 5 / 4) {
      .screens__layer--f2 {
        top: 30%;
      }
      .screens__layer--f0 {
        top: 70%;
      }
    }
  }

  &--handheld {
    .screens__layer {
      height: 96%;
    }
    .screens__layer--f2 {
      right: 7%;
      top: 4%;
      opacity: 0.7;
    }
    .screens__layer--f1 {
      left: 50%;
      translate: -50% 0;
      top: 12%;
    }
    .screens__layer--f0 {
      left: 7%;
      top: 22%;
    }
  }

  &--widgets {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3%;

    .screens__layer {
      position: relative;
      width: calc(var(--w) / 2000 * 100%);
      height: auto;
      object-fit: contain;
      border-radius: 0;
      box-shadow: none;
    }
  }

  &--single .screens__layer {
    left: 7%;
    top: 9%;
    width: 86%;
  }
}
</style>
