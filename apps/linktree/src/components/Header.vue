<script setup lang="ts">
import gsap from "gsap";
import { onBeforeUnmount, onMounted, useTemplateRef } from "vue";

import { MailIcon } from "@/assets";
import Avatar from "@/components/Avatar.vue";
import CtaLink from "@/components/CtaLink.vue";
import ScrollHint from "@/components/ScrollHint.vue";
import SocialLinks from "@/components/SocialLinks.vue";
import { avatarUrl, email, socialLinks } from "@/data/links";

const hero = useTemplateRef<HTMLElement>("hero");
let ctx: gsap.Context | undefined;

onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  ctx = gsap.context(() => {
    gsap
      .timeline({ defaults: { ease: "expo.out" }, delay: 0.3 })
      .from(".hero__avatar", { autoAlpha: 0, duration: 1.2 })
      .from(
        ".hero__name-first",
        { y: "3.75rem", autoAlpha: 0, filter: "blur(0.5rem)", duration: 1 },
        "-=0.7"
      )
      .from(
        ".hero__name-nick",
        {
          y: "1.875rem",
          autoAlpha: 0,
          filter: "blur(0.375rem)",
          duration: 0.8,
        },
        "-=0.5"
      )
      .from(
        ".hero__role",
        { autoAlpha: 0, filter: "blur(0.25rem)", duration: 0.8 },
        "-=0.4"
      )
      .from(
        ".hero__socials li",
        { y: "0.9375rem", autoAlpha: 0, duration: 0.5, stagger: 0.04 },
        "-=0.3"
      )
      .from(
        ".hero__contact",
        {
          y: "0.9375rem",
          autoAlpha: 0,
          scale: 0.95,
          transition: "none",
          clearProps: "transition",
          duration: 0.6,
        },
        "-=0.2"
      )
      .from(".hero__scroll", { autoAlpha: 0, duration: 0.8 }, "-=0.1");
  }, hero.value ?? undefined);
});

onBeforeUnmount(() => ctx?.revert());
</script>

<template>
  <section ref="hero" class="hero">
    <div class="hero__identity">
      <Avatar
        class="hero__avatar"
        :src="avatarUrl"
        :alt="$t('hero.avatarAlt')"
      />
      <h1 class="hero__name">
        <span class="hero__name-first">Andrea Piras</span>
        <span class="hero__name-nick">(Pivi)</span>
      </h1>
      <p class="hero__role">{{ $t("hero.role") }}</p>
    </div>
    <SocialLinks class="hero__socials" :links="socialLinks" />
    <CtaLink class="hero__contact" :href="`mailto:${email}`">
      <MailIcon aria-hidden="true" />
      <span>{{ $t("hero.contact") }}</span>
    </CtaLink>
    <ScrollHint class="hero__scroll" />
  </section>
</template>

<style lang="scss" scoped>
.hero {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  width: 100%;
  min-height: 100svh;
  padding: 4rem 2rem 6rem;
  scroll-snap-align: start;
  scroll-snap-stop: always;

  @media (max-width: 40rem) {
    padding-bottom: 7rem;
  }

  .hero__identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    text-align: center;
  }

  .hero__name {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
    margin-top: 0.5rem;
  }

  .hero__name-first {
    font-size: clamp(2.8rem, 7vw, 4.5rem);
    font-weight: 900;
    line-height: 1.1;
    letter-spacing: -0.01em;
    @include m.text-gradient;
  }

  .hero__name-nick {
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    font-weight: 400;
    font-style: italic;
    line-height: 1.3;
    color: v.$on-surface-subtle;
  }

  .hero__role {
    max-width: 28rem;
    margin-top: 0.5rem;
    font-size: 1.05rem;
    font-weight: 500;
    line-height: 1.6;
    letter-spacing: 0.02em;
    color: v.$on-surface-variant;
  }

  .hero__contact {
    margin-top: 0.5rem;
  }

  .hero__scroll {
    position: absolute;
    bottom: 3rem;
    left: 50%;
    translate: -50% 0;
    opacity: 0.8;
  }
}
</style>
