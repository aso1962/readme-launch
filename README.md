# ReadmeLaunch

[![Live Demo](https://img.shields.io/badge/demo-live-1f7a53?style=flat-square)](https://aso1962.github.io/readme-launch/)
[![License](https://img.shields.io/badge/license-MIT-c96b3b?style=flat-square)](./LICENSE)

Turn a rough project idea into a GitHub-ready launch kit.

ReadmeLaunch is a zero-dependency browser app that helps you shape a small project
for GitHub before you publish it. Paste an idea and it generates:

- repo name ideas
- a tagline and short description
- feature bullets
- starter issues
- a README draft
- a launch checklist
- a simple "starability" score with suggestions

![ReadmeLaunch preview](./assets/og-preview.svg)

## Live Demo

[Open ReadmeLaunch](https://aso1962.github.io/readme-launch/)

## Screenshots

![ReadmeLaunch full app](./assets/screenshots/app-full.svg)
![ReadmeLaunch results panel](./assets/screenshots/app-results.svg)

## Why this project

Small developer tools can earn their first stars when they are:

- easy to understand in 10 seconds
- easy to try without sign-up or setup
- easy to share with a screenshot or short post

ReadmeLaunch is built around that exact problem.

## Features

- Pure HTML, CSS, and JavaScript
- No build step
- Works offline
- Generates launch copy you can paste into GitHub
- Includes a Codex-friendly `AGENTS.md`
- Deploys cleanly to GitHub Pages

## Run locally

Open [index.html](./index.html) directly in a browser, or serve the folder:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/readme-launch/` if you serve from the workspace root,
or `http://localhost:4173/` if you serve from inside `readme-launch`.

## Best for

- indie hackers shipping tiny utilities
- developers posting weekend projects
- people who know what they built, but not how to frame it
- first-time open source authors who stall on the README

## Example output

Input:
`a tiny browser tool that turns a rough project idea into a README draft and launch checklist`

Output:
- repo names such as `readme-launch`
- a short repo description
- README starter copy
- first issues to open
- a tighter launch checklist

## Files

```text
readme-launch/
  AGENTS.md
  CONTRIBUTING.md
  LICENSE
  README.ja.md
  README.md
  app.js
  index.html
  scripts/
    render-screenshots.mjs
  styles.css
  .github/
    ISSUE_TEMPLATE/
      bug_report.md
      feature_request.md
    workflows/
      deploy-pages.yml
  assets/
    og-preview.svg
    screenshots/
      app-full.svg
      app-hero.svg
      app-results.svg
  docs/
    launch-copy.md
```

## How to publish this well

If you want a few early stars, do these before launch:

1. Add 2-3 screenshots or a short GIF.
2. Keep the repo description under 140 characters.
3. Use a simple custom demo URL if you deploy it.
4. Open 3 good first issues yourself.
5. Post the project with one concrete use case, not a generic announcement.

## Suggested GitHub description

`Turn a rough project idea into a GitHub-ready README, launch checklist, and first issues.`

## Publish Notes

- GitHub Pages deploys from `.github/workflows/deploy-pages.yml`
- launch-post drafts live in `docs/launch-copy.md`
- screenshot assets can be refreshed with `scripts/render-screenshots.mjs` on a machine where Playwright + Chrome rendering is available

## License

MIT
