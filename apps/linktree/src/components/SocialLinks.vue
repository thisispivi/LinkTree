<script setup lang="ts">
import { useI18n } from "vue-i18n";

import IconLink from "@/components/IconLink.vue";
import Tooltip from "@/components/Tooltip.vue";
import type { SocialLink } from "@/data/links";
import type { Locale } from "@/i18n";

defineProps<{ links: SocialLink[] }>();

const { locale } = useI18n();

const href = (link: SocialLink) =>
  typeof link.url === "string" ? link.url : link.url(locale.value as Locale);
</script>

<template>
  <ul class="social-links" :aria-label="$t('socials.label')">
    <li v-for="link in links" :key="link.key">
      <Tooltip :text="$t(`socials.${link.key}`)">
        <IconLink :href="href(link)" :label="$t(`socials.${link.key}`)">
          <component :is="link.icon" aria-hidden="true" />
        </IconLink>
      </Tooltip>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.social-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
