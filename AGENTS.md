# AGENTS.md

## Purpose

ReadmeLaunch is a tiny static web app that helps people turn a rough idea into a
GitHub-ready launch kit.

## Tech rules

- Keep the project dependency-free.
- Use plain HTML, CSS, and JavaScript only.
- Do not add a build step unless explicitly requested.
- Preserve the current warm editorial visual direction.

## Editing guidance

- If you change generation logic in `app.js`, keep `README.md` aligned.
- Prefer small, understandable heuristics over complex abstractions.
- Keep copy practical and GitHub-focused.
- Avoid framework migrations.

## Local preview

Serve the directory with:

```bash
python3 -m http.server 4173
```

## Done definition

A change is complete when:

- the app still works as a static site
- output remains copy-paste friendly
- README examples still match the UI behavior
