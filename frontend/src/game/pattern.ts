// Assign each distinct symbol a number in order of first appearance.
function patternOf(sequence: readonly string[]): number[] {
  const ids = new Map<string, number>()
  return sequence.map(symbol => {
    const existing = ids.get(symbol)
    if (existing !== undefined) return existing

    const next = ids.size + 1
    ids.set(symbol, next)
    return next
  })
}

export function matchesPattern(clue: readonly string[], marks: readonly string[]): boolean {
  if (clue.length === 0 || clue.length !== marks.length) return false

  const expected = patternOf(clue)
  return patternOf(marks).every((id, index) => id === expected[index])
}
