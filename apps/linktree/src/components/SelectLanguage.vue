<script setup lang="ts">
import { type Component, useId, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";

import { ChevronIcon, ItalyIcon, UnitedKingdomIcon } from "@/assets";
import Tooltip from "@/components/Tooltip.vue";
import { type Locale, locales, setLocale } from "@/i18n";

const flags: Record<Locale, Component> = {
  "en-GB": UnitedKingdomIcon,
  "it-IT": ItalyIcon,
};

const { locale } = useI18n();
const menuId = useId();
const menu = useTemplateRef<HTMLElement>("menu");

function choose(next: Locale) {
  setLocale(next);
  menu.value?.hidePopover();
}
</script>

<template>
  <div class="select-language">
    <Tooltip :text="$t('language.label')">
      <button
        class="select-language__toggle"
        type="button"
        :popovertarget="menuId"
        :aria-label="$t('language.label')"
      >
        <component :is="flags[locale as Locale]" aria-hidden="true" />
        <ChevronIcon class="select-language__chevron" aria-hidden="true" />
      </button>
    </Tooltip>
    <ul :id="menuId" ref="menu" class="select-language__menu" popover>
      <li v-for="(name, code) in locales" :key="code">
        <button
          class="select-language__option"
          type="button"
          :aria-current="code === locale"
          @click="choose(code)"
        >
          <component :is="flags[code]" aria-hidden="true" />
          <span :lang="code">{{ name }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
.select-language {
  .select-language__toggle {
    anchor-name: --select-language;
    display: flex;
    align-items: center;
    gap: 0.2rem;
    padding: 0.25rem;
    border: 0;
    border-radius: 0.5rem;
    color: v.$on-surface;
    background: transparent;
    cursor: pointer;

    svg {
      width: 1.5rem;
      height: 1.5rem;
    }

    .select-language__chevron {
      width: 1rem;
      height: 1rem;
      rotate: -90deg;
      transition: rotate 0.18s ease;
    }

    &:focus-visible {
      outline: 0.125rem solid v.$pink;
    }
  }

  &:has(.select-language__menu:popover-open) {
    .select-language__chevron {
      rotate: 90deg;
    }

    :deep(.tooltip__bubble) {
      display: none;
    }
  }

  .select-language__menu {
    position-anchor: --select-language;
    inset: auto;
    top: calc(anchor(bottom) + 0.5rem);
    right: anchor(right);
    margin: 0;
    padding: 0.5rem;
    border: 0;
    border-radius: 1rem;
    list-style: none;
    color: v.$on-surface;
    background: v.$surface-0;
    box-shadow: 0 0.5rem 2rem rgba(v.$shadow, 0.4);
    opacity: 0;
    translate: 0 -0.75rem;
    transition:
      opacity 0.18s ease,
      translate 0.18s ease,
      overlay 0.18s allow-discrete,
      display 0.18s allow-discrete;

    &:popover-open {
      opacity: 1;
      translate: 0 0;

      @starting-style {
        opacity: 0;
        translate: 0 -0.75rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  .select-language__option {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.25rem 0.75rem;
    border: 0;
    border-radius: 0.5rem;
    font-size: 0.85rem;
    font-weight: 500;
    color: inherit;
    background: transparent;
    cursor: pointer;
    transition: background-color 0.2s ease-in-out;

    svg {
      width: 1.25rem;
      height: 1.25rem;
    }

    &:hover,
    &:focus-visible {
      background: v.$surface-2;
    }

    &[aria-current="true"] {
      color: v.$surface-0;
      background: v.$orange;
      cursor: default;
    }

    &:focus-visible {
      outline: 0.125rem solid v.$pink;
    }
  }
}
</style>
