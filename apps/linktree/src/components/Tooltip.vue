<script setup lang="ts">
import { useId, useTemplateRef } from "vue";

defineProps<{ text: string }>();
defineSlots<{ default(): unknown }>();

const anchor = `--tooltip-${useId()}`;
const bubble = useTemplateRef<HTMLElement>("bubble");

const show = () => bubble.value?.showPopover();
const hide = () => bubble.value?.hidePopover();

function showOnHover(event: PointerEvent) {
  if (event.pointerType === "mouse") show();
}

function showOnKeyboardFocus(event: FocusEvent) {
  if (event.target instanceof Element && event.target.matches(":focus-visible"))
    show();
}
</script>

<template>
  <span
    class="tooltip"
    :style="{ anchorName: anchor }"
    @pointerenter="showOnHover"
    @pointerleave="hide"
    @focusin="showOnKeyboardFocus"
    @focusout="hide"
  >
    <slot />
    <span
      ref="bubble"
      class="tooltip__bubble"
      :style="{ positionAnchor: anchor }"
      popover="hint"
      aria-hidden="true"
      >{{ text }}</span
    >
  </span>
</template>

<style lang="scss" scoped>
.tooltip {
  display: inline-flex;

  .tooltip__bubble {
    position-area: bottom;
    position-try-fallbacks:
      flip-block,
      bottom span-left,
      top span-left,
      bottom span-right,
      top span-right;
    inset: auto;
    margin: 0.5rem 0;
    padding: 0.35rem 0.7rem;
    border: 0;
    border-radius: 0.5rem;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
    color: v.$on-surface;
    background: v.$surface-0;
    box-shadow:
      v.$glass-highlight,
      0 0.5rem 1.5rem rgba(v.$shadow, 0.4);
    pointer-events: none;
    opacity: 0;
    translate: 0 -0.25rem;
    transition:
      opacity 0.15s ease,
      translate 0.15s ease,
      overlay 0.15s allow-discrete,
      display 0.15s allow-discrete;

    &:popover-open {
      opacity: 1;
      translate: 0 0;

      @starting-style {
        opacity: 0;
        translate: 0 -0.25rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }
}
</style>
