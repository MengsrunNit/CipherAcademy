# Lesson 01 · Review proposal

Read the [English draft](01-en.md) and [Khmer draft](01-km.md). The dialogue is fictional. The experiment is a static preview for review.

## Fit with the current application

The [backlog](../BACKLOG.md) schedules the seal next. The owner has prioritised educational content. After approval, record that change in the backlog and [README](../../README.md), leaving mission scope intact. Keep the [architecture](../ARCHITECTURE.md) and existing hash route. Replace the short symbol exercise, question and locker prompt on Learn with this article. Leave Missions accessible through the main navigation. No registration, completion records or requirements to continue. Show the Lesson 02 teaser as text until a destination exists.

## Proposed reading experience

1. Open with the title and story on a white page. Use the existing warm grey surround, blue controls and restrained red accents. Set a comfortable reading column around 65 characters wide, with roomier Khmer line spacing. Use a small vintage bus ticket as the timetable illustration, with the two times labelled in text.
2. Show two aligned alphabet strips, then four pairs of letters. Highlight C and F with an outline and an arrow. Use live text with a caption describing the transformation. Keep the word pairs together on narrow screens, placing long labels above each row. Keep all essential information outside decorative SVG.
3. Place the optional experiment inline. Follow it with the public timetable and four question headings. Keep explanations visible. Close with the three examples, recap, final message and teaser.

## Implementation after approval

- Keep [LearnView.vue](../../frontend/src/views/LearnView.vue) as the article composer. Preserve the focusable h1 and the locale supplied by [App.vue](../../frontend/src/App.vue). Keep experiment state local and independent of the game session. Avoid remounting it on language change.
- Move the approved copy into matching typed English and Khmer lesson files under frontend/src/content/module01. Keep paragraphs, captions, accessible names and button labels there. Use named sections and a shared TypeScript shape. Keep global navigation labels in frontend/src/locales. The Markdown drafts are review material. Make the typed files the maintained source after migration.
- Extract LessonArticle for the heading and reading column, and LetterMapping for aligned input and output with a caption. Use native headings, blockquotes, figures and lists elsewhere. CaesarDemo owns the editable message, shift and return view. Reuse LetterMapping there. No lesson engine or Markdown runtime.
- Compute both views from a pure TypeScript shift function. Default to CAKE and 3. Offer a labelled numeric input and step buttons from 0 to 25. Zero leaves text unchanged. Show the actual reverse transformation using the current output. Reset restores the example. Accept upper and lower case Latin letters, preserving case, spaces and punctuation. Explain in both languages that Khmer characters stay unchanged. Keep a sample available without typing. Use a polite result announcement, visible keyboard focus and touch targets at least 44 CSS pixels square.
- Update the [Learn rendering test](../../frontend/tests/app.test.ts) that currently requires the old exercise. Check both languages, heading order, default output and unrestricted access to the recap. Test wraparound, zero, reverse, mixed scripts and punctuation. Run npm test and npm run build, which includes type checking. Check both languages at 360px and desktop widths with touch, keyboard and a screen reader. Verify focus, announcements, reset, preserved input on language changes, Khmer wrapping and uninterrupted reading without interaction.

## Editorial checks

The mango phrase is a prearranged code. The Caesar example introduces a reusable rule. The example gives no assurance of modern security. A signature supports evidence about a file and its source, with limits on what can be inferred about a person. Check the Khmer terminology and spoken dialogue with a native-speaking editor before using this as the series standard.

Technical references include the NIST glossary entries for [cryptography](https://csrc.nist.gov/glossary/term/cryptography) and [digital signatures](https://csrc.nist.gov/glossary/term/digital_signature).
