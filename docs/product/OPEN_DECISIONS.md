# Product decisions

## Product Decisions 009–011 — Reading and discovery

**Approved on 2026-12-21** — These decisions set the current priority ahead of mission expansion. Decision 008 still concerns puzzle playtesting.

- **009 · Identity (C)** — Build a bilingual knowledge discovery platform with optional structured learning paths. Readers can open each article directly without signing in, passing a quiz or completing another step.
- **010 · Entry point (B)** — Lead with a historical story. Connect the mystery to an intuitive explanation and an optional experiment. Distinguish imagined scenes from historical claims and link primary or institutional sources. Use natural English and Khmer and support readers who arrive directly at an explanation.
- **011 · Scope (B)** — Start with cryptography. Expand into mathematics and computer science gradually, after reviewing the first collection.

## Product Decision 001 — Audience and accessibility

**Approved on 2026-12-17** — Option E. Prioritize complete beginners with no cryptography knowledge. Accessible cryptography education for Khmer speakers is the key differentiator. Casual puzzle enthusiasts and students interested in computer science and cybersecurity are secondary audiences.

Welcome all ages and levels of technical and programming experience. Support English and Khmer while welcoming international players. Lead with entertainment and curiosity so interest in cryptography can grow through play.

See the [product vision](PRODUCT_VISION.md) for the approved audience priorities.

## Product Decision 002 — Progressive Discovery

**Approved on 2026-12-17** — Option C. **Play → Experiment → Discover → Understand.**

Each introductory mission should give apprentices an entertaining mystery with a purpose in the fictional academy. Assume no prior cryptography or programming knowledge. Support English and Khmer learners, starting with language-independent visual puzzles wherever possible. Gradually introduce pattern recognition, substitution, and Caesar ciphers.

Let players experiment and find solutions independently. Offer progressively more specific hints when they struggle. Avoid time pressure, penalties, and unnecessary frustration. Introduce technical terms only after players experience the idea.

**Still open** — The [five-mission example](PRODUCT_ROADMAP.md) is a starting point. Mission count, difficulty, and mechanics remain undecided.

## Product Decision 003 — Incremental Phase 1 releases

**Approved on 2026-12-17** — Develop all three options in sequence. Begin with a small playable prototype, expand it into a complete introductory MVP, then grow it into a learning playground. Evaluate each milestone before expanding.

The [roadmap](PRODUCT_ROADMAP.md) lists proposed mission counts and feature examples. These remain flexible.

## Product Decision 004 — Localization

**Approved on 2026-12-17** — Option B evolving into C. Start with English and Khmer navigation, stories, instructions, hints, feedback, and explanations. Use visual puzzles and introduce alphabet-based ciphers gradually so Khmer-speaking beginners can solve introductory missions without knowing English.

Later, introduce native Khmer-script puzzles and Khmer-specific examples to provide equivalent learning experiences in both languages. The exact milestone and puzzle rules remain open.

## Product Decision 005 — Guided Freedom

**Approved on 2026-12-17** — Option C. The academy recommends a next mission and shows progress. Players can explore available missions, skip without penalty, revisit skipped cases, replay completed ones, and request hints at their own pace.

Chapter unlocking and whether progress carries over between visits or devices remain open.

## Product Decision 006 — Creation and asynchronous sharing

**Approved on 2026-12-17** — Option C. Introduce creation gradually during Phase 1. The apprentice journey is **Codebreaker → Experimenter → Cipher Creator → Challenger**.

Players solve missions, modify existing ciphers, design personalized alphabets with predefined symbols, then encrypt messages and share challenge links with friends. Introduce sharing soon after the initial learning experience. Friends can play at different times, preserving the social experience without the initial complexity of live sessions.

This expands Decision 003 with intermediate releases. The [roadmap](PRODUCT_ROADMAP.md) gives provisional versions for requirements engineering. Custom-drawn glyphs, live competitions, and advanced experiments come later.

## Product Decision 007 — Modern Vintage Hybrid

**Approved on 2026-12-17** — Option C. Combine a fictional Khmer academy and 1940s detective atmosphere with accessible, responsive web design and playful adventure storytelling. The [eight design principles and initial palette](DESIGN_DIRECTION.md) are approved. Detailed visual choices remain open for UX/UI design.

## First playable prototype review

**Recommendation after reviewing Decisions 001–007** — Proceed to requirements engineering and UX/UI design. No further product approval blocks that work.

| When | Remaining work |
| --- | --- |
| Prototype requirements | Define the smallest playable mission set, difficulty, player actions, solution rules, feedback, hint sequence, and completion criteria. Specify how players see progress, skip, and replay within a session. |
| UX/UI design | Work through the mission in English and Khmer on mobile and larger screens. Check readability, cultural meaning, accessibility, and the distinction between fact and fiction. Refine the visual details. |
| Before playtesting | Decide what to observe in each language. Suggested signs include starting unaided, recovering with hints, explaining a pattern, and choosing to continue. |
| Before expanding the mission set | **008 remains open.** Review playtest evidence and decide whether to expand or revise. No timing target or success threshold has been approved. |

### Defer until relevant

- Revisit chapter unlocking, saved progress across visits or devices, accounts, and broader MVP scope as the experience grows.
- Set native Khmer puzzle rules when designing those puzzles. Bilingual guidance applies from the start.
- Address clue quality and message privacy before link sharing, then scoring and cooperation before live play.
