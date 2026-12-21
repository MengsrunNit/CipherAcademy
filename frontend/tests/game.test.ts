import { expect, test } from 'vitest'
import { useGame } from '../src/composables/useGame'
import { lockerMission } from '../src/data/missions'
import { lockerHints } from '../src/locales/en'

const [wrong, right] = lockerMission.choices

test('hints appear individually, survive wrong guesses and never solve the puzzle', () => {
  const game = useGame(lockerHints.length)
  expect(game.hintCount.value).toBe(0)
  for (const count of [1, 2, 3, 3]) {
    game.revealHint()
    game.choose(wrong)
    expect(game.hintCount.value).toBe(count)
    expect(game.mismatch.value).toEqual(wrong)
    expect(game.completed.value).toBe(false)
  }
})

test('replay clears the attempt but keeps a single completion', () => {
  const game = useGame(lockerHints.length)
  game.revealHint()
  game.choose(wrong)
  game.choose(right)
  game.revealHint()
  expect(game.hintCount.value).toBe(1)
  expect(game.solution.value).toEqual(right)
  game.replay()
  expect(game.hintCount.value).toBe(0)
  expect(game.solution.value).toBeNull()
  expect(game.mismatch.value).toBeNull()
  game.choose(wrong)
  expect(game.completed.value).toBe(true)
  game.choose(right)
  expect(game.completed.value).toBe(true)
  expect(game.solution.value).toEqual(right)
})
