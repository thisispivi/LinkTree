<script lang="ts" setup>
import gsap from "gsap";
import { nextTick, onMounted, ref } from "vue";

import { MailIcon } from "../../../assets";
import { openExternalUrl } from "../../../utils/openExternalUrl";
import { Profile } from "../../atoms";
import { SocialLinks } from "../../molecules";

const heroRef = ref<HTMLElement | null>(null);

const onContact = () => {
  openExternalUrl("mailto:andreapiras2809@gmail.com");
};

onMounted(async () => {
  await nextTick();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!heroRef.value) return;

  const avatar = heroRef.value.querySelector(".hero__avatar");
  const firstName = heroRef.value.querySelector(".hero__name--first");
  const nickName = heroRef.value.querySelector(".hero__name--accent");
  const title = heroRef.value.querySelector(".hero__title");
  const socialItems = heroRef.value.querySelectorAll(".hero__socials > *");
  const contactBtn = heroRef.value.querySelector(".hero__contact");
  const scrollHint = heroRef.value.querySelector(".hero__scroll");

  gsap.set([avatar, firstName, nickName, title, contactBtn, scrollHint], {
    opacity: 0,
  });
  gsap.set(socialItems, { opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.3 });

  tl.to(avatar, { opacity: 1, duration: 1.2 })
    .fromTo(
      firstName,
      { y: 60, opacity: 0, filter: "blur(8px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1 },
      "-=0.7"
    )
    .fromTo(
      nickName,
      { y: 30, opacity: 0, filter: "blur(6px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8 },
      "-=0.5"
    )
    .fromTo(
      title,
      { opacity: 0, filter: "blur(4px)" },
      { opacity: 1, filter: "blur(0px)", duration: 0.8 },
      "-=0.4"
    )
    .fromTo(
      socialItems,
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.04 },
      "-=0.3"
    )
    .fromTo(
      contactBtn,
      { y: 15, opacity: 0, scale: 0.95, transition: "none" },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, clearProps: "transition" },
      "-=0.2"
    )
    .to(scrollHint, { opacity: 0.5, duration: 0.8 }, "-=0.1");
});
</script>

<template>
  <section ref="heroRef" class="hero">
    <div class="hero__identity">
      <Profile class="hero__avatar" />
      <h1 class="hero__name">
        <span class="hero__name--first">Andrea Piras</span>
        <span class="hero__name--accent">(Pivi)</span>
      </h1>
      <p class="hero__title">
        {{ $t("header.description") }}
      </p>
    </div>
    <SocialLinks class="hero__socials" />
    <button class="hero__contact" @click="onContact">
      <span class="hero__contact-glow" aria-hidden="true"></span>
      <span class="hero__contact-inner">
        <MailIcon class="hero__contact-icon" />
        <span class="hero__contact-label">{{ $t("contactMe") }}</span>
      </span>
    </button>

    <div class="hero__scroll" aria-hidden="true">
      <span class="hero__scroll-mouse">
        <span class="hero__scroll-wheel"></span>
      </span>
      <span class="hero__scroll-chevrons">
        <span class="hero__scroll-chevron"></span>
        <span class="hero__scroll-chevron"></span>
      </span>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use "../../../styles/variables.scss" as v;
@use "../../../styles/mixins.scss" as m;

@property --contact-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

@keyframes contact-spin {
  to {
    --contact-angle: 1turn;
  }
}

