<script setup lang="ts">
import { computed } from 'vue'
import { catalog, topics, types } from '../catalog'
const props = defineProps<{ locale: 'en' | 'km' }>()
const type = defineModel<string>('type', {required:true})
const topic = defineModel<string>('topic', {required:true})
const c = computed(() => catalog[props.locale])
</script>

<template>
  <div class="article-filter" role="group" :aria-label="c.filter">
    <select v-model="type" :aria-label="c.allTypes">
      <option value="">{{ c.allTypes }}</option>
      <option v-for="key in types" :key="key" :value="key">{{ c[key] }}</option>
    </select>
    <select v-model="topic" :aria-label="c.allTopics">
      <option value="">{{ c.allTopics }}</option>
      <option v-for="key in topics" :key="key" :value="key">{{ c[key] }}</option>
    </select>
  </div>
</template>
