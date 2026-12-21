<script setup lang="ts">
import type { ViewProps } from '../views'
import SymbolRow from '../components/SymbolRow.vue'
import { lockerMission as mission } from '../data/missions'
import { nextTick, ref, toRefs } from 'vue'
import type { Choice } from '../composables/useGame'

const props = defineProps<ViewProps>()
const { completed, solution, mismatch, hintCount } = toRefs(props.game)
const { revealHint, choose, replay } = props.game
const heading = ref<HTMLHeadingElement>()

async function guess(choice: Choice, event: MouseEvent) {
  choose(choice)
  if (!solution.value) {
    if (event.currentTarget instanceof HTMLButtonElement) event.currentTarget.focus()
    return
  }
  await nextTick()
  heading.value?.focus()
}

const hints = ref<HTMLDivElement>()

async function showHint() {
  if (hintCount.value === props.t.hints.length) return
  revealHint()
  await nextTick()
  hints.value?.lastElementChild?.scrollIntoView({ block: 'nearest' })
}

async function restart() {
  replay()
  await nextTick()
  heading.value?.focus()
}
</script>

<template>
    <main>
      <div class="tabs">
        <span class="active">01 {{ t.locker }}</span>
        <small>{{ completed ? t.solved : t.playing }}</small>
      </div>
      <h1 ref="heading" tabindex="-1">{{ solution ? t.found : t.title }}</h1>
      <p v-if="!solution">{{ t.intro }}</p>
      <div class="clue">
        <div class="label">{{ t.clue }}</div>
        <SymbolRow :symbols="mission.clue" :names="t.symbols" />
        <SymbolRow v-if="solution" :symbols="solution.marks" :names="t.symbols" />
      </div>
      <template v-if="solution">
        <h2>{{ t.result }}</h2>
        <p>{{ t.success }} {{ t.letters[solution.id] }}{{ locale === 'en' ? '.' : '។' }} {{ t.explanation }}</p>
        <button class="action" type="button" @click="restart">{{ t.replay }}</button>
      </template>
      <template v-else>
        <button v-for="choice in mission.choices" :key="choice.id" type="button"
                class="choice" :aria-label="t.locker + ' ' + t.letters[choice.id] + ', ' + choice.marks.map(id => t.symbols[id]).join(', ')"
                @click="guess(choice, $event)">
          <b>{{ t.letters[choice.id] }}</b>
          <SymbolRow :symbols="choice.marks" :names="t.symbols" />
        </button>
        <p role="status" class="feedback">
          <template v-if="mismatch">{{ t.locker }} {{ t.letters[mismatch.id] }} {{ t.retry }}</template>
        </p>
        <button type="button" class="action hint-button" aria-controls="hints"
                :aria-disabled="hintCount === t.hints.length" @click="showHint">
          {{ hintCount === t.hints.length ? t.all : hintCount ? t.next : t.show }}
        </button>
        <div ref="hints" id="hints" aria-live="polite" aria-relevant="additions">
          <p v-for="n in hintCount" :key="n">
            <b>{{ t.hint }} {{ n }}/{{ t.hints.length }}</b> {{ t.hints[n - 1] }}
          </p>
        </div>
      </template>
    </main>
</template>
