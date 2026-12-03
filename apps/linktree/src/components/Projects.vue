<script setup lang="ts">
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";

import ProjectChapter from "@/components/ProjectChapter.vue";
import ProjectScreens from "@/components/ProjectScreens.vue";
import Tooltip from "@/components/Tooltip.vue";
import { projects } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = useTemplateRef<HTMLElement>("root");
const active = ref(0);
const activeProject = computed(() => projects[active.value]);

const frameColors = computed(() => {
  const [c1, c2 = c1, c3 = c1] = activeProject.value?.colors.background ?? [];
  return { "--c1": c1, "--c2": c2, "--c3": c3 };
});

let mm: gsap.MatchMedia | undefined;
let motion = true;
let parallax: { x: gsap.QuickToFunc; y: gsap.QuickToFunc; depth: number }[] =
  [];

function bindParallax(slide: HTMLElement) {
  parallax = [...slide.querySelectorAll<HTMLElement>("[data-depth]")].map(
    (el) => ({
      depth: Number(el.dataset.depth),
      x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" }),
      y: gsap.quickTo(el, "yPercent", { duration: 0.6, ease: "power3.out" }),
    })
  );
}

function activate(i: number) {
  const slides = root.value?.querySelectorAll<HTMLElement>(".projects__slide");
  const prev = slides?.[active.value];
  const next = slides?.[i];
  if (i === active.value || !prev || !next) return;

  const dir = i > active.value ? 1 : -1;
  const d = motion ? 1 : 0;
  active.value = i;
  gsap.killTweensOf([prev, next]);
  gsap
    .timeline({ defaults: { ease: "power3.out", duration: 0.7 * d } })
    .set(next, { zIndex: 2, autoAlpha: 1 })
    .set(prev, { zIndex: 1 })
    .fromTo(
      next,
      { yPercent: 18 * dir, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1 }
    )
    .fromTo(
      next.querySelectorAll("[data-depth]"),
      { y: `${4.375 * dir}rem` },
      { y: 0, stagger: 0.05 * d },
      0
    )
    .to(prev, { yPercent: -10 * dir, autoAlpha: 0, duration: 0.5 * d }, 0);
  bindParallax(next);
}

function goTo(i: number) {
  root.value?.querySelectorAll(".projects__chapter")[i]?.scrollIntoView({
    behavior: motion ? "smooth" : "auto",
    block: "center",
  });
}

function revealEachTime(
  trigger: Element,
  start: string,
  tl: gsap.core.Timeline
) {
  ScrollTrigger.create({
    trigger,
    start,
    end: "bottom 15%",
    onEnter: () => tl.play(),
    onEnterBack: () => tl.play(),
  });
  ScrollTrigger.create({
    trigger,
    start: "top bottom",
    end: "bottom top",
    onLeave: () => tl.pause(0),
    onLeaveBack: () => tl.pause(0),
  });
}

function revealScreens(inline: Element) {
  revealEachTime(
    inline,
    "top 85%",
    gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(inline, { scale: 0.94, autoAlpha: 0, duration: 0.6 })
      .from(
        inline.querySelectorAll(".screens__layer"),
        {
          yPercent: 40,
          rotation: (i: number) => (i - 1) * 5,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.8,
        },
        0.1
      )
  );
}

