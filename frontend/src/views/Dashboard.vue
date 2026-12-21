<script setup lang="ts">
import { defineAsyncComponent, computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import EnigmaArt from '../components/EnigmaArt.vue'
import ArticleFilter from '../components/ArticleFilter.vue'
import { collection, describe, matchesFilter } from '../catalog'
import { steps } from '../data/discovery'
import { labels } from '../lessons'
import type { ViewProps } from '../views'

const LessonContent = defineAsyncComponent(() => import('../components/LessonContent.vue'))
const props = defineProps<ViewProps>()
const l = computed(() => labels[props.locale])
const route = useRoute()

const copy = computed(() => collection(props.locale,props.lessons))
const filterType = ref('')
const filterTopic = ref('')
const query = ref('')

const current = computed(() => props.lessons.find(item => !item.feature && item.id === Number(route.params.id)))
const results = computed(() => props.lessons.filter(item =>
  !item.feature && matchesFilter(item,filterType.value,filterTopic.value) &&
  [item[props.locale].title,describe(item,props.locale)].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())))
const matches = computed(() => steps.filter(({ key }) => {
  if (!matchesFilter(copy.value[key],filterType.value,filterTopic.value)) return false
  const title = key === 'learn' ? props.t.lesson.title : copy.value[key].title
  const keywords = key === 'enigma' ? 'Enigma Alan Turing WWII អេនីហ្គម៉ា អាឡាន ធួរីង' : ''
  return [title, copy.value[key].kind, copy.value[key].teaser, keywords].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())
}))
</script>

<template>
  <main class="desk dashboard" :class="{ reader: route.params.id }">
    <template v-if="route.params.id">
      <RouterLink to="/library">← {{ l.library }}</RouterLink>
      <div v-if="current" class="reading">
        <p class="label">{{ describe(current,locale) }}</p>
        <h1 tabindex="-1">{{ current[locale].title }}</h1>
        <LessonContent :body="current[locale].body" />
      </div>
      <h1 v-else tabindex="-1">{{ state === 'ready' ? l.missing : l[state] }}</h1>
    </template>
    <template v-else>
      <h1 tabindex="-1">{{ route.name === 'home' ? l.overview : l.library }}</h1>
      <section v-if="route.name === 'home'" class="feature">
        <div>
          <div class="kicker">{{ copy.enigma.kind }}</div>
          <h2>{{ copy.enigma.title }}</h2>
          <p>{{ copy.enigma.teaser }}</p>
          <RouterLink to="/stories/enigma">{{ copy.read }} <span aria-hidden="true">→</span></RouterLink>
        </div>
        <EnigmaArt />
      </section>
      <div class="catalog" :class="{wide:route.name==='library'}">
        <section class="panel">
          <h2 v-if="route.name==='home'">{{ l.library }}</h2>
          <input v-model="query" type="search" :aria-label="l.search" :placeholder="l.search">
          <ArticleFilter v-model:type="filterType" v-model:topic="filterTopic" :locale="locale" />
          <p v-if="state !== 'ready'" role="status">{{ l[state] }}</p>
          <p v-else-if="!results.length && !matches.length" role="status">{{ l.none }}</p>
          <RouterLink v-for="item in results" :key="item.id" class="lesson-link" :to="'/lessons/'+item.id">
            <span class="index">{{ item.standalone ? '◇' : String(item.number).padStart(2, '0') }}</span>
            <span><small>{{ describe(item,locale) }}</small>{{ item[locale].title }}</span>
          </RouterLink>
          <RouterLink v-for="step in matches" :key="step.key" :to="step.to" class="lesson-link">
            <span class="index">◇</span>
            <span><small>{{ copy[step.key].kind }}</small>{{ step.key === 'learn' ? t.lesson.title : copy[step.key].title }}</span>
          </RouterLink>
        </section>
        <aside v-if="route.name==='home'" class="panel practice">
          <div class="label">{{ copy.path }}</div>
          <h2>{{ copy.collection }}</h2>
          <p>{{ copy.intro }}</p>
          <RouterLink to="/paths/secret-messages">{{ copy.pathLink }} →</RouterLink>
        </aside>
      </div>
    </template>
  </main>
</template>
