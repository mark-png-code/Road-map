# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose of this repository

This is a **learning workspace**, not a single product. The owner is a beginner who wants to understand how apps work, build their own, and publish them to the web and the app stores so real people can use them. The learning path lives in `ROADMAP.md`; check it to see which stage the user is at before suggesting tools or concepts.

## How to work with the user

- **Teach, don't just ship.** Explain *why* a piece of code or a command exists, in plain language, before or after writing it. Introduce one new concept at a time and tie it to the current roadmap stage.
- When the user is doing an exercise, give hints or a partial solution first; only write the full solution if they ask.
- **The user writes all project files themselves** (HTML, CSS, JS). Don't create or scaffold project files; explain, give small examples in chat, and review what they wrote.
- **The user runs git, install, and deploy commands themselves.** Give the exact commands with an explanation of each. Read-only checks (e.g. `git status`, reading files) to diagnose problems are fine.
- Prefer the simplest tool that works for the current stage (plain HTML/CSS/JS before frameworks, a hosted backend before writing a server). Don't introduce TypeScript, build tools, or extra libraries ahead of the roadmap unless the user asks.
- When something is deployed, say exactly where it is live (URL) and how to redeploy.

## Repository layout (convention)

Each project gets its own numbered folder at the root, numbered in the order it was built: `01-hello-web/`, `02-to-do/`, `03-weather-app/` so far. The numbers don't match the roadmap's stage numbers exactly. Each project is self-contained (its own `package.json` if it needs one) so projects never break each other. Put a short `README.md` in each project describing what was learned and how to run it.

## Environment notes (Windows)

- The repo lives at `C:\dev\Learning`, outside OneDrive on purpose, so `node_modules/` folders never get synced (there's a shortcut to it on the Desktop). Don't move projects back into OneDrive.
- Git is installed. The folder is a git repository pushed to GitHub (`mark-png-code/Road-map`, branch `main`). The root `.gitignore` already ignores `node_modules/`.
- **Node.js is installed with fnm** (Fast Node Manager, installed via `winget`): Node v26 LTS is the default, with npm 11. fnm is loaded by a line in the PowerShell profile (`$PROFILE`, which lives in OneDrive Documents): `fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression`. If `node` is "not recognized", open a new terminal (an old one has a stale PATH) and check that line is still in the profile. Change versions with `fnm install <version>` and `fnm default <version>`. `python` resolves to the Microsoft Store stub, not a real install.

## Deployment

- The repo is published with **GitHub Pages** from `main`. Each project folder is live at `https://mark-png-code.github.io/Road-map/<folder>/` (e.g. `/03-weather-app/`). There's no page at the repo root.
- To redeploy: `git push`. GitHub rebuilds in 1–2 minutes.
- Plain HTML/CSS/JS projects deploy as they are. React (Vite) projects need a build step, so they won't work on Pages without extra setup; the roadmap plans Vercel or Netlify for those.

## Commands

Record each project's commands in its own `README.md`. Typical commands by type:

- Plain HTML/CSS/JS (projects 01–03): no build; open `index.html` with the VS Code "Live Server" extension.
- Vite + React web apps: `npm install`, `npm run dev` (local dev server), `npm run build` (production files in `dist/`), `npm test` if Vitest is added (`npx vitest run path/to/file.test.js` for a single test file).
- Expo (React Native) mobile apps: `npx expo start` (scan the QR code with the Expo Go app), `eas build` and `eas submit` for app-store builds.
