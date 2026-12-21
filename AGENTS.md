# CipherAcademy engineering guidance

## Work with the owner

- Default to AI implementation. Implement and verify one focused task at a time, then explain the changes, key decisions and test results so the owner can review the work.
- Keep changes small and focused on the current approved stage in [README.md](README.md). Finish the stage, explain important trade-offs, summarize verification, and wait for approval before starting the next major stage.
- The owner is a backend engineer learning frontend development. Explain the reason for consequential choices and point to the code that illustrates them. Avoid extra abstractions or infrastructure without a current requirement.
- Preserve unrelated workspace changes. Flag conflicts between the requested behavior and existing docs. Update affected docs when a decision changes.

## Build the first playable experience

- Follow the [prototype scope](docs/requirements/PROTOTYPE_SCOPE.md), [user flows](docs/design/USER_FLOWS.md), [static design reference](docs/design/INITIAL_UI.html), and [architecture](docs/ARCHITECTURE.md). The HTML board shows snapshots, not runtime behavior.
- Deliver the locker mission first. Reuse its pattern rule for the seal. Compare repetition patterns in stable IDs independently of the translated text and answer order.
- Use Vue 3, Composition API, TypeScript, plain CSS and SVG. Keep puzzle rules in pure TypeScript and one reactive session at the app level. Derive progress from solved cases so replay cannot count twice.
- Keep English and Khmer copy, hints and accessible names in sync. Preserve attempts across language and case changes. Provide keyboard and touch access, visible focus, unlimited retries and optional progressive hints.

## Verify changes

- For documentation, check affected links and consistency with approved decisions.
- After setup, use the repository scripts for relevant Vitest tests, vue-tsc checks and Vite builds. Verify script names in package.json before running them.
- Test puzzle rules and state transitions, including incorrect guesses, hint limits, switching cases, reverse completion and replay. For UI changes, check both languages at phone and desktop widths, including keyboard focus and Khmer wrapping.
- Report what ran, what failed and what remains unverified. Keep new tests proportional to the change.
