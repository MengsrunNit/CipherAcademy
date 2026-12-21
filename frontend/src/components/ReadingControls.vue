<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ locale: 'en' | 'km' }>()
const labels = {
  en: {
    size: 'Article text size', small: 'Small', medium: 'Medium', large: 'Large',
    light: 'Switch to light mode', dark: 'Switch to dark mode'
  },
  km: {
    size: 'ទំហំអក្សរក្នុងអត្ថបទ', small: 'តូច', medium: 'មធ្យម', large: 'ធំ',
    light: 'ប្ដូរទៅផ្ទៃភ្លឺ', dark: 'ប្ដូរទៅផ្ទៃងងឹត'
  }
}
const t = computed(() => labels[props.locale])
const sizes = ['small','medium','large'] as const
const size = ref<typeof sizes[number]>('medium')
const dark = ref(false)

if (typeof window !== 'undefined') {
  dark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  try {
    const saved = localStorage.getItem('academy.size')
    size.value = sizes.find(value => value === saved) ?? 'medium'
    const theme = localStorage.getItem('academy.theme')
    if (theme === 'light' || theme === 'dark') dark.value = theme === 'dark'
  } catch { /* Storage may be unavailable in private browsing. */ }

  function apply() {
    document.documentElement.dataset.theme = dark.value ? 'dark' : 'light'
    document.documentElement.dataset.size = size.value
  }
  apply()
  watch([size, dark], () => {
    apply()
    try {
      localStorage.setItem('academy.size', size.value)
      localStorage.setItem('academy.theme', dark.value ? 'dark' : 'light')
    } catch { /* Preferences still work for this visit. */ }
  })
}
</script>

<template>
  <div class="preferences">
    <label :title="t.size">
      <span aria-hidden="true">Aa</span>
      <select v-model="size" :aria-label="t.size">
        <option v-for="value in sizes" :key="value" :value="value">{{ t[value] }}</option>
      </select>
    </label>
    <button :aria-label="dark ? t.light : t.dark" :title="dark ? t.light : t.dark" @click="dark = !dark">
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
           stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">
        <g v-if="dark">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
        </g>
        <path v-else d="M21 14a9 9 0 0 1-11-11 9.1 9.1 0 1 0 11 11Z"/>
      </svg>
    </button>
  </div>
</template>

<style scoped>
.preferences, label, button { display: flex; align-items: center; }
.preferences { margin-left: auto; gap: 6px; }
label { position: relative; }
label span { position: absolute; left: 12px; pointer-events: none; font-size: 16px; font-weight: 650; }
select, button {
  border: 1px solid var(--edge); border-radius: 10px; color: var(--ink); background: var(--surface);
  min-height: 44px; font: inherit; cursor: pointer;
}
select { padding-inline: 42px 8px; }
button { width: 44px; justify-content: center; }
select:hover, button:hover { background: var(--soft); }
@media (max-width: 480px) {
  .preferences { gap: 2px; }
  label span { display: none; }
  select { padding-inline: 4px; }
}
</style>
