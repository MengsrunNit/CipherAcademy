<script setup lang="ts">
import type { lockerMission } from '../data/missions'

type Locker = typeof lockerMission
type SymbolId = Locker['clue'][number] | Locker['choices'][number]['marks'][number]
defineProps<{ symbols: readonly SymbolId[], names: Record<SymbolId, string> }>()
</script>

<template>
  <span class="line" role="img" :aria-label="symbols.map(id => names[id]).join(', ')">
    <svg v-for="(symbol, i) in symbols" :key="i" viewBox="0 0 40 40" aria-hidden="true"
         fill="none" stroke="currentColor" stroke-width="3.5">
      <path v-if="symbol === 'moon'" fill="currentColor" stroke="none"
            d="M25 2A18 18 0 1 0 38 26A17 17 0 0 1 25 2"/>
      <path v-else-if="symbol === 'bird'" fill="currentColor" stroke="none"
            d="M1 9Q12 8 23 18Q24 6 34 11L40 14L34 16Q32 32 14 30L3 35L8 25Q17 25 19 23Q6 22 1 9"/>
      <path v-else-if="symbol === 'triangle'" d="M20 4L37 35H3Z"/>
      <circle v-else-if="symbol === 'circle'" cx="20" cy="20" r="16"/>
      <rect v-else-if="symbol === 'square'" x="5" y="5" width="30" height="30"/>
    </svg>
  </span>
</template>
