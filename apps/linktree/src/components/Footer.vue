<script setup lang="ts">
import { ref, useId } from "vue";

import { ChevronIcon } from "@/assets";
import FooterLink from "@/components/FooterLink.vue";
import { authorName, credits, repositoryUrl } from "@/data/links";

const version = __APP_VERSION__;
const year = new Date().getFullYear();
const isOpen = ref(false);
const panelId = useId();
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__line"></div>
    <p class="site-footer__text">
      &copy; {{ year }} {{ authorName }} ·
      <FooterLink :href="`${repositoryUrl}/releases/tag/v${version}`"
        >v{{ version }}</FooterLink
      >
      ·
      <FooterLink :href="repositoryUrl">{{ $t("footer.source") }}</FooterLink>
    </p>
    <div
      class="site-footer__credits"
      :class="{ 'site-footer__credits--open': isOpen }"
    >
      <button
        type="button"
        class="site-footer__text site-footer__toggle"
        :aria-expanded="isOpen"
        :aria-controls="panelId"
        @click="isOpen = !isOpen"
      >
        {{ $t("footer.credits") }}
        <ChevronIcon class="site-footer__chevron" aria-hidden="true" />
      </button>
      <div :id="panelId" class="site-footer__panel">
        <div class="site-footer__clip">
          <dl>
            <template v-for="credit in credits" :key="credit.key">
              <dt>{{ $t(`footer.items.${credit.key}`) }}</dt>
              <dd>
                <FooterLink :href="credit.url">{{ credit.name }}</FooterLink>
                <template v-if="'licenseUrl' in credit">
                  <FooterLink
                    class="site-footer__license"
                    :href="credit.licenseUrl"
                    >{{ credit.license }}</FooterLink
                  >
                </template>
              </dd>
            </template>
          </dl>
          <p class="site-footer__note">{{ $t("footer.trademarks") }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.site-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 3rem 2rem 6rem;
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
    text-align: center;
  }

  .site-footer__credits {
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 32rem;
    .site-footer__toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      border: 0;
      border-radius: 0.25rem;
      background: none;
      font-family: inherit;
      cursor: pointer;
      transition: color 0.2s;

      &:hover {
        color: v.$on-surface-variant;
      }

      &:focus-visible {
        outline: 0.125rem solid v.$pink;
        outline-offset: 0.125rem;
      }
    }

    .site-footer__panel {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      transform: translateY(-0.5rem);
      visibility: hidden;
      transition:
        grid-template-rows 0.35s ease,
        opacity 0.35s ease,
        transform 0.35s ease,
        visibility 0.35s;

      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    }

    .site-footer__clip {
      min-height: 0;
      overflow: hidden;
    }

    &--open .site-footer__panel {
      grid-template-rows: 1fr;
      opacity: 1;
      transform: none;
      visibility: visible;
    }

    &--open .site-footer__chevron {
      transform: rotate(90deg);
    }

    dl {
      display: grid;
      grid-template-columns: auto auto;
      gap: 0.5rem 1rem;
      margin: 1rem 0 0;
      padding: 1rem 1.25rem;
      border: 0.0625rem solid v.$surface-3;
      border-radius: 0.75rem;
      background: v.$surface-1;
      font-size: 0.75rem;
    }

    dt {
      color: v.$on-surface-muted;
      text-align: right;
    }

    dd {
      display: flex;
      flex-wrap: wrap;
      gap: 0 0.5rem;
      margin: 0;
      color: v.$on-surface-variant;
    }
  }

  .site-footer__chevron {
    width: 0.875rem;
    height: 0.875rem;
    transform: rotate(-90deg);
    transition: transform 0.2s;

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  .site-footer__license {
    color: v.$on-surface-subtle;
  }

  .site-footer__note {
    margin: 0.75rem 0 0;
    font-size: 0.6875rem;
    color: v.$on-surface-subtle;
    text-align: center;
  }
}
</style>
