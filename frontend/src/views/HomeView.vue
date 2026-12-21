<script setup lang="ts">
import type { ViewProps } from '../views'
defineProps<ViewProps>()
</script>

<template>
  <main class="home">
    <section>
      <div class="label">{{ t.welcome }}</div>
      <h1 tabindex="-1">{{ t.headline }}</h1>
      <p>{{ t.story }}</p>
      <div class="home-links">
        <RouterLink class="action" to="/missions/locker">{{ missionAction }} →</RouterLink>
        <RouterLink to="/learn">{{ t.lesson.title }}</RouterLink>
        <RouterLink to="/missions">{{ t.browse }}</RouterLink>
      </div>
    </section>
    <svg class="art" viewBox="0 0 300 320" aria-hidden="true">
      <path fill="#eff4ff" d="M0 0H300V320H0Z"/>
      <circle cx="150" cy="158" r="130" fill="#214edb"/>
      <circle cx="150" cy="158" r="111" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="2 12"/>
      <g transform="rotate(-10 150 158)">
        <path fill="#101e44" d="M56 103H256V231H56Z"/>
        <path fill="white" d="M50 95H250V223H50Z"/>
        <path d="M50 223L150 144L250 223M50 95L150 177L250 95" fill="#eff4ff" stroke="#101e44" stroke-width="4"/>
        <circle cx="150" cy="169" r="27" fill="#c62040"/>
        <path fill="white" d="M150 153L166 169L150 185L134 169Z"/>
      </g>
      <path fill="#ed284b" d="M30 24L36 44L56 50L36 56L30 76L24 56L4 50L24 44ZM265 242L272 266L296 273L272 280L265 304L258 280L234 273L258 266Z"/>
    </svg>
  </main>
</template>
