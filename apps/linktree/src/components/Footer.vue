<script setup lang="ts">
import FooterLink from "@/components/FooterLink.vue";
import { authorLinks, authorName, credits, repositoryUrl } from "@/data/links";

const version = __APP_VERSION__;
const year = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__line"></div>
    <p class="site-footer__text">
      &copy; {{ year }} {{ authorName }} ·
      <template v-for="link in authorLinks" :key="link.url">
        <FooterLink :href="link.url">{{ link.name }}</FooterLink> ·
      </template>
      <FooterLink :href="`${repositoryUrl}/releases/tag/v${version}`"
        >v{{ version }}</FooterLink
      >
      ·
      <FooterLink :href="repositoryUrl">{{ $t("footer.source") }}</FooterLink>
    </p>
    <details class="site-footer__text site-footer__credits">
      <summary>{{ $t("footer.credits") }}</summary>
      <ul>
        <li v-for="credit in credits" :key="credit.key">
          <FooterLink :href="credit.url">{{ credit.name }}</FooterLink> ·
          {{ $t(`footer.items.${credit.key}`) }}
          <template v-if="'licenseUrl' in credit">
            ·
            <FooterLink :href="credit.licenseUrl">{{
              credit.license
            }}</FooterLink>
          </template>
        </li>
        <li>{{ $t("footer.trademarks") }}</li>
      </ul>
    </details>
  </footer>
</template>

<style lang="scss" scoped>
.site-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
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
  }

  .site-footer__credits {
    max-width: 30rem;
    text-align: center;

    summary {
      cursor: pointer;

      &:focus-visible {
        outline: 0.125rem solid v.$pink;
        outline-offset: 0.125rem;
      }
    }

    ul {
      display: grid;
      gap: 0.5rem;
      padding: 0;
      list-style: none;
    }
  }
}
</style>
