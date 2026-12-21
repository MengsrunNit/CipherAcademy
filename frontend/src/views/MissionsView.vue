<script setup lang="ts">
import type { ViewProps } from '../views'
import SymbolRow from '../components/SymbolRow.vue'
import { lockerMission as mission } from '../data/missions'
defineProps<ViewProps>()
</script>

<template>
    <main>
      <div class="tabs">
        <h1 tabindex="-1">{{ t.missions }}</h1>
        <small>{{ Number(game.completed) }}/1 {{ t.solved }}</small>
      </div>
      <RouterLink class="case" to="/missions/locker">
        <span class="label">01 · {{ t.locker }}</span>
        <h2>{{ t.title }}</h2>
        <SymbolRow :symbols="mission.clue" :names="t.symbols" />
        <b>{{ missionAction }} →</b>
      </RouterLink>
    </main>
</template>
