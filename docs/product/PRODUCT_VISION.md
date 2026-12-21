# Product vision

## Confirmed vision and mission

CipherAcademy helps beginners discover cryptography through stories, visual explanations and optional experiments in English and Khmer.

Start with a historical mystery and let readers choose what to explore next. Optional paths suggest an order. Mathematics and computer science can follow once the first cryptography collection has been reviewed. See [Decisions 009–011](OPEN_DECISIONS.md).

| Identity | Contribution |
| --- | --- |
| Codebreaker Apprentice | The player's primary role as they build confidence and skill over time |
| Secret Agent | Gameplay inspiration through intercepted messages and missions |
| Historical Detective | Educational inspiration through real codebreaking stories |

**Product Decision 007 — Modern Vintage Hybrid.** The academy combines Khmer cultural identity, 1940s codebreaking inspiration, and accessible modern design. Adventure stories give players a reason to investigate. Clearly separate the academy’s fiction from the historical facts players discover.

### Creative and social journey — Product Decision 006 approved

The academy gives apprentices a place to express their creativity and share discoveries with friends. Each new role builds on the last.

| Role | What the player does |
| --- | --- |
| Codebreaker | Solve a mystery using an existing cipher. |
| Experimenter | Modify the cipher and observe how the message changes. |
| Cipher Creator | Choose from predefined symbols to design a personal alphabet. |
| Challenger | Encrypt a message and send a link that a friend can solve later. |

### Principles

- Let people play first and learn naturally.
- Let curiosity guide progression. Under Product Decision 005, apprentices can follow the recommended path, explore other available cases, or return to a mystery later without penalty.
- Treat mistakes as part of discovery.
- Avoid unnecessary pressure and fear of failure.
- Make cryptography approachable regardless of prior knowledge.
- Serve English and Khmer speakers.

## Problems to validate

These are hypotheses from brainstorming. We have no user research confirming them yet.

| Possible barrier | Proposed response | What to observe |
| --- | --- | --- |
| Technical vocabulary intimidates newcomers. | Let players manipulate a message before naming the technique. | Can a novice start unaided? |
| Reading a definition may leave the mechanism unclear. | Show how each guess changes the message. | Can the player apply the discovery to a new example? |
| An ambiguous puzzle can make a reasonable guess feel like failure. | Provide context and progressively stronger clues. | Can a stuck player recover and explain why the answer fits? |
| English-only guidance may limit participation. | Offer Khmer guidance throughout the mission. | Can Khmer readers solve and explain the puzzle without switching languages? |

## Audience and value

**Product Decision 001 — Approved**

- **Primary audience** — Complete beginners with no prior cryptography knowledge.
- **Key differentiator** — Accessible cryptography education for Khmer-speaking learners.
- **Secondary audience** — Casual puzzle enthusiasts and students interested in computer science and cybersecurity.

Welcome players regardless of age, technical background, or programming experience. Support English and Khmer while keeping the academy open to an international audience.

The first invitation is a fun mystery. Players should be able to arrive out of curiosity and gradually develop an interest in cryptography as they play.

**Proposed value proposition** — Solve a mystery, see how your own reasoning worked, and use that discovery on the next message.

## Progressive Discovery — Product Decision 002 approved

**Play → Experiment → Discover → Understand**

| Stage | Apprentice experience |
| --- | --- |
| Play | Take on a mystery that matters to the academy. Begin with visual clues that work across languages wherever possible. |
| Experiment | Test ideas independently, without time pressure or penalties. Ask for increasingly specific hints when stuck. |
| Discover | Notice a pattern or uncover a rule that resolves the mystery. |
| Understand | Connect the successful action to its technical name after experiencing the concept. |

Across the introduction, build from pattern recognition to substitution and then Caesar ciphers. The sequence below illustrates possible missions. Their mechanics and difficulty remain open.

### Proposed opening mystery — The missing dispatch

A courier left a sealed dispatch in one of three academy lockers. The courier’s note shows a moon, a bird, and another moon. The locker markings are unfamiliar, but only one has matching first and last symbols. Finding the locker recovers the dispatch and gives the apprentice a reason to investigate its contents.

### Proposed later mission — The intercepted greeting

1. An apprentice opens an intercepted dispatch. A clue says the sender began with a five-letter English greeting.
2. The dispatch reads **KHOOR**. The player moves an alphabet wheel and sees all five letters change together.
3. A player who gets stuck can reveal a hint that K should become H. They can reverse any move.
4. Moving back three places reveals **HELLO**. The game shows the mapping and names the Caesar cipher.
5. The dispatch ends with **EBH**. Decoding the sign-off confirms that the transmission is complete. They can also explore a historical note or take a break.

Under Product Decision 004, recognizing an English greeting or sign-off cannot be required for introductory play. One possible adaptation is to show the expected greeting on an academy badge so players can compare letter shapes and discover the shift without knowing what the word means.

### Risks to test

A player might spin the wheel until a word appears without understanding the shift. The follow-up tests whether the idea transfers. A different risk arises with free-form substitution puzzles. Three distinct symbols alone could spell CAT, DOG, or many other words. Test each mission for plausible alternatives and add clues where needed.

A first solve may be a one-time novelty. Watch whether players choose another puzzle and what motivates that choice before investing in rewards or a long curriculum.
