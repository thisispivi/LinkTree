<script setup lang="ts">
import { computed } from "vue";

import { ExternalLinkIcon, GithubIcon } from "../../../assets";
import { CategoryColor, type Project } from "../../../data/projects";
import { Pill } from "../../atoms";

const { project } = defineProps<{ project: Project }>();

const hasLiveSite = computed(() => project.url !== project.githubUrl);
</script>

<template>
  <div class="chapter" :style="{ '--accent': project.colors.primary }">
    <div class="chapter__head">
      <img
        v-if="project.logo"
        class="chapter__logo"
        :src="project.logo"
        alt=""
      />
      <h3 class="chapter__title">{{ $t(`projects.${project.key}.title`) }}</h3>
    </div>
    <p class="chapter__desc chapter__reveal">
      {{ $t(`projects.${project.key}.description`) }}
    </p>

    <div class="chapter__pills chapter__reveal">
      <Pill
        v-for="category in project.pillKeys"
        :key="category"
        :color="CategoryColor[category]"
      >
        <p>{{ $t(`categories.${category}`) }}</p>
      </Pill>
    </div>

    <ul v-if="project.stack.length" class="chapter__stack">
      <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
    </ul>

    <div class="chapter__links chapter__reveal">
      <a
        v-if="hasLiveSite"
        class="chapter__link chapter__link--primary"
        :href="project.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLinkIcon
          class="chapter__icon chapter__icon--stroke"
          aria-hidden="true"
        />
        {{ $t("projects.liveSite") }}
      </a>
      <a
        v-if="project.githubUrl"
        class="chapter__link"
        :href="project.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        <GithubIcon class="chapter__icon" aria-hidden="true" />
        {{ $t("projects.sourceCode") }}
      </a>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../../styles/variables.scss" as v;
@use "../../../styles/mixins.scss" as m;

.chapter {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;

  .chapter__head {
    display: flex;
    align-items: center;
    gap: 0.85rem;
  }

  .chapter__logo {
    flex-shrink: 0;
    width: clamp(2.25rem, 3.5vw, 3rem);
    height: clamp(2.25rem, 3.5vw, 3rem);
    object-fit: contain;
  }

  .chapter__title {
    font-size: clamp(2rem, 4vw, 3.4rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.03em;
    color: v.$on-surface;
  }

  .chapter__desc {
    max-width: 32rem;
    font-size: 0.95rem;
    line-height: 1.65;
    color: v.$on-surface-variant;
  }

  .chapter__pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .chapter__stack {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
      padding: 0.2rem 0.55rem;
      border-radius: 0.4rem;
      font-size: 0.72rem;
      font-weight: 500;
      color: v.$on-surface-variant;
      border: 0.0625rem solid v.$surface-3;
    }
  }

  .chapter__links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .chapter__link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-height: 2.75rem;
    line-height: 1;
    padding: 0 1.1rem;
    border-radius: 999px;
    font-size: 0.82rem;
    font-weight: 600;
    text-decoration: none;
    color: v.$on-surface;
    background: v.$surface-2;
    border: 0.0625rem solid v.$surface-3;
    @include m.transition(background, 0.2s, ease);

    &:hover {
      background: v.$surface-3;
    }

    &:focus-visible {
      outline: 0.125rem solid var(--accent);
      outline-offset: 0.125rem;
    }

    &--primary {
      color: v.$surface-0;
      background: var(--accent);
      border-color: transparent;

      &:hover {
        background: color-mix(in oklab, var(--accent) 85%, v.$on-surface);
      }
    }
  }

  .chapter__icon {
    flex-shrink: 0;
    display: block;
    width: 1rem;
    height: 1rem;
    fill: currentColor;

    &--stroke {
      fill: none;
    }
  }
}
</style>
