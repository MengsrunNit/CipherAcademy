import { ref } from 'vue'
import { lockerMission } from '../data/missions'
import { matchesPattern } from '../game/pattern'

export type Choice = typeof lockerMission.choices[number]

export function useGame(hintLimit: number) {
  const completed = ref(false)
  const solution = ref<Choice | null>(null)
  const mismatch = ref<Choice | null>(null)
  const hintCount = ref(0)

  function revealHint() {
    if (!solution.value && hintCount.value < hintLimit) hintCount.value++
  }

  function choose(choice: Choice) {
    if (solution.value) return
    if (matchesPattern(lockerMission.clue, choice.marks)) {
      completed.value = true
      solution.value = choice
      mismatch.value = null
    } else {
      mismatch.value = choice
    }
  }

  function replay() {
    solution.value = null
    mismatch.value = null
    hintCount.value = 0
  }

  return { completed, solution, mismatch, hintCount, revealHint, choose, replay }
}