function revealText(chapter: Element) {
  const text = chapter.querySelector(".chapter");
  const title = chapter.querySelector(".chapter__title");
  if (!text || !title) return;
  const split = SplitText.create(title, { type: "words,chars", mask: "words" });
  gsap.set(split.masks, { paddingBottom: "0.2em", marginBottom: "-0.2em" });
  revealEachTime(
    text,
    "top 80%",
    gsap
      .timeline({ paused: true })
      .from(split.chars, {
        yPercent: 130,
        stagger: 0.015,
        duration: 0.6,
        ease: "power3.out",
      })
      .from(
        chapter.querySelector(".chapter__logo"),
        {
          scale: 0.4,
          rotation: -25,
          autoAlpha: 0,
          duration: 0.7,
          ease: "back.out(1.8)",
        },
        0
      )
      .from(
        chapter.querySelectorAll(".chapter__reveal"),
        {
          y: "1.125rem",
          autoAlpha: 0,
          stagger: 0.07,
          duration: 0.5,
          ease: "power2.out",
        },
        0.2
      )
      .from(
        chapter.querySelectorAll(".chapter__stack li"),
        {
          y: "0.75rem",
          scale: 0.7,
          autoAlpha: 0,
          stagger: 0.04,
          duration: 0.45,
          ease: "back.out(2.2)",
        },
        "<0.15"
      )
  );
}

function followPointer(frame: HTMLElement) {
  const move = (e: PointerEvent) => {
    const r = frame.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const dy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    parallax.forEach((l) => (l.x(dx * l.depth), l.y(dy * l.depth)));
  };
  const reset = () => parallax.forEach((l) => (l.x(0), l.y(0)));
  frame.addEventListener("pointermove", move);
  frame.addEventListener("pointerleave", reset);
  return () => {
    frame.removeEventListener("pointermove", move);
    frame.removeEventListener("pointerleave", reset);
  };
}

onMounted(() => {
  const el = root.value;
  if (!el) return;
  const chapters = gsap.utils.toArray<HTMLElement>(".projects__chapter", el);
  const slides = el.querySelectorAll<HTMLElement>(".projects__slide");
  const frame = el.querySelector<HTMLElement>(".projects__frame");
  mm = gsap.matchMedia();

  mm.add(
    {
      desktop: "(min-width: 64rem)",
      animate: "(prefers-reduced-motion: no-preference)",
      hover: "(hover: hover) and (pointer: fine)",
    },
    ({ conditions }) => {
      const { desktop, animate, hover } = conditions ?? {};
      motion = Boolean(animate);

      if (desktop) {
        const current = slides[active.value];
        gsap.set(slides, { autoAlpha: 0 });
        if (current) gsap.set(current, { autoAlpha: 1, zIndex: 2 });
        chapters.forEach((chapter, i) =>
          ScrollTrigger.create({
            trigger: chapter,
            start: "top 70%",
            end: "bottom 70%",
            onToggle: (self) => self.isActive && activate(i),
          })
        );
        if (motion && hover && frame && current) bindParallax(current);
      }

      if (motion) {
        for (const chapter of chapters) {
          const inline = chapter.querySelector(".projects__inline");
          if (!desktop && inline) revealScreens(inline);
          revealText(chapter);
        }
      }

      if (desktop && motion && hover && frame) return followPointer(frame);
    }
  );
});

onBeforeUnmount(() => mm?.revert());
</script>

<template>
  <section ref="root" class="projects">
    <h2 class="projects__label">{{ $t("projects.title") }}</h2>

    <div class="projects__stage">
      <div class="projects__chapters">
        <article
          v-for="(project, i) in projects"
          :key="project.key"
          class="projects__chapter"
          :class="{ 'projects__chapter--active': active === i }"
        >
          <div class="projects__inline">
            <ProjectScreens :project />
          </div>
          <ProjectChapter :project />
        </article>
      </div>

      <div class="projects__visual">
        <div
          class="projects__halo"
          :style="{ '--halo': activeProject?.colors.primary }"
          aria-hidden="true"
        ></div>
        <div class="projects__frame" :style="frameColors">
          <div
            v-for="project in projects"
            :key="project.key"
            class="projects__slide"
          >
            <ProjectScreens :project />
          </div>
        </div>
        <nav class="projects__dots" :aria-label="$t('projects.nav')">
          <Tooltip
            v-for="(project, i) in projects"
            :key="project.key"
            :text="$t(`projects.items.${project.key}.title`)"
          >
            <button
              type="button"
              class="projects__dot"
              :class="{ 'projects__dot--active': active === i }"
              :style="{ '--dot': project.colors.primary }"
              :aria-label="$t(`projects.items.${project.key}.title`)"
              :aria-current="active === i"
              @click="goTo(i)"
            ></button>
          </Tooltip>
        </nav>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@property --halo {
  syntax: "<color>";
  inherits: false;
  initial-value: transparent;
}
@property --c1 {
  syntax: "<color>";
  inherits: false;
  initial-value: transparent;
}
@property --c2 {
  syntax: "<color>";
  inherits: false;
  initial-value: transparent;
}
@property --c3 {
  syntax: "<color>";
  inherits: false;
  initial-value: transparent;
}

