<div align="center">
  <img alt="LinkTree banner" src="./logos/readme-banner.png" width="100%">
</div>

# [LinkTree](https://linktree.pivi.dev/)

A personal portfolio and link page built with Vue 3, TypeScript, and GSAP. It
has a dark theme with gradient accents, project cards that tilt in 3D under the
pointer, scroll-triggered animations, and English and Italian translations.

![Vue.js](https://img.shields.io/badge/vue.js-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D) ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![Vue I18n](https://img.shields.io/badge/vue_i18n-41B883.svg?style=for-the-badge&logo=vuedotjs&logoColor=white) ![GSAP](https://img.shields.io/badge/gsap-0AE448.svg?style=for-the-badge&logo=greensock&logoColor=black) ![Sass](https://img.shields.io/badge/sass-CC6699.svg?style=for-the-badge&logo=sass&logoColor=white) ![ESLint](https://img.shields.io/badge/eslint-4B3263.svg?style=for-the-badge&logo=eslint&logoColor=white) ![Prettier](https://img.shields.io/badge/prettier-F7B93E.svg?style=for-the-badge&logo=prettier&logoColor=black) ![Knip](https://img.shields.io/badge/knip-F56E0F.svg?style=for-the-badge) ![Husky](https://img.shields.io/badge/husky-42B983.svg?style=for-the-badge) ![pnpm](https://img.shields.io/badge/pnpm-%23F69220.svg?style=for-the-badge&logo=pnpm&logoColor=white) ![Node.js](https://img.shields.io/badge/node.js-6DA55F.svg?style=for-the-badge&logo=node.js&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/github_actions-2088FF.svg?style=for-the-badge&logo=githubactions&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/github_pages-222222.svg?style=for-the-badge&logo=github&logoColor=white)

The site is live at <https://linktree.pivi.dev/>.

## Screenshots

Taken from the live site.

![Landing page with profile and social links](./docs/screenshots/home.jpg)

## Tech Stack

- **Framework**: Vue 3 (Composition API and `<script setup>`).
- **Language**: TypeScript.
- **Styling**: SCSS with design tokens (variables and mixins).
- **Animations**: GSAP (ScrollTrigger, SplitText) and CSS.
- **Font**: Plus Jakarta Sans.
- **i18n**: vue-i18n (English and Italian).
- **Build and hosting**: Vite, pnpm, and GitHub Pages, deployed by GitHub Actions.
- **Quality**: ESLint (with vue-i18n and accessibility plugins), Stylelint, Prettier,
  vue-tsc, Knip, and Husky.

## Features

### Profile

- A profile photo, name, and job title at the top of the page.
- A Contact Me button that opens an email to the owner.

### Social links

- Links to the resume, GitHub, Instagram, LinkedIn, X, and YouTube, listed in
  `apps/linktree/src/data/links.ts`.
- The resume link opens the PDF from `resume/` in the current language.

### Project showcase

- A "Selected Work" section with one chapter per project defined in
  `apps/linktree/src/data/projects.ts`.
- On desktop the project screens sit in a sticky frame that changes as each
  chapter scrolls into view, and they follow the pointer. On mobile each
  chapter shows its own screens.
- Each chapter has a title, a description, category pills (Work, Projects, AI
  Generated, Deprecated), the tech stack, and links to the live site and the
  source.

### Language switch

- A flag dropdown in the top-right corner switches between English and Italian.
- The chosen language is saved in `localStorage` and restored on the next visit.

### Footer

- The copyright year and the owner's name.
- The app version, linked to its GitHub release, and a link to the repository.

## How it works

```mermaid
flowchart LR
    Projects["src/data/projects.ts"] --> App["Vue 3 app"]
    Locales["src/i18n locales"] --> App
    Resume["resume/ PDFs"] --> App
    App --> Build["Vite build"]
    Build --> Pages["GitHub Pages"]
```

1. Projects, translations, and the resume PDFs live in the repository. There
   is no backend or CMS.
2. Vite builds a static site from them.
3. When a new version reaches `main`, the Release workflow deploys the build to
   GitHub Pages.

## Getting Started

Requires Node.js and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/thisispivi/LinkTree.git
cd LinkTree
pnpm install
pnpm dev
```

### Commands

Run them from the repository root.

| Command                | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `pnpm dev`             | Starts the development server on this computer |
| `pnpm dev:lan`         | Also serves it to your network, with a QR code |
| `pnpm build`           | Type checks and builds the site                |
| `pnpm preview`         | Serves the production build                    |
| `pnpm lint`            | ESLint                                         |
| `pnpm lint:fix`        | Fixes lint errors                              |
| `pnpm knip`            | Finds unused files, exports, and packages      |
| `pnpm update:packages` | Updates dependencies with npm-check-updates    |

## Development checks

Run `pnpm lint`, `pnpm knip`, and `pnpm build` before pushing.

To update dependencies, run `pnpm update:packages`, review the changes, and then
run `pnpm install`. npm-check-updates is configured to leave TypeScript on its
current version.

## Deployment

When a new version reaches `main`, the Release workflow builds `apps/linktree/` and
deploys it to GitHub Pages at <https://linktree.pivi.dev/>. There is no manual
deploy step.

## Versioning and releases

Releases are automatic and follow [Semantic Versioning](https://semver.org/).
Every pull request that changes code bumps the version in
`apps/linktree/package.json`, as
[AGENTS.md](./AGENTS.md#versioning-and-releases) describes. When CI passes on
`main`, the Release workflow tags the new version, publishes the
[GitHub release](https://github.com/thisispivi/LinkTree/releases), and deploys
the site to GitHub Pages. Dependabot alerts and security updates are on; the
`fix-vulnerabilities` skill triages them.

## Documentation

| Document                                    | Covers                                               |
| ------------------------------------------- | ---------------------------------------------------- |
| [AGENTS.md](./AGENTS.md)                    | Workflow, quality gate, versioning, and commit rules |
| [Coding guidelines](./CODING_GUIDELINES.md) | How components, TypeScript, and styles are written   |

## Project Structure

```text
.
├── apps/
│   └── linktree/           # Vue 3 app
│       └── src/
│           ├── assets/     # SVG icons and flag images
│           ├── components/ # One .vue file per component
│           ├── data/       # Projects and links shown on the page
│           ├── i18n/       # en.json, it.json, and the vue-i18n setup
│           ├── styles/     # SCSS tokens, mixins, global styles
│           ├── App.vue     # The page
│           └── main.ts     # Mounts App
├── logos/                  # Brand assets
└── resume/                 # Resume PDFs (EN, IT) linked from the page
```

## Credits

Made by [Andrea Piras (Pivi)](https://linktree.pivi.dev/) · [GitHub](https://github.com/thisispivi)

- The font is [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans),
  bundled with the site from
  [Fontsource](https://fontsource.org/fonts/plus-jakarta-sans) under the
  [SIL Open Font License](https://openfontlicense.org/), so visitors never
  contact Google.
- Animations use [GSAP](https://gsap.com/) and its ScrollTrigger plugin, under
  the [GSAP standard license](https://gsap.com/standard-license/).
- GitHub, Instagram, LinkedIn, X, and YouTube logos are trademarks of
  their owners.
- The flag of Italy is from [Twemoji](https://github.com/jdecked/twemoji),
  under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- The external link icon is from [Lucide](https://lucide.dev/), under the
  [ISC License](https://lucide.dev/license).
- Project images are hosted on [Bunny CDN](https://bunny.net/).

## License

[MIT](./LICENSE)