@keyframes scroll-wheel {
  0% {
    transform: translate(-50%, 0) scaleY(1);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  60% {
    transform: translate(-50%, 0.75rem) scaleY(0.6);
    opacity: 0;
  }
  100% {
    transform: translate(-50%, 0.75rem) scaleY(0.6);
    opacity: 0;
  }
}

@keyframes scroll-chevron {
  0%,
  100% {
    opacity: 0;
    transform: translateY(-0.25rem) rotate(45deg);
  }
  50% {
    opacity: 1;
    transform: translateY(0.25rem) rotate(45deg);
  }
}

.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100svh;
  width: 100%;
  padding: 4rem 2rem 6rem;
  position: relative;
  z-index: 10;
  gap: 2rem;

  .hero__identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.75rem;
  }

  .hero__name {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
    font-family: "Playfair Display", serif;
    margin-top: 0.5rem;

    .hero__name--first {
      font-size: clamp(2.8rem, 7vw, 4.5rem);
      font-weight: 900;
      line-height: 1.1;
      letter-spacing: -0.01em;
      @include m.text-gradient;
    }

    .hero__name--accent {
      font-size: clamp(1.6rem, 4vw, 2.4rem);
      font-weight: 400;
      font-style: italic;
      color: rgba(241, 241, 241, 0.45);
      line-height: 1.3;
    }
  }

  .hero__title {
    color: v.$on-surface-variant;
    font-size: 1.05rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    max-width: 28rem;
    text-align: center;
    line-height: 1.6;
    margin-top: 0.5rem;
  }

  .hero__contact {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 3rem;
    padding: 0 2rem;
    margin-top: 0.5rem;
    border-radius: 9999px;
    outline: none;
    border: 0.125rem solid transparent;
    cursor: pointer;
    background:
      linear-gradient(v.$surface-0, v.$surface-0) padding-box,
      conic-gradient(
          from var(--contact-angle, 0deg),
          v.$surface-0 0turn,
          v.$pink 0.25turn,
          v.$orange 0.45turn,
          v.$pink 0.65turn,
          v.$surface-0 0.85turn,
          v.$surface-0 1turn
        )
        border-box;
    animation: contact-spin 4s linear infinite;
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.25);
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;

    .hero__contact-glow {
      position: absolute;
      inset: -0.125rem;
      border-radius: inherit;
      background: radial-gradient(
        60% 80% at 50% 120%,
        rgba(v.$pink, 0.2),
        rgba(v.$orange, 0.15),
        transparent 70%
      );
      filter: blur(0.75rem);
      z-index: 0;
      pointer-events: none;
    }

    .hero__contact-inner {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .hero__contact-icon {
      width: 1rem;
      height: 1rem;
      color: v.$pink;
    }

    .hero__contact-label {
      font-size: 0.9rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      @include m.text-gradient;
      filter: brightness(1.3);
    }

    &:hover {
      transform: translateY(-0.125rem);
      animation-duration: 1.5s;
      box-shadow:
        0 0.75rem 2rem rgba(0, 0, 0, 0.35),
        0 0 1.5rem rgba(v.$pink, 0.15);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .hero__scroll {
    position: absolute;
    bottom: 3rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    pointer-events: none;
    opacity: 0.5;
  }

  .hero__scroll-mouse {
    position: relative;
    width: 1.5rem;
    height: 2.4rem;
    border: 0.125rem solid v.$on-surface-variant;
    border-radius: 1rem;
  }

  .hero__scroll-wheel {
    position: absolute;
    top: 0.45rem;
    left: 50%;
    width: 0.2rem;
    height: 0.5rem;
    border-radius: 0.1rem;
    background: v.$gradient-pink-orange;
    transform-origin: top;
    animation: scroll-wheel 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
  }

  .hero__scroll-chevrons {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .hero__scroll-chevron {
    width: 0.5rem;
    height: 0.5rem;
    margin-top: -0.15rem;
    border-right: 0.125rem solid v.$pink;
    border-bottom: 0.125rem solid v.$orange;
    animation: scroll-chevron 1.8s ease-in-out infinite;

    &:nth-child(2) {
      animation-delay: 0.2s;
    }
  }

  @media (max-width: 40rem) {
    padding-bottom: 7rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__contact {
    animation: none;
  }
  .hero__scroll-wheel,
  .hero__scroll-chevron {
    animation: none;
  }

  .hero__scroll-chevron {
    opacity: 1;
    transform: rotate(45deg);
  }
}
</style>
