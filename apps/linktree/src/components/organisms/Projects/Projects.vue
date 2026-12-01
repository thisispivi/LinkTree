<script setup lang="ts">
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

import { Projects } from "../../../data/projects";
import { ProjectChapter, ProjectScreens } from "../../molecules";

const { projects } = defineProps({
  projects: { type: Array as () => Projects, required: true },
});

gsap.registerPlugin(ScrollTrigger, SplitText);

const SCROLLER = ".home";
const root = ref<HTMLElement | null>(null);
const active = ref(0);

const frameColors = computed(() => {
  const bg = projects[active.value].colors.background;
  return Object.fromEntries(
    [0, 1, 2].map((i) => [`--c${i + 1}`, bg[i] ?? bg[0]])
  );
});
let mm: gsap.MatchMedia | null = null;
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
  if (i === active.value || !root.value) return;
  const slides = root.value.querySelectorAll<HTMLElement>(".projects__slide");
  const prev = slides[active.value];
  const next = slides[i];
  const dir = i > active.value ? 1 : -1;
  active.value = i;
  const d = motion ? 1 : 0;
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
      { y: 70 * dir },
      { y: 0, stagger: 0.05 * d },
      0
    )
    .to(prev, { yPercent: -10 * dir, autoAlpha: 0, duration: 0.5 * d }, 0);
  bindParallax(next);
}

function goTo(i: number) {
  root.value?.querySelectorAll(".projects__chapter")[i].scrollIntoView({
    behavior: motion ? "smooth" : "auto",
    block: "center",
  });
}

