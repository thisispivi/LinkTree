# Coding Guidelines

The standard for every change, by a person or an agent. `AGENTS.md` holds the
workflow and the quality gate; this file holds how the code is written.
Existing code that breaks a rule is a bug to fix, not a precedent to follow.

Rules marked **(lint)**, **(types)**, or **(knip)** fail the quality gate when
broken. The rest are checked in review.

## Principles

- Write the least code that fully solves the task. Reach for a platform
  feature first (CSS, HTML, the browser), then an installed dependency, then
  new code. Add a dependency only when it removes more code than it adds.
- No speculative options, props, or helpers. Build what the page uses today.
- Delete code the moment it stops being used. **(knip)**
- No comments in code. Names and small functions carry the meaning; the why
  goes in the commit message or the pull request.
- Keep functions short and flat. If a function seems to need a comment, split
  it into named functions instead.

## Project layout

```text
src/
├── assets/      SVG icons and flags, exported from assets/index.ts
├── components/  atoms → molecules → organisms → templates → pages
├── data/        projects.ts and links.ts: what the page shows
├── i18n/        en.json, it.json, and the vue-i18n setup
├── styles/      variables.scss (tokens), mixins.scss, global.scss
└── main.ts      mounts the Home page
```

There is one page, so there is no router.

## Atomic design

Each layer may import only from the layers below it.

| Layer     | Holds                                     | May read `src/data`? | Example            |
| --------- | ----------------------------------------- | -------------------- | ------------------ |
| atoms     | One element and its styles, no logic      | No, types only       | `IconLink`, `Pill` |
| molecules | A few atoms working together              | No, types only       | `SocialLinks`      |
| organisms | A page section, including its animations  | Yes                  | `Projects`         |
| templates | Page layout, with slots for the sections  | No                   | `Base`             |
| pages     | Puts organisms into a template, no styles | No                   | `Home`             |

- Atoms and molecules get everything through props and slots. They never
  import data, so they can be reused with any content.
- A component lives in `<layer>/<Name>/<Name>.vue`, one component per folder,
  and is exported from `<layer>/index.ts` as
  `export { default as Name } from "./Name/Name.vue";`.
- Duplicated components are a design smell. Six buttons that differ only by
  icon and URL are one atom fed from a data list.

## Components

- `<script setup lang="ts">`, then `<template>`, then
  `<style lang="scss" scoped>`, in that order. **(lint)**
- Props, emits, and slots are typed: `defineProps<{ ... }>()`,
  `defineEmits<{ ... }>()`, `defineSlots<{ ... }>()`. **(lint)**
- Template refs use `useTemplateRef`. Unused props and refs fail. **(lint)**
- Use the same-name shorthand (`:href` for `:href="href"`). **(lint)**
- Every `<button>` has an explicit `type`. **(lint)**
- Links are `<a href>`, never a button that calls `window.open`.

## TypeScript

- Strict mode with `noUncheckedIndexedAccess`. No `any`, no non-null `!`, no
  enums. **(lint, types)**
- Import through the `@/` alias, never with `../`. **(lint)**
- Imports and exports are sorted by `simple-import-sort`. **(lint)**
- Type data in `src/data/` against the i18n schema (`keyof typeof en...`) so a
  project or link without a translation fails to compile. **(types)**

## i18n

- Every visible string, `aria-label`, and `alt` goes through `$t`. Only
  proper names, brand names, and separators may be raw text. **(lint)**
- Messages live in `src/i18n/en.json` and `src/i18n/it.json`. Add, rename, or
  remove a key in both files in the same change. **(types)**
- A key used in code must exist **(lint)**, and a key nothing uses must be
  deleted **(lint)**. Dynamic keys are allowed only under `projects.items`,
  `categories`, and `socials`, which mirror `src/data`.
- Keys are camelCase and grouped by section: `hero`, `socials`, `language`,
  `backToTop`, `projects`, `categories`.
- Switch language only with `setLocale`, which also updates `<html lang>` and
  remembers the choice.

## Styles

- Scoped SCSS with BEM classes named after the component (`.icon-link`,
  `.icon-link__label`, `.icon-link--active`). **(lint for scoped)**
- `v` (tokens) and `m` (mixins) are injected into every SCSS block by
  `vite.config.ts`. Do not `@use` them again.
- Colors, gradients, shadows, and breakpoints come from `variables.scss`.
  Never write a hex, `rgb()`, or `white` in a component style; use a token, or
  `rgba(v.$token, alpha)` for transparency. Colors that are content (project
  brand colors) live in `src/data/`. The one exception is the canvas in
  `BubbleBackground`, which cannot read SCSS tokens.
- Sizes use `rem`, never `px`: in CSS, media queries, `sizes` attributes, and
  GSAP values (`y: "1rem"`, `blur(0.5rem)`). **(lint for styles)** The only
  pixel math left is the canvas in `BubbleBackground` and the pointer
  parallax, which work in screen pixels by nature.
- Use `m.desktop` and `m.mobile` instead of writing the breakpoint.
- Prefer CSS over JavaScript for motion: transitions, keyframes, and
  `@starting-style` before GSAP.

## Motion and accessibility

- Every animation, CSS or GSAP, respects `prefers-reduced-motion`.
- GSAP code runs inside `gsap.context()` or `gsap.matchMedia()` and is reverted
  in `onBeforeUnmount`.
- Interactive elements are reachable by keyboard and show a visible
  `:focus-visible` outline. Icon-only controls have an `aria-label`.
  **(lint, partly)**
- External links use `target="_blank" rel="noopener noreferrer"`.
- Decorative SVGs and images get `aria-hidden="true"` or `alt=""`.
- Prefer native behavior over custom code: `popover` for menus, `<a>` for
  navigation, `<button>` for actions.

## Tooling

ESLint (with the Vue, TypeScript, vue-i18n, and vuejs-accessibility plugins),
Stylelint (no `px`, no hex or named colors outside `variables.scss`), Prettier,
`vue-tsc`, and Knip enforce the rules marked above. Knip must report
nothing. Do not disable a rule inline; fix the code or change the rule here
and in `eslint.config.mjs` in the same pull request.
