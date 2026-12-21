# Product roadmap

## Current priority · The world of secret messages

[Decisions 009–011](OPEN_DECISIONS.md) put historical storytelling and optional learning paths first. Review the bilingual Enigma story, introductory encryption concept and existing experiment together. Check whether a beginner can explain what an intercepted message reveals and why the recipient can read it. Later topics may include Alan Turing, public and private keys, and everyday cryptography. Broader mathematics and computer science come later.

## Earlier game roadmap

Mission expansion is deferred. The original sequence below applies to the game track.

## Phase 1 — Discover through play

**Confirmed** — Start with self-paced puzzle solving. Help players understand the cryptography behind their discoveries in a fun, low-pressure setting.

### Confirmed release strategy — Product Decisions 003 and 006

Build and evaluate each playable milestone before expanding. Decision 006 adds creation and asynchronous sharing between the introductory MVP and the polished playground. Friends can solve challenges at different times, bringing social play into Phase 1 before live competition.

**Codebreaker → Experimenter → Cipher Creator → Challenger**

The sequence is approved. Version labels can change during requirements engineering. Review questions and mission counts are proposals.

| Provisional version | Player experience | Proposed review question |
| --- | --- | --- |
| v0.1 · Prototype | Solve existing codebreaking missions. | Do beginners enjoy experimenting and want another case? |
| v0.2 · Introductory MVP | Experiment with existing ciphers and modify their rules. | Can players predict how a change affects the message? |
| v0.3 · Cipher creation | Create personalized secret alphabets using predefined symbols. | Can players design an alphabet they enjoy using? |
| v0.4 · Asynchronous challenges | Encrypt a message and share a challenge link with a friend. | Can a friend solve the challenge without the creator present? |
| v1.0 · Polished playground | Bring learning, creation, and sharing together. | What brings players back to solve or create another challenge? |

Earlier estimates of 2–3 prototype missions, 5–7 introductory MVP missions, and 10–15 by the polished release remain flexible.

**Proposed MVP question** — Can a beginner solve a mystery, explain the trick, and use it again without help from a teacher or friend?

### Confirmed introduction — Product Decision 002

**Play → Experiment → Discover → Understand.** Start with visual mysteries that work across languages where possible. Support independent experimentation with progressive hints. Introduce terminology after discovery.

### Confirmed localization strategy — Product Decision 004

Begin with bilingual guidance and visual puzzles. As alphabet-based ciphers appear, make introductory missions solvable without English vocabulary. Expand later to native Khmer-script puzzles and culturally relevant examples. The milestone for that expansion remains open.

### Confirmed mission progression — Product Decision 005

Recommend a next mission, show progress, and offer optional hints. Allow players to explore available cases, skip without penalty, and replay completed missions. Chapter unlocking and saving progress across visits or devices remain open.

### First playable prototype — proposed requirements focus

Apply Product Decision 007 from the first mission. Test whether a beginner can follow a visual mystery in English or Khmer on a phone, try an idea, request a hint, solve the case, and understand the discovery.

Start with one complete case and a short follow-up to exercise choice, skipping, replay, and transfer of learning. This is a scope recommendation. Set the exact mission count and acceptance criteria during requirements engineering. Use the [prototype review](OPEN_DECISIONS.md) to separate immediate work from later decisions.

### Proposed five-mission example

| Academy mission | Discovery |
| --- | --- |
| Locate a missing dispatch using visual clues | Symbols can stand for familiar objects. |
| Identify a matching seal on a second dispatch | Repeated symbols reveal patterns. |
| Recover a courier’s route from a secret alphabet | Consistent substitutions reveal a message. |
| Read a shifted radio greeting | Moving each letter by the same amount reveals a Caesar cipher. |
| Decode the final transmission to find the courier | Earlier discoveries can be applied independently. |

This example illustrates the learning progression. The exact MVP content, mission count, difficulty, and mechanics remain open.

### Proposed introductory MVP scope

| Area | Candidate scope |
| --- | --- |
| Entry | A themed introduction with direct access to the first mission and no required account |
| Content | One handcrafted academy mystery spanning the introductory concepts |
| Tools | An adjustable alphabet wheel and a board where changing a symbol updates every occurrence |
| Support | Reversible guesses, unlimited attempts, player-requested hint levels, and a clear solved state |
| Learning | A brief explanation after each solve, a chance to apply it, and optional Alan Turing history |
| Progress display | A case list marking completed missions and highlighting the recommended next case |

Start by testing [one complete mission](PRODUCT_VISION.md) before committing to the full set. If scope needs to shrink, keep the solve, explanation, and follow-up together and reduce the number of puzzles.

### Introductory MVP boundaries

**Confirmed sequence** — Modifying existing ciphers leads into personal alphabet creation and challenge links in subsequent Phase 1 releases. Custom-drawn glyphs and advanced cryptographic experiments come after the polished playground.

**Confirmed deferral** — Live multiplayer guessing belongs to Phase 2. Hosting and joining live sessions are outside the Phase 1 MVP.

**Confirmed for introductory missions** — No time pressure or penalties for mistakes.

**Proposed exclusions awaiting approval**

- Accounts, profiles, public puzzle collections, and user-generated missions. The first learning experience can be evaluated independently.
- Public rankings and elaborate achievement systems. These could discourage experimentation.
- Full Enigma simulation, advanced modern cryptography, AI-generated puzzles, and native mobile apps. Each expands the work beyond testing the beginner experience.

### Proposed validation

Following Product Decision 001, observe complete beginners across ages and technical backgrounds in both languages. Include Khmer speakers with limited English. Ask what drew them to the puzzle and what they now want to learn. Record when they first interact, where they request clues, whether they can explain the method, and whether they voluntarily try another mission. Ask what felt confusing or stressful.

The brainstorm suggested a first interaction within 10 seconds and a first discovery within one minute. Treat these as usability hypotheses. Keep timing invisible to players and check comprehension alongside speed.

## Phase 2 — Play together

**Confirmed direction** — Introduce live, interactive group guessing games inspired by Kahoot. The goal is shared fun. Scoring, host controls, team play, and timing remain open. Revisit pressure and accessibility before introducing speed-based rewards.

## Further opportunities without an approved sequence

- **Explore** — Extend missions into transposition, Vigenère, frequency analysis, and historical machines. Later experiments could introduce keys, randomness, hashing, and public-key concepts.
- **Return and contribute** — Test daily puzzles, community challenges, or classroom activities if players and educators show interest.
