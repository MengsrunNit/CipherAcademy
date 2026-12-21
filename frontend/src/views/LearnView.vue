<script setup lang="ts">
import { computed, ref } from 'vue'
import { discovery } from '../data/discovery'
import SymbolRow from '../components/SymbolRow.vue'
import type { ViewProps } from '../views'

const props = defineProps<ViewProps>()
const lesson = computed(() => props.t.lesson)
const pictures = ['moon', 'bird'] as const
type Picture = typeof pictures[number]
const original = ['moon', 'moon', 'bird'] as const
const swapped = ref(false)
const key = computed(() => swapped.value
  ? { moon: 'triangle', bird: 'square' } as const
  : { moon: 'square', bird: 'triangle' } as const)
const encrypted = computed(() => original.map(picture => key.value[picture]))
const guess = ref<Picture>()
</script>

<template>
  <main class="learn">
    <div class="label">{{ t.learn }} / 01</div>
    <h1 tabindex="-1">{{ lesson.title }}</h1>
    <p>{{ lesson.intro }}</p>

    <h2>{{ lesson.key }}</h2>
    <p>{{ lesson.keyText }}</p>
    <section class="clue">
      <div class="examples">
        <div>
          <div class="label">{{ lesson.original }}</div>
          <SymbolRow :symbols="original" :names="t.symbols" />
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div class="label">{{ lesson.encrypted }}</div>
          <SymbolRow :symbols="encrypted" :names="t.symbols" />
        </div>
      </div>
      <button class="action" @click="swapped = !swapped">{{ lesson.swap }}</button>
    </section>
    <p>{{ lesson.notice }}</p>

    <h2>{{ lesson.breaking }}</h2>
    <p>{{ lesson.explain }}</p>
    <section class="clue">
      <div class="label">{{ lesson.challenge }}</div>
      <SymbolRow :symbols="['circle', 'triangle', 'circle']" :names="t.symbols" />
      <p>{{ lesson.question }}</p>
      <div class="answers">
        <button v-for="picture in pictures" :key="picture" :aria-pressed="guess === picture"
                @click="guess = picture">
          <SymbolRow :symbols="[picture]" :names="t.symbols" aria-hidden="true" />
          {{ t.symbols[picture] }}
        </button>
      </div>
      <div role="status">
        <p v-if="guess">{{ guess === 'bird' ? lesson.correct : lesson.retry }}</p>
      </div>
    </section>
    <div class="home-links">
      <RouterLink to="/paths/secret-messages">{{ discovery[locale].pathLink }} →</RouterLink>
      <span>{{ lesson.practice }}</span>
      <RouterLink class="action" to="/missions/locker">{{ missionAction }} →</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.examples, .answers { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
.examples > div { flex: 1 1 220px; padding: 8px; background: var(--surface); }
.learn .action, [role=status] p { margin: 14px 0 0; }
.home-links .action { margin: 0; }
.answers button {
  background: var(--surface);
  border: 1px solid var(--blue);
  color: var(--blue);
  font: inherit;
  padding: 4px 18px 8px;
  cursor: pointer;
}
.answers button[aria-pressed=true] { background: var(--button); color: white; }
</style>
