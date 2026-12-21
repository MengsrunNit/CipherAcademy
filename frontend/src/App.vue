<script setup lang="ts">
import ReadingControls from './components/ReadingControls.vue'
import { collection, position } from './catalog'
import { labels, order, request, type Lesson } from "./lessons"
import { nextTick, computed, onMounted, reactive, ref, watch, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useGame } from './composables/useGame'
import { en } from './locales/en'
import { km } from './locales/km'

const route = useRoute()
const locale = ref<'en' | 'km'>('en')
const t = computed(() => locale.value === 'en' ? en : km)
const l = computed(() => labels[locale.value])
const lessons = ref<Lesson[]>([])
const copy = computed(() => collection(locale.value,lessons.value))
const numberedAndStandalone = computed(() => lessons.value.filter(item => !item.feature))
const state = ref<'loading'|'ready'|'error'>('loading')
const open = ref(false)
const trigger = ref<HTMLButtonElement>()
const rail = ref<HTMLElement>()
async function toggle(value: boolean) {
  open.value = value
  await nextTick()
  if (value) rail.value?.querySelector('a')?.focus()
  else trigger.value?.focus()
}
async function refresh() {
  try {
    lessons.value = (await request<Lesson[]>('lessons')).sort(order)
    state.value = 'ready'
  } catch { state.value = 'error' }
}
const game = reactive(useGame(en.hints.length))
const missionAction = computed(() => {
  if (game.solution) return t.value.review
  if (game.hintCount || game.mismatch || game.completed) return t.value.resume
  return route.name === 'home' ? t.value.start : t.value.open
})

onMounted(() => {
  refresh()
  watchEffect(() => {
    document.documentElement.lang = locale.value
    const titles = { enigma: copy.value.enigma.title, encryption: copy.value.encryption.title, path: copy.value.collection, admin: l.value.editor, library: l.value.library, reader: lessons.value.find(item => item.id === Number(route.params.id))?.[locale.value].title ?? l.value.library, home: l.value.dashboard, learn: t.value.learn, missions: t.value.missions, locker: t.value.title }
    document.title = titles[route.name as keyof typeof titles] + ' · CipherAcademy'
  })
  watch(() => route.path, async (_, previous) => {
    open.value = false
    if (previous === '/admin' || state.value === 'error') refresh()
    await nextTick()
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, { flush: 'post' })
})
</script>

<template>
  <div class="workspace" @keydown.esc="open && toggle(false)">
    <button v-if="open" class="veil" tabindex="-1" :aria-label="l.close" @click="toggle(false)"></button>
    <aside id="rail" ref="rail" :class="{ expanded: open }">
      <RouterLink class="brand" to="/" lang="en" @click="open=false">
        <svg viewBox="0 0 36 36" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="currentColor"/>
          <path d="M18 6 30 18 18 30 6 18Z" fill="none" stroke="white" stroke-width="2"/>
          <path d="M18 12 24 18 18 24 12 18Z" fill="white"/>
        </svg>CipherAcademy
      </RouterLink>
      <button class="dismiss" :aria-label="l.close" @click="toggle(false)">×</button>
      <nav @click="open=false">
        <RouterLink to="/">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>{{ l.overview }}
        </RouterLink>
        <RouterLink to="/library">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>{{ l.library }}
        </RouterLink>
        <RouterLink to="/paths/secret-messages">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="3"/><circle cx="19" cy="18" r="3"/><path d="M8 6h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10"/></svg>{{ copy.path }}
        </RouterLink>
        <RouterLink to="/missions" :class="{active:route.name==='locker'}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/></svg>{{ t.missions }}
        </RouterLink>
        <div class="rail-title">{{ t.learn }}</div>
        <RouterLink class="chapter" to="/stories/enigma"><span>◇</span>{{ copy.enigma.title }}</RouterLink>
        <RouterLink class="chapter" to="/concepts/encryption"><span>◇</span>{{ copy.encryption.title }}</RouterLink>
        <RouterLink v-for="item in numberedAndStandalone" :key="item.id" :to="'/lessons/'+item.id" class="chapter">
          <span>{{ position(item) }}</span>{{ item[locale].title }}
        </RouterLink>
        <RouterLink class="chapter" to="/learn"><span>◇</span>{{ t.lesson.title }}</RouterLink>
        <RouterLink class="admin-link" to="/admin">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4H4v16h16v-8M9 15l1-4L19 2l3 3-9 9z"/></svg>{{ l.editor }}
        </RouterLink>
      </nav>
    </aside>
    <div class="canvas" :inert="open">
      <header>
        <button ref="trigger" class="menu" :aria-label="l.menu" aria-controls="rail" :aria-expanded="open" @click="toggle(true)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
        <span>{{ route.name === 'admin' ? l.editor : ['locker','missions'].includes(String(route.name)) ? t.missions : l.dashboard }}</span>
        <ReadingControls :locale="locale" />
        <div class="languages">
          <button v-for="lang in (['en', 'km'] as const)" :key="lang" :lang="lang"
                  :aria-pressed="locale === lang" @click="locale = lang">
            {{ lang === 'en' ? 'EN' : 'ខ្មែរ' }}
          </button>
        </div>
      </header>
      <RouterView @published="refresh" :t="t" :locale="locale" :game="game" :lessons="lessons" :state="state" :mission-action="missionAction" />
    </div>
  </div>
</template>
