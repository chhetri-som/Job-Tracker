# Snippets

These are the blocks the video pastes instead of typing: markup that exists only for styling,
repeated patterns, and plain data. Everything else is typed on camera. Each file is cut from the
target file at the tag `part-N`, character for character, so the line numbers below refer to that tag.

Some snippets are shells: they hold only the wrapper lines, and the typed code goes between them.
Those list more than one line range.

| Snippet file | Part | Target file | Lines at tag `part-N` | Where it goes |
|---|---|---|---|---|
| `part-2-job-list-shell.html` | 2 | `src/app/pages/job-list/job-list.html` | 1 to 2, 5 to 7, 13, 15, 19, 21 to 22, 27 to 28 | Card shell. Paste into the new, empty `job-list.html`, then type the `@for`, the `<article>` and the bindings between its lines. |
| `part-3-job-list-wrappers.html` | 3 | `src/app/pages/job-list/job-list.html` | 2, 4, 7, 9 to 11, 23 | Stats and filter wrappers. Paste at the top of `<main>`, above the grid, then type the two `@for` loops inside them. |
| `part-4-stats-bar.ts` | 4 | `src/app/stats-bar/stats-bar.ts` | 1 to 24 | The whole file. Paste over the generated `stats-bar.ts`. |
| `part-5-job-detail.html` | 5 | `src/app/pages/job-detail/job-detail.html` | 1, 3 to 19, 24 | The `<main>` wrapper and the `<article>` display block. Replace the generated `<p>` with it, then type the `@if`, `@else` and Back link around the `<article>`. |
| `part-5-job-detail-status-class.ts` | 5 | `src/app/pages/job-detail/job-detail.ts` | 16 to 21 | The `statusClass` map. Paste inside the class, below `id` and `job`. |
| `part-7-job-add-model.ts` | 7 | `src/app/pages/job-add/job-add.ts` | 20 to 25 | The six initial values. Paste between `readonly model = signal<NewJob>({` and `});`. |
| `part-7-job-add-main.html` | 7 | `src/app/pages/job-add/job-add.html` | 3, 77 | The `<main>` wrapper. Paste below the `Add application` heading, then type the `<form>` inside it. |
| `part-7-job-add-fields.html` | 7 | `src/app/pages/job-add/job-add.html` | 31 to 71 | The Location, Status, Applied on and Notes fields. Paste inside the `<form>`, below the Role field and above the submit button. |

`part-2` and `part-3` paste into `job-list.html`. `part-4` replaces a generated file. `part-5` and
`part-7` paste into the files that `ng generate component` created in Part 5.
