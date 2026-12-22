# Agent instructions

Read [CODING_GUIDELINES.md](./CODING_GUIDELINES.md) completely before editing
code. It is the canonical coding standard for this repository and applies to
every file in the change. Existing deviations are not precedent for new code.

This file holds the workflow rules. `CLAUDE.md` and
`.github/copilot-instructions.md` are thin adapters that point here; do not
copy rules into them.

## Repository layout

- `apps/linktree/` is the Vue 3 app. Run `pnpm` commands from the repository root.
- `apps/linktree/src/components/` holds one flat `.vue` file per component;
  `src/App.vue` is the page.
- `apps/linktree/src/data/` holds the links (`links.ts`) and projects
  (`projects.ts`) shown on the page.
- `apps/linktree/src/i18n/` holds `en.json` and `it.json`.
- `logos/` holds exported brand images (the PSD sources are kept out of git);
  `resume/` the PDFs linked from the page.

## Required verification

From the repository root, every change must pass:

```bash
pnpm lint && pnpm knip && pnpm build && pnpm test:e2e && pnpm audit --audit-level=moderate
```

`pnpm lint` runs ESLint, Stylelint, and Prettier, `pnpm build` runs `vue-tsc` first. Fix
what they report; never silence a rule inline or skip the hook.

A change the page can show (markup, styles, animation, copy) is not done until
you have looked at it in a browser at desktop and mobile widths, in English and
Italian, and the console has no errors.

New UI follows the page's own style (the tokens in
`apps/linktree/src/styles/variables.scss`) unless the task says otherwise.
A design borrowed from another project lends its layout, not its look.

## Common tasks

- **Add a project**: an entry in `src/data/projects.ts`, its logo and screens
  (each with a `-sm` half-width copy) in `public/projects/<Name>/`, and
  `projects.items.<key>` in both locale files. The types fail until all three
  exist.
- **Add a social link**: an entry in `src/data/links.ts`, its icon in
  `src/assets/icons/` exported from `src/assets/index.ts`, and
  `socials.<key>` in both locale files.
- **Add a string**: the key in `en.json` and `it.json` in the same change.
- **Update dependencies**: `pnpm update:packages` from the root, `pnpm install`, then the
  full verification. TypeScript stays on its current major until
  typescript-eslint supports the next one.

## Versioning and releases

`apps/linktree/package.json` holds the version, and it is what triggers a release. When
CI passes on `main` and that version has no tag yet, the Release workflow tags
it, publishes the GitHub release with generated notes, and deploys the site to GitHub Pages at <https://linktree.pivi.dev/>. Nobody
releases by hand, and nothing is committed back to `main`.

Every change that reaches `main` bumps the version in the same pull request,
following [Semantic Versioning](https://semver.org/):

| Bump  | When                                                                           | Commit type                                  |
| ----- | ------------------------------------------------------------------------------ | -------------------------------------------- |
| major | Breaking: removed or renamed behavior, config, API, or data users must migrate | `feat!:` or a `BREAKING CHANGE:` footer      |
| minor | A new user-visible feature                                                     | `feat:`                                      |
| patch | A fix, performance work, refactor, or dependency update                        | `fix:`, `perf:`, `refactor:`, `chore(deps):` |
| none  | Docs, tests, CI, or agent configuration only                                   | `docs:`, `test:`, `ci:`, `chore:`            |

- Compare against the last tag (`git describe --tags --abbrev=0`) and pick
  the highest bump the change needs. Bump once per pull request.
- The footer shows the author, the version, and the credits, and links to
  that release and the repository.
- Never create tags, GitHub releases, or changelog entries yourself.
- The pull request title is the release note. The "Version bump" check fails
  when code changes without a bump, unless the title type is `docs`, `test`,
  `ci`, `style`, `build`, or `chore` (but not `chore(deps)`).

## Commits and pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org/). Name
  branches `<type>/<short-description>`.
- The repository owner is the only author. Never add `Co-Authored-By`
  trailers, "Generated with" lines, or any other attribution to commits or pull
  requests.
- Do not bypass git hooks or CI checks.

## Security

Dependabot alerts and security updates are on. To triage and fix them, use the
`fix-vulnerabilities` skill in `.claude/skills/fix-vulnerabilities/`.
