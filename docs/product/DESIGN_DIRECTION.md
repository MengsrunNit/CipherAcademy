# Design direction

## Dashboard revision

The public dashboard, library, lesson reader, missions and editor share a left sidebar. Below 861px, a menu button opens the navigation and Escape closes it. Use a light grey workspace (#F5F7FB), white reading surfaces, navy text (#182640), blue actions (#2358D6) and small red accents (#C62040). Inter and Noto Sans Khmer are served locally. Use equal left and right gutters of 16–48px in the area beside the sidebar. Align the header and dashboard content within 1680px. Center lesson and mission panels within 1120px, with text columns up to 880px and article text scaling from 18px to 21px at the default browser font size. Use a shared 16–24px gap between panels. The earlier board below is historical.

## Reading preferences

The header offers Small, Medium and Large in both languages. Medium retains the responsive 18–21px article size. Small uses 88% and Large uses 122%. Scale article headings, paragraphs, quotations, tables and captions together. Keep navigation and editing controls independent of reading size.

Start with the device’s light or dark preference and remember explicit choices and reading size in local browser storage. Readers can use the controls without signing in. Khmer uses the locally served Noto Sans Khmer variable font and Latin text uses Inter.

## Stage 2 visual update

Use a modern red and blue interface. Keep historical inspiration in the mysteries and stories. The [current board](../design/INITIAL_UI.html) proposes a warm gray surround (#8C8882), white surfaces, blue actions (#214EDB), and red accents (#C62040). The original palette below is retained for reference.

## Product Decision 007 — Academy identity and principles

The setting is a fictional Khmer codebreaking academy with a vintage 1940s detective atmosphere. Players are apprentices. Secret-agent missions give them mysteries to solve, and historical detective work connects discoveries to World War II codebreaking and Alan Turing.

The tone should feel playful, curious, and welcoming. Players should have time to think and feel safe trying an idea that might be wrong.

Interactive puzzles and adventure-game storytelling should make the academy feel warm, mysterious, and welcoming.

### Approved design principles

1. Prioritize usability and accessibility over historical decoration.
2. Make the interface responsive and easy to use on mobile devices.
3. Use modern, readable, culturally appropriate typography for both English and Khmer.
4. Give Khmer cultural references a meaningful role and represent them respectfully.
5. Use history to support the story and the learning. Avoid intimidating or overly militaristic imagery.
6. Use animation to draw attention to discoveries without distracting from play.
7. Clearly distinguish fictional events from historical facts.
8. Keep the academy recognizable across missions, experiments, creation, and social features.

## Earlier visual exploration

- Present missions as case files. Use paper dispatches, radio transcripts, mechanical wheels, and ink stamps to establish the period.
- Explore Khmer geometric borders, locally inspired illustrations, and fictional mysteries set near the Mekong or Angkor. Invite Khmer readers to review cultural references and wording.
- Keep ornament outside the working puzzle area. Reserve typewriter styling for short Latin labels and choose readable Khmer typography with room for marks above and below the line.
- Pair color with text or symbols for puzzle states. Check contrast, zoom, keyboard use, and touch controls when evaluating color combinations.

## Original palette · superseded for the prototype

These were the starting colors before the Stage 2 revision.

| Color | Hex | Possible use |
| --- | --- | --- |
| Forest green | #183D35 | Academy backdrop |
| Antique paper | #F3E8CD | Dispatches |
| Ink black | #252822 | Body text |
| Vintage gold | #D6A84B | Discoveries |
| Stamp red | #B94B41 | Decorative stamps |
| Muted teal | #438D88 | Interactive accents |

## Confirmed interaction principles — Product Decision 002

**Play → Experiment → Discover → Understand.** Give each mission a purpose in the academy world. Begin with language-independent visual clues wherever possible. Let apprentices try ideas without penalties or time pressure. Offer progressive hints to reduce frustration and name the concept after the player experiences it.

## Guided Freedom — Product Decision 005 approved

Show progress and recommend a next mission. Keep other available cases accessible, including skipped and completed missions. Let players choose when to ask for hints.

## Proposed transition from solving to sharing

Product Decision 006 brings creation and asynchronous challenges into Phase 1. A solved dispatch could open on the apprentice’s workbench, where they can change a symbol and see the effect. A preview could show exactly what a friend will see when opening the challenge link, helping the creator spot missing clues before sharing.

## Proposed interaction and voice

For example, a case file could show “Recommended next” beside one mission and “Reopen case” beside a solved mystery. Keep skipped missions available without a failure label.

Open with a short dispatch and an obvious action. Keep hints within reach. A guess should immediately reveal what changed, and the player should be able to undo it.

For the missing dispatch, a first hint might say “Which picture appears twice?” A second could ask “Where does the moon appear?” A final clue could say “Look for a locker whose first and last markings match.” After a solve, describe the move that worked and offer another case or a deeper explanation.

## Proposed historical treatment

Label fictional academy dispatches and factual history notes separately. Avoid implying the academy participated in actual wartime operations. Verify claims about Turing, Bletchley Park, Enigma, and other contributors before publication. Keep historical reading optional. Explain the limits of classical puzzle ciphers so players understand why they should avoid using them for sensitive messages.

## Localization

**Confirmed** — Support both English and Khmer for an international audience. Product Decision 001 makes accessible education for Khmer speakers a key differentiator. Players should be able to begin without prior technical or programming experience.

### Confirmed localization strategy — Product Decision 004

**Start with Option B.** Offer English and ខ្មែរ throughout navigation, stories, instructions, hints, feedback, and explanations. Begin with visual puzzles and introduce alphabet-based ciphers gradually. Khmer-speaking beginners should be able to solve introductory mysteries without English proficiency.

**Grow into Option C.** Introduce native Khmer-script puzzles and Khmer-specific examples. Aim for equivalent learning experiences across languages. The release milestone and cultural review process remain open.

### Proposed checks

- Preserve guesses when switching languages. Review both versions for equivalent clues and difficulty.
- Check Khmer line breaks and clipping on narrow screens. Test with Khmer readers who have limited English.
- For alphabet puzzles, check whether players can verify the answer using visual clues alone.
- For Khmer-script puzzles, define what counts as one playable unit with Khmer readers. Test examples containing dependent vowels and combined forms before choosing a puzzle rule.