.projects {
  width: 100%;
  max-width: 82rem;
  margin: 0 auto;
  padding-bottom: v.$section-gap;
  @include m.section-padding;

  .projects__label {
    margin-bottom: clamp(2.5rem, 8vh, 4.5rem);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-align: center;
    text-transform: uppercase;
    color: v.$on-surface-muted;
  }

  .projects__stage {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(2rem, 4vw, 4rem);
  }

  .projects__chapter {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 100vh;
    padding: 2rem 0;
    opacity: 0.35;
    scroll-snap-align: center;
    scroll-snap-stop: always;
    transition: opacity 0.5s ease;

    &--active {
      opacity: 1;
    }
  }

  .projects__inline {
    display: none;
  }

  .projects__visual {
    position: sticky;
    top: 11vh;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-self: start;
    height: 78vh;
  }

  .projects__halo {
    position: absolute;
    inset: -15% -10%;
    z-index: -1;
    pointer-events: none;
    background: radial-gradient(
      50% 50% at 50% 45%,
      color-mix(in oklab, var(--halo) 18%, transparent),
      transparent 70%
    );
    transition: --halo 0.8s ease;
  }

  .projects__frame {
    position: relative;
    flex: 1;
    overflow: hidden;
    border-radius: 1rem;
    background:
      radial-gradient(
        60% 70% at 85% 10%,
        color-mix(in oklab, var(--c1) 38%, transparent),
        transparent 70%
      ),
      radial-gradient(
        60% 70% at 10% 90%,
        color-mix(in oklab, var(--c2) 38%, transparent),
        transparent 70%
      ),
      radial-gradient(
        60% 70% at 15% 15%,
        color-mix(in oklab, var(--c3) 38%, transparent),
        transparent 70%
      ),
      v.$surface-1;
    transition:
      --c1 0.9s ease,
      --c2 0.9s ease,
      --c3 0.9s ease;

    :deep(.screens__bg) {
      display: none;
    }
  }

  .projects__slide {
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: 1rem;
  }

  .projects__dots {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }

  .projects__dot {
    position: relative;
    width: 2.25rem;
    height: 1.5rem;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;

    &::after {
      content: "";
      position: absolute;
      inset: 50% 0.4rem auto;
      height: 0.2rem;
      border-radius: 1rem;
      background: v.$surface-3;
      transition: background 0.3s ease;
    }

    &--active::after {
      background: var(--dot);
    }

    &:focus-visible {
      border-radius: 0.4rem;
      outline: 0.125rem solid var(--dot);
    }
  }

  @include m.mobile {
    .projects__stage {
      grid-template-columns: 1fr;
    }

    .projects__visual {
      display: none;
    }

    .projects__chapter {
      gap: 1.25rem;
      min-height: 0;
      padding: 1.5rem 0 2.5rem;
      border-bottom: 0.0625rem solid v.$surface-2;
      opacity: 1;

      &:last-child {
        border-bottom: 0;
      }
    }

    .projects__inline {
      position: relative;
      display: block;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      border-radius: 1rem;

      @media (min-width: 40rem) {
        aspect-ratio: 16 / 10;
      }
    }
  }
}
</style>
