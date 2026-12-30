# Job Tracker: Angular 22 Crash Course

This is the demo app for the "Angular 22 Crash Course" video. The presenter types the code
by hand on camera, one Part at a time. Each Part ends with a Git tag, `part-1` to `part-7`.

## Running steps (Claude Code, Gemini CLI, Antigravity)
When the user says **"run step N"** (N is 1 to 7), or `/run-step N`:
1. Read `.video-steps/RUNNER.md` (the execution rules).
2. Read `.video-steps/step-N.md` (the step spec).
3. Check the `## Starts from` files (steps 2 to 7), run the `## RUN` checks if the spec has
   them (step 1 only), apply each `## FILE:` block verbatim, delete each `## DELETE:` path,
   write `STEP-N-EXPLAINED.md` from the spec's Explanation block, and print a short recap.

Steps are complete snapshots of the files they list, so applying steps in order is always
safe. If the "Starts from" check of step N fails because earlier files are missing, apply
every earlier step from 2 up to N-1 first, in order, tell the user you did, then apply step
N. If the step's "Must not exist yet" file already exists, the tree is at or past that
step: say so and ask before overwriting.

Before writing anything, list the existing files whose contents differ from the step's
target (and any file a `## DELETE:` heading removes), tell the user they will be replaced,
and suggest committing first. Proceed only after the user confirms. If there are none,
proceed without asking.

Allowed commands: in step 1 only `node --version`, `npm install` and `npm start` (stopped
afterwards); in every step, nothing else. No git, no build, no tests. If you cannot run
commands, ask the user to run them and tell you the result.

Everything needed ships in this repo (no global install): the Claude side has a skill
(`.claude/skills/run-step`) and an agent (`.claude/agents/step-runner.md`); the Gemini and
Antigravity side has `.gemini/commands/run-step.toml`. All of them defer to
`.video-steps/RUNNER.md`.

## What a step is
Step N brings the repository to the end of Part N, exactly as it is at the tag `part-N`.
It is a catch-up tool for viewers and a safety net for the presenter. Step 1 checks the
setup (Node version, `npm install`, `npm start`). Steps 2 to 7 write the code.

The step specs are pre-baked and are the single source of truth. Do not improvise the code,
and run only the allowed commands above. An `## On camera` section describes what the presenter
typed, ran or pasted; never write it to a file and never run its commands. Keep each
EXPLAINED file at 12 lines or fewer. No em-dashes or en-dashes anywhere.

Steps are cumulative and run in order from the `start` branch. The pasted blocks from the
video are in `snippets/`, listed in `snippets/README.md`.

## Stack
Angular 22.3 (zoneless, OnPush by default), standalone components, signals, Signal Forms,
`httpResource`, the router. Tailwind CSS 4 with daisyUI (dim theme). json-server
serves `db.json` on port 3000. Angular coding guidelines for this repo are in `CLAUDE.md`.
