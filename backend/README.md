# Job Tracker (Angular 22 in 90 minutes)

This is the demo app for the Angular 22 crash course. You build it during the video, one Part at a time.

## What you will build

Job Tracker is a small app that keeps track of the jobs you applied for. It shows a list of applications
with a count for each status, lets you filter and search the list, opens a detail page for each
application, lets you change an application's status, and has a form with validation to add a new
application. The data lives in a local `db.json` file that json-server serves as a REST API.

It uses Angular 22.3 with signals, Signal Forms, `httpResource` and the router, styled with Tailwind CSS
and daisyUI.

## Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`. This is the range that Angular 22.3 supports. Check your
  version with `node --version`.
- npm, which comes with Node.js.
- Git.
- A code editor. VS Code works well.

## Getting started

```bash
git clone <repository url>
cd angular-22-in-90
git switch start
npm install
npm start
```

`npm start` runs two things at once: the API (json-server) on http://localhost:3000 and the Angular
dev server on http://localhost:4200. Open http://localhost:4200 in your browser. Press `Ctrl+C` in the
terminal to stop both.

The `start` branch is where the video begins. You add the code yourself as you follow along.

## Course Parts and tags

Each Part of the video ends with a Git tag. The tag holds the finished code for that Part.

- `part-1`: Scaffold. A new Angular 22.3 app with Tailwind CSS, daisyUI and json-server set up.
- `part-2`: Components and templates. The list of applications rendered from seed data.
- `part-3`: Signals. Status filters, a count for each status, and a highlighted card.
- `part-4`: Component communication. The job card, search box and stats bar become their own components.
- `part-5`: Routing. A detail page for each application and an add page, both loaded lazily.
- `part-6`: Services and data. Applications are loaded and updated through the API with `httpResource`.
- `part-7`: Signal Forms. The add application form with validation.

## Catching up

If you fall behind or something breaks, you have two ways to catch up. They are alternatives: pick one.

With Git, run this from the repository root, on your own branch (replace `3` with the Part you want):

```bash
git restore --source=part-3 -- src
```

It replaces the `src` folder with the finished state of Part 3 and keeps you on your branch, with
`snippets/` still there. Your own changes in `src` are overwritten, so commit first if you want to keep
them. A new file you created yourself under `src` that the Part does not have stays where it is.

Or ask an AI coding agent in this repository to "run step N", where N is the Part number. This works in
Claude Code, Gemini CLI and Antigravity. In Gemini CLI you can also type `/run-step N`. Step N writes the
code of Part N exactly as it is at the tag `part-N`. Steps build on each other: step 1 checks your setup,
steps 2 to 7 add the code. If you ask for a later step, the agent applies the earlier ones first. Before it
replaces any file you changed, it lists those files and waits for you to confirm. The steps are in
`.video-steps/`.

To just look at a finished Part, `git checkout part-3` works too. That checkout has no `.video-steps/` or
`snippets/` folder, so switch back to your branch before you keep building.

The blocks the video pastes instead of typing are in `snippets/`. `snippets/README.md` says where each one
goes.

## Running the tests

```bash
npm test
```

This runs the unit tests with Vitest and keeps watching for changes. Press `q` to quit.

The unit tests live on `main` and in the Part tags, and arrive on your branch when you use the restore
command or "run step N". Step 2 adds the first ones. Until then, on `start`, `npm test` stops with "No tests
found", which is expected.

```bash
npm run e2e
```

This runs the end-to-end tests with Playwright. They are meant for the finished app, so run them on `main`
or after step 7. It starts the app with `npm start`, walks through the
course flow in Chromium, and restores `db.json` afterwards. Stop any running `npm start` first, because
the test needs ports 3000 and 4200. The first time, install the browser with
`npx playwright install chromium`.
