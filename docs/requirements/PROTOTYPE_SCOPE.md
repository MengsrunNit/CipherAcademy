# CipherAcademy v0.1 — The Missing Dispatch

**Stage 1 approved · 2026-12-17**

[Approved Stage 2 design](../design/USER_FLOWS.md)

[Product decisions 001–007](../product/OPEN_DECISIONS.md) guide this scope. The two missions, puzzle rules, and session behavior below are approved for v0.1.

## Goal

A first-time apprentice can solve a visual mystery and recognize the same idea in a new clue, without knowing English, programming, or cryptography.

## Two missions, one discovery

A courier at the fictional Khmer academy disguises pictures as symbols. Within each clue, the same picture always gets the same symbol, and different pictures get different symbols. The player must find the one marking that could match the clue. Each mission supplies its own clue and explains the rule so either can be played first.

| Mission | Picture clue | Candidate markings | What the player discovers |
| --- | --- | --- | --- |
| 1. Find the locker holding the dispatch | moon · bird · moon | △ ○ □ / □ △ □ / ○ ○ △ | The first and last marks must match. The second locker opens. |
| 2. Identify the seal that authenticates the dispatch | leaf · star · star · leaf | ○ △ △ ○ / □ □ ○ ○ / △ ○ △ ○ | Both the outer and inner pairs must match. The first seal is genuine. |

Build the locker mission first. The seal changes the pattern and answer position so players can apply the idea again. After a solve, show the matching positions, explain how they reveal a **substitution** pattern, and tell the player what they recovered or verified.

## Play and feedback

- Recommend the locker first. Allow either mission, skipping, returning, and replaying without penalty.
- Choosing a marking checks it immediately. A mismatch gives a gentle prompt to compare again. Keep the clue visible and allow unlimited attempts without timers or scores.
- Offer three optional hints, one at a time. Point out a repeated picture, identify its positions, then show which marks must match. Hints never complete a mission.
- Count each solved mission once. Skipping leaves it unsolved. Replay starts a fresh attempt with hints hidden and keeps earned progress. At 2/2, confirm the dispatch is recovered and verified.
- Keep progress and revealed hints while switching missions or languages. Reloading may reset the session.

## Ready to play when

- Both missions work from start to finish in English and Khmer, including instructions, feedback, hints, and explanations. No solution depends on reading English.
- Each clue has exactly one valid choice. A player can guess incorrectly, use hints, switch language, and solve without losing progress.
- Solving in reverse order, skipping, and replaying produce the correct completion count and story outcome.
- On phones and desktops, players can use touch or keyboard, see focus, and distinguish symbols without color. Provide localized text alternatives for picture and symbol sequences. Khmer text remains readable without clipping.
- The [visual direction](../product/DESIGN_DIRECTION.md) supports the mystery without obscuring clues or controls.

## Scope limits

Defer accounts, saved progress across visits, cipher editing, alphabet creation, sharing, multiplayer, and additional cipher types.

**First playtest question** — Can a beginner explain why the genuine seal fits the pattern after playing the locker mission? A correct guess alone is weak evidence of understanding.
