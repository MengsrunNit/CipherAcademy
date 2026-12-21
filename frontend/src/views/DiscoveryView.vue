<script setup lang="ts">
import { defineAsyncComponent, computed, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { collection } from '../catalog'
import { sources, steps } from '../data/discovery'
import EnigmaArt from '../components/EnigmaArt.vue'
import type { ViewProps } from '../views'

const LessonContent = defineAsyncComponent(() => import('../components/LessonContent.vue'))
const props = defineProps<ViewProps>()
const route = useRoute()
const copy = computed(() => collection(props.locale,props.lessons))
const article = computed(() => route.name === 'enigma' ? copy.value.enigma :
  route.name === 'encryption' ? copy.value.encryption : null)
const related = computed(() => steps.filter(step => step.key !== route.name))

// Keep the same story section in view when a translation changes its height.
watch(() => props.locale, async () => {
  const anchor = Array.from(document.querySelectorAll('.discovery section'))
    .find(section => section.getBoundingClientRect().bottom > 0)
  if (!anchor || anchor.getBoundingClientRect().top > 0) return
  const top = anchor.getBoundingClientRect().top
  await nextTick()
  window.scrollBy(0, anchor.getBoundingClientRect().top - top)
})
</script>

<template>
  <main class="desk dashboard discovery" :class="{ reader: article }">
    <RouterLink v-if="article" to="/paths/secret-messages">← {{ copy.collection }}</RouterLink>
    <article v-if="article" class="reading">
      <div class="label">{{ article.kind }}</div>
      <h1 tabindex="-1">{{ article.title }}</h1>
      <template v-if="article.body !== undefined">
        <EnigmaArt v-if="route.name === 'enigma'" class="machine" />
        <LessonContent :body="article.body" />
      </template>
      <template v-else>
        <p>{{ article.opening }}</p>
        <blockquote>{{ article.question }}</blockquote>
        <section v-for="(section, index) in article.sections" :key="index">
          <h2>{{ section.heading }}</h2>
          <EnigmaArt v-if="!index && route.name === 'enigma'" class="machine" />
          <p v-for="(text, i) in section.paragraphs" :key="i">{{ text }}</p>
        </section>
      </template>
      <figure v-if="route.name === 'encryption'">
        <div class="journey">
          <div v-for="(part, i) in copy.diagram" :key="i">
            <span aria-hidden="true">{{ i === 1 ? '••• •••' : locale === 'en' ? 'Cake' : 'នំ' }}</span>
            {{ part }}
          </div>
        </div>
        <figcaption>{{ copy.caption }}</figcaption>
      </figure>
      <details v-if="route.name === 'enigma'">
        <summary>{{ copy.references }}</summary>
        <ul><li v-for="source in sources" :key="source.url"><a :href="source.url" lang="en">{{ source.name }}</a></li></ul>
      </details>
    </article>
    <template v-else>
      <div class="label">{{ copy.path }}</div>
      <h1 tabindex="-1">{{ copy.collection }}</h1>
      <p>{{ copy.intro }}</p>
    </template>
    <section class="panel">
      <h2 v-if="article">{{ copy.more }}</h2>
      <RouterLink v-for="(step, i) in related" :key="step.key" :to="step.to" class="lesson-link">
        <span class="index">{{ article ? '◇' : '0' + (i+1) }}</span>
        <span><small>{{ copy[step.key].kind }}</small>
          {{ step.key === 'learn' ? t.lesson.title : copy[step.key].title }}
          <small>{{ copy[step.key].teaser }}</small>
        </span>
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.panel { margin-top: var(--gap); }
.machine { float: right; width: 36%; margin: 0 0 16px 24px; border-radius: 16px; background: #214ba8; }
summary { cursor: pointer; color: var(--blue); font-weight: 600; }
details { font-size: .9em; }
.journey { display: flex; justify-content: space-around; text-align: center; gap: 12px; background: var(--soft); padding: 24px; border-radius: 16px; }
.journey div { flex: 1; }
.journey span { display: block; font-weight: 700; color: var(--blue); }
@media(max-width: 600px) {
  .machine { float: none; width: 100%; margin: 0 0 16px; }
  .journey { flex-direction: column; }
}
</style>
