<script setup lang="ts">
import { ref, watch } from 'vue'
import DOMPurify from 'dompurify'
import type { LessonBody } from '../lessons'

const props = defineProps<{ body: LessonBody }>()
const html = ref('')
watch(() => props.body, async (body, _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  html.value = ''
  let markup: string
  if (typeof body === 'string') {
    const { markdown } = await import('../markdown')
    markup = markdown.render(body)
  } else {
    const { renderDocument } = await import('../richText')
    markup = renderDocument(body)
  }
  if (active) html.value = DOMPurify.sanitize(markup, { USE_PROFILES: { html: true }, FORBID_ATTR: ['style'] })
}, { immediate: true })
</script>

<template>
  <div v-html="html" />
</template>
