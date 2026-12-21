# v0.1 implementation backlog

**Reading priority** — Review the first [story and optional path](product/PRODUCT_ROADMAP.md) before expanding the collection. The numbered game backlog below is deferred.

**Lesson dashboard update** — The owner prioritised lessons ahead of the seal. The [self-hosted lesson service](HOSTING.md) adds private editing and PostgreSQL persistence for lesson content. The earlier static-only constraints below still apply to game state. The dashboard replaces the landing page.

**Stage 6 approved · Stage 7 in progress.** Work in numbered order. Both priorities are required for the [prototype](requirements/PROTOTYPE_SCOPE.md). Follow the [flows](design/USER_FLOWS.md), [design board](design/INITIAL_UI.html) and [architecture](ARCHITECTURE.md).

## P0 · First playable locker mission

| Task | Acceptance check | Learning goal |
| --- | --- | --- |
| 01 · Complete · Model the locker and test the rule | Vitest confirms only □ △ □ matches moon · bird · moon, even after reordering choices. Reject wrong lengths and identical marks for different pictures. | Compare repetition patterns using stable IDs in pure TypeScript. |
| 02 · Complete · Make a guess playable | Open directly on the clue. Three keyboard and touch controls check guesses immediately. A mismatch keeps focus and allows retry. A solve aligns matching marks, explains substitution and focuses the result heading. | Connect native controls to Vue state and update focus after rendering. |
| 03 · Complete · Add hints and replay | Reveal up to three hints one at a time. Hints never solve the puzzle. Replay clears hints and feedback while preserving one earned completion. Test these transitions. | Separate attempt state from earned progress. |
| 04 · Complete · Bilingual locker, landing page and Vue Router navigation | Switch English and Khmer after a wrong guess and a hint. Preserve focus and state, translate all visible text and accessible names, and announce feedback. Check narrow and desktop layouts. | Keep display language independent of game state. |

**First review** — Try a wrong locker, request a hint, switch language, solve and replay. Only expose navigation to playable cases.

## P1 · Complete the two-mission prototype

| Task | Acceptance check | Learning goal |
| --- | --- | --- |
| 05 · Add the seal and case navigation | Reuse the same rule and view in both languages. Only ○ △ △ ○ fits the seal clue. Recommend the locker, allow either case first, and preserve hints and attempts when switching or skipping. | Reuse behavior through mission data and keyed session records. |
| 06 · Finish in either order | Test both orders. A skipped mission earns nothing. The seal alone identifies the seal. Both solves confirm recovery and verification. Replays never exceed 2/2. | Derive progress and endings from completion flags. |
| 07 · Verify the full journey | Run both cases on phone and desktop with touch and keyboard. Check visible focus, screen reader announcements, symbol labels, Khmer wrapping and language switching. Record remaining issues. | Distinguish automated rule checks from browser and accessibility checks. |

For each increment run relevant tests. At each review run `npm test` and `npm run build` (includes type checking). Explain the changes, results and any unverified behavior. Keep backend work, persistent storage and creation outside v0.1.
