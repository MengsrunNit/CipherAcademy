import { describe, expect, test } from 'vitest'
import { lockerMission } from '../src/data/missions'
import { matchesPattern } from '../src/game/pattern'

describe('locker mission', () => {
  const { clue, choices } = lockerMission

  test('only the square-triangle-square locker matches, in any position', () => {
    expect(clue).toEqual(['moon', 'bird', 'moon'])
    for (let i = 0; i < choices.length; i++) {
      const rotated = [...choices.slice(i), ...choices.slice(0, i)]
      const matching = rotated.filter(choice => matchesPattern(clue, choice.marks))
      expect(matching).toEqual([{ id: 'b', marks: ['square', 'triangle', 'square'] }])
    }
  })

  test('accepts a different set of symbols with the same repetition pattern', () => {
    expect(matchesPattern(clue, ['circle', 'square', 'circle'])).toBe(true)
  })

  test('different pictures cannot share one mark', () => {
    expect(matchesPattern(clue, ['square', 'square', 'square'])).toBe(false)
  })

  test('a repeated picture cannot change its mark', () => {
    expect(matchesPattern(clue, ['square', 'triangle', 'circle'])).toBe(false)
  })

  test('rejects incomplete and extra marks', () => {
    expect(matchesPattern(clue, ['square', 'triangle'])).toBe(false)
    expect(matchesPattern(clue, ['square', 'triangle', 'square', 'triangle'])).toBe(false)
  })

  test('empty sequences cannot solve a puzzle', () => {
    expect(matchesPattern([], [])).toBe(false)
  })
})