onMounted(() => {
  const el = root.value!;
  const chapters = gsap.utils.toArray<HTMLElement>(".projects__chapter", el);
  mm = gsap.matchMedia();

  mm.add(
    {
      desktop: "(min-width: 1024px)",
      mobile: "(max-width: 1023px)",
      reduce: "(prefers-reduced-motion: reduce)",
      hover: "(hover: hover) and (pointer: fine)",
    },
    (ctx) => {
      const { desktop, mobile, reduce, hover } = ctx.conditions!;
      motion = !reduce;
      const cleanups: (() => void)[] = [];

      if (desktop) {
        const slides = el.querySelectorAll<HTMLElement>(".projects__slide");
        gsap.set(slides, { autoAlpha: 0 });
        gsap.set(slides[active.value], { autoAlpha: 1, zIndex: 2 });
        chapters.forEach((ch, i) =>
          ScrollTrigger.create({
            trigger: ch,
            scroller: SCROLLER,
            start: "top 70%",
            end: "bottom 70%",
            onToggle: (self) => self.isActive && activate(i),
          })
        );

        if (motion && hover) {
          const frame = el.querySelector<HTMLElement>(".projects__frame")!;
          bindParallax(slides[active.value]);
          const move = (e: PointerEvent) => {
            const r = frame.getBoundingClientRect();
            const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
            const dy = ((e.clientY - r.top) / r.height - 0.5) * 2;
            parallax.forEach((l) => (l.x(dx * l.depth), l.y(dy * l.depth)));
          };
          const reset = () => parallax.forEach((l) => (l.x(0), l.y(0)));
          frame.addEventListener("pointermove", move);
          frame.addEventListener("pointerleave", reset);
          cleanups.push(() => {
            frame.removeEventListener("pointermove", move);
            frame.removeEventListener("pointerleave", reset);
          });
        }
      }

      const revealEachTime = (
        trigger: Element,
        start: string,
        build: () => gsap.core.Timeline
      ) => {
        let tl = build();
        const reset = () => {
          tl.progress(1).kill();
          ctx.add(() => (tl = build()));
        };
        const play = () => tl.play();
        ScrollTrigger.create({
          trigger,
          scroller: SCROLLER,
          start,
          end: "bottom 15%",
          onEnter: play,
          onEnterBack: play,
        });
        ScrollTrigger.create({
          trigger,
          scroller: SCROLLER,
          start: "top bottom",
          end: "bottom top",
          onLeave: reset,
          onLeaveBack: reset,
        });
      };

      if (mobile && motion) {
        chapters.forEach((ch) => {
          const inline = ch.querySelector<HTMLElement>(".projects__inline")!;
          revealEachTime(inline, "top 85%", () =>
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
        });
      }

      if (motion)
        chapters.forEach((ch) => {
          const title = ch.querySelector(".chapter__title")!;
          const reveals = ch.querySelectorAll(".chapter__reveal");
          revealEachTime(ch.querySelector(".chapter")!, "top 80%", () => {
            const split = SplitText.create(title, {
              type: "words,chars",
              mask: "words",
            });
            return gsap
              .timeline({
                paused: true,
                onComplete: () => split.revert(),
              })
              .from(split.chars, {
                yPercent: 110,
                stagger: 0.015,
                duration: 0.6,
                ease: "power3.out",
              })
              .fromTo(
                reveals,
                { y: 18, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  stagger: 0.07,
                  duration: 0.5,
                  ease: "power2.out",
                },
                "-=0.4"
              );
          });
        });
      return () => cleanups.forEach((c) => c());
    }
  );
});

onBeforeUnmount(() => mm?.revert());
</script>

<template>
  <section ref="root" class="projects">
    <h2 class="projects__label">{{ $t("projects.sectionTitle") }}</h2>

    <div class="projects__stage">
      <div class="projects__chapters">
        <article
          v-for="(project, i) in projects"
          :key="project.key"
          class="projects__chapter"
          :class="{ 'projects__chapter--active': active === i }"
        >
          <div class="projects__inline">
            <ProjectScreens :project="project" />
          </div>
          <ProjectChapter :project="project" />
        </article>
      </div>

      <div class="projects__visual">
        <div
          class="projects__halo"
          :style="{ '--halo': projects[active].colors.primary }"
          aria-hidden="true"
        ></div>
        <div class="projects__frame" :style="frameColors">
          <div
            v-for="project in projects"
            :key="project.key"
            class="projects__slide"
          >
            <ProjectScreens :project="project" />
          </div>
        </div>
        <nav class="projects__dots" :aria-label="$t('projects.projectsNav')">
          <button
            v-for="(project, i) in projects"
            :key="project.key"
            class="projects__dot"
            :class="{ 'projects__dot--active': active === i }"
            :style="{ '--dot': project.colors.primary }"
            :aria-label="$t(`projects.${project.key}.title`)"
            :aria-current="active === i"
            @click="goTo(i)"
          ></button>
        </nav>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use "../../../styles/variables.scss" as v;
@use "../../../styles/mixins.scss" as m;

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
    color: v.$on-surface-muted;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    text-align: center;
    margin-bottom: clamp(2.5rem, 8vh, 4.5rem);
  }

  .projects__stage {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(2rem, 4vw, 4rem);
  }

  .projects__chapter {
    min-height: 100vh;
    scroll-snap-align: center;
    scroll-snap-stop: always;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 2rem 0;
    opacity: 0.35;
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
    height: 78vh;
    align-self: start;
    display: flex;
    flex-direction: column;
    gap: 1rem;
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
    border-radius: 1rem;
    overflow: hidden;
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
    border-radius: 1rem;
    overflow: hidden;
  }

  .projects__dots {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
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
      outline: 0.125rem solid var(--dot);
      border-radius: 0.4rem;
    }
  }
}

@media (max-width: 1023px) {
  .projects {
    .projects__stage {
      grid-template-columns: 1fr;
    }

    .projects__visual {
      display: none;
    }

    .projects__chapter {
      min-height: 0;
      gap: 1.25rem;
      padding: 1.5rem 0 2.5rem;
      opacity: 1;
      border-bottom: 0.0625rem solid v.$surface-2;

      &:last-child {
        border-bottom: 0;
      }
    }

    .projects__inline {
      display: block;
      position: relative;
      aspect-ratio: 4 / 3;
      border-radius: 1rem;
      overflow: hidden;
    }
  }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .projects .projects__inline {
    aspect-ratio: 16 / 10;
  }
}
</style>
