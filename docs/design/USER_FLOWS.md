# The Missing Dispatch · Stage 2 approved

[Open the static design board](INITIAL_UI.html) in a browser. Its navigation jumps between snapshots. Puzzle controls illustrate placement only. [Approved prototype scope](../requirements/PROTOTYPE_SCOPE.md)

## From arrival to discovery

1. **Start at Home.** Choose Start mission to enter the locker directly or Browse missions to see available cases. Show the language switch and a Missions link in the shared header. The list shows playable cases and progress. Browser Back and Forward preserve session state. Once both cases are available, the apprentice can choose the seal immediately.
2. **Compare and choose.** Put the courier’s clue above three large choices. Selecting the entire row checks the answer immediately. Keep all three choices in the same order on retries.
3. **Investigate.** A mismatch keeps focus on the chosen row. Show a text prompt below the choices and announce it politely. Keep the clue, revealed hints and all choices available. Offer one more hint per request, stopping after three.
4. **Discover.** Replace the choices with the clue and correct marks aligned by position. Explain the repeated marks, then name substitution. Move focus to the result heading. Offer the unsolved case first and replay second.
5. **Finish.** Once both cases are solved, confirm recovery and verification beside the second explanation. Keep both replay choices available. No forced restart.

| Action | Expected result |
| --- | --- |
| Skip or choose the other case | Keep the current case unsolved unless already solved. Resume the other case or show its result if solved. |
| Solve the seal first | Say “Seal identified. Find the matching dispatch.” The locker result later confirms both discoveries. |
| Switch English / ខ្មែរ | Translate the current view, including status, hints and screen reader labels. Preserve the attempt, progress and focus. |
| Replay a solved case | Hide its hints and clear the attempt. Keep the completed marker and count. Re-solving at 2/2 offers replay without adding progress. |
| Reload | A fresh session may start at 0/2. |

## Optional Learn path

Open Learn from Home or the shared navigation. Swap the substitution key, compare repeated symbols, and solve a short practice question. Change language without losing the current example. Open the locker from the lesson to apply the discovery. Practice is unscored and leaves mission progress intact.

## Hint copy for review

| Step | Locker | Seal |
| --- | --- | --- |
| Notice | Which picture appears twice? | Which pictures repeat? |
| Locate | The moon comes first and last. | The stars sit together between two leaves. |
| Compare | Match the outer marks and look for a different middle mark. | Match the outer marks, then check that the two middle marks match each other and differ from the outer pair. |

## Design rationale

The Missions list combines progress and navigation. The same reading order works on a phone. Square corners, rectangular controls and aligned answer labels make each choice a distinct row. Blue identifies navigation and primary actions. Red draws attention to clues and hints without implying failure. A narrow band inspired by Khmer krama weaving keeps the pattern away from puzzle marks. Review the reference and Khmer draft copy with Khmer readers.

Use at least 44 × 44 px touch areas, visible focus rings, localized sequence names in reading order, and text labels for status. For example, announce “Locker B, square, triangle, square.” Keep icon spacing aligned in results. Allow Khmer lines to grow and wrap. At narrow widths stack actions before shrinking the puzzle. No motion is required to understand a result.

**Review focus** — Can a newcomer tell what to do without a tutorial? Can they recover from a mismatch and switch cases without feeling that progress was lost?
