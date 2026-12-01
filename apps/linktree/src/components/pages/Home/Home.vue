<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

import { projects } from "../../../data/projects";
import { BubbleBackground } from "../../atoms";
import { Base } from "../../templates";

const home = ref<HTMLElement | null>(null);

const THRESHOLD = 150;
const desktop = window.matchMedia("(min-width: 1024px)");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

let travel = 0;
let locked = false;
let heading: number | null = null;
let travelTimer: number | undefined;
let lockTimer: number | undefined;

const snapTargets = () =>
  [...home.value!.querySelectorAll<HTMLElement>("*")].filter(
    (el) => getComputedStyle(el).scrollSnapAlign !== "none"
  );

function step(dir: number) {
  const targets = snapTargets();
  const mid = window.innerHeight / 2;
  const centre = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return Math.abs(r.top + r.height / 2 - mid);
  };
  const from =
    heading ??
    targets.reduce(
      (best, el, i) => (centre(el) < centre(targets[best]) ? i : best),
      0
    );
  const to = from + dir;
  if (to < 0 || to >= targets.length) return;
  heading = to;
  const block = getComputedStyle(targets[to]).scrollSnapAlign.split(" ")[0] as
    "start" | "center" | "end";
  targets[to].scrollIntoView({
    behavior: reduce.matches ? "auto" : "smooth",
    block,
  });
}

function onWheel(e: WheelEvent) {
  if (!desktop.matches || e.ctrlKey) return;
  e.preventDefault();

  clearTimeout(travelTimer);
  travelTimer = window.setTimeout(() => (travel = 0), 400);
  clearTimeout(lockTimer);
  lockTimer = window.setTimeout(() => (locked = false), 250);
  if (locked) return;

  travel += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  if (Math.abs(travel) < THRESHOLD) return;
  locked = true;
  step(Math.sign(travel));
  travel = 0;
}

const onScrollEnd = () => (heading = null);

onMounted(() => {
  home.value!.addEventListener("wheel", onWheel, { passive: false });
  home.value!.addEventListener("scrollend", onScrollEnd);
});

onBeforeUnmount(() => {
  home.value?.removeEventListener("wheel", onWheel);
  home.value?.removeEventListener("scrollend", onScrollEnd);
  clearTimeout(travelTimer);
  clearTimeout(lockTimer);
});
</script>

<template>
  <div ref="home" class="home">
    <BubbleBackground />

    <div class="content">
      <Base :projects="projects" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../../styles/variables.scss" as v;

.home {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  background: v.$backgroundGradient;
  color: v.$fontColor;
  isolation: isolate;
  scrollbar-width: none;

  @media (min-width: 1024px) {
    scroll-snap-type: y mandatory;
  }

  &::-webkit-scrollbar {
    display: none;
  }

  .content {
    position: relative;
    z-index: 1;
  }
}
</style>
