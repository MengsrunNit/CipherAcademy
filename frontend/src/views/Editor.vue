<script setup lang="ts">
import { defineAsyncComponent, computed, onMounted, onUnmounted, ref } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import { labels, order, request, type Lesson } from '../lessons'
import ArticleFilter from '../components/ArticleFilter.vue'
import { catalog, describe, matchesFilter, original, topics, types } from '../catalog'
import type { ViewProps } from '../views'

const LessonContent = defineAsyncComponent(() => import('../components/LessonContent.vue'))
const VisualEditor = defineAsyncComponent(() => import('../components/VisualEditor.vue'))
const uploading = ref(false)
const editSession = ref(0)
const props = defineProps<ViewProps>()
const emit = defineEmits<{ published: [] }>()
const l = computed(() => labels[props.locale])
const password = ref('')
const reveal = ref(false)
const items = ref<Lesson[]>([])
const c = computed(() => catalog[props.locale])
const filterType = ref('')
const filterTopic = ref('')
const filtered = computed(() => items.value.filter(i => matchesFilter(i,filterType.value,filterTopic.value)))
const modules = computed(() => [...new Set(items.value.filter(i => !i.standalone).map(i => i.module))])
const chapters = computed(() => [...new Set(items.value.filter(i => !i.standalone && i.module === form.value?.module && i.chapter).map(i => i.chapter))])
const signed = ref(false)
const busy = ref(false)
const message = ref<keyof typeof labels.en>()
const lang = ref(props.locale)
const preview = ref(false)
const form = ref<Lesson>()
const snapshot = ref('')
const dirty = computed(() => !!form.value && JSON.stringify(form.value) !== snapshot.value)
const canLeave = () => (!dirty.value && !uploading.value) || confirm(l.value.discard)
onBeforeRouteLeave(canLeave)
function warn(event: BeforeUnloadEvent) {
  if (dirty.value || uploading.value) event.preventDefault()
}
onMounted(() => {
  window.addEventListener('beforeunload', warn)
  run(load, true)
})
onUnmounted(() => window.removeEventListener('beforeunload', warn))

async function run(task: () => Promise<void>, initial = false) {
  busy.value = true
  message.value = undefined
  try { await task() }
  catch (e) {
    if (e === 401) {
      signed.value = false
      if (!initial) message.value = task === login ? 'incorrect' : 'denied'
    } else if (!signed.value && (e instanceof TypeError || e === 502 || e === 503 || e === 504 || e === 500)) {
      message.value = 'offline'
    } else message.value = e === 429 ? 'retry' : e === 422 ? 'invalid' : e === 409 ? 'conflict' : e === 413 ? 'large' : 'failed'
  } finally { busy.value = false }
}

function select(item?: Lesson) {
  if (!canLeave()) return
  editSession.value++
  form.value = item ? JSON.parse(JSON.stringify(item)) : {
    module: 1, number: Math.max(0,...items.value.filter(i => !i.standalone && i.module === 1 && !i.chapter).map(i => i.number ?? 0)) + 1,
    type:'lesson', topic:'cryptography', standalone:false,
    en: {title:'',body:''}, km: {title:'',body:''}
  }
  snapshot.value = JSON.stringify(form.value)
  preview.value = false
  message.value = undefined
}
async function load() {
  const rows = await request<Lesson[]>('admin')
  for (const feature of ['enigma','encryption'] as const) {
    if (!rows.some(row => row.feature === feature)) rows.push(original(feature))
  }
  items.value = rows.map(item => Object.assign({
    module:1, number:1, type:'lesson' as const, topic:'cryptography' as const, standalone:false
  },item)).sort(order)
  signed.value = true
  if (!form.value) select(items.value[0])
}
async function login() {
  reveal.value = false
  const secret = password.value
  password.value = ''
  await request('login', {password: secret})
  await load()
}
async function logout() {
  if (!canLeave()) return
  await request('logout', {})
  signed.value = false
  form.value = undefined
  items.value = []
}
async function save(action: 'save'|'publish'|'withdraw') {
  if (!form.value || (action === 'withdraw' && !confirm(form.value.feature ? c.value.restorePrompt : l.value.confirm))) return
  const result = await request<{id:number;revision:number}>('admin', {...form.value, action})
  if (action !== 'save') emit('published')
  Object.assign(form.value, result)
  snapshot.value = JSON.stringify(form.value)
  await load()
  const saved = items.value.find(i => i.id === result.id)
  if (saved && !matchesFilter(saved,filterType.value,filterTopic.value)) {
    filterType.value = ''
    filterTopic.value = ''
  }
  select(saved)
  message.value = 'saved'
}
</script>

<template>
  <main v-if="!signed" class="access">
    <form @submit.prevent="run(login)">
      <svg width="88" height="68" viewBox="0 0 88 68" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true">
        <path fill="#e2ebff" d="M5 17h78v44H5z"/>
        <path fill="white" d="M9 11Q28 5 44 16Q60 5 79 11v44Q60 49 44 60Q28 49 9 55Z"/>
        <path d="M44 16v44M16 22l19 2m-19 6 19 2m-19 6 12 1m24-15 19-2m-19 10 19-2"/>
        <path stroke="var(--red)" stroke-width="4" d="M58 43v-6a8 8 0 0 1 16 0v6"/>
        <rect x="53" y="42" width="26" height="21" rx="4" fill="var(--red)" stroke="white"/>
        <path stroke="white" stroke-width="3" stroke-linecap="round" d="M66 51v4"/>
      </svg>
      <h1 tabindex="-1">{{ l.editor }}</h1>
      <p>{{ l.intro }}</p>
      <label for="admin-secret">{{ l.password }}</label>
      <div class="secret">
        <input id="admin-secret" v-model="password" required :type="reveal ? 'text' : 'password'"
               autocomplete="current-password" :aria-invalid="message === 'incorrect'" aria-describedby="sign-error">
        <button type="button" :aria-label="reveal ? l.hide : l.show" @click="reveal = !reveal">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>
            <path v-if="reveal" d="M3 3l18 18"/>
          </svg>
        </button>
      </div>
      <div role="alert" id="sign-error">{{ message ? l[message] : '' }}</div>
      <button class="enter" :disabled="busy">{{ busy ? l.signing : l.sign }} <span aria-hidden="true">→</span></button>
    </form>
    <RouterLink to="/">← {{ l.dashboard }}</RouterLink>
  </main>
  <main v-else class="desk authoring">
    <div class="tools">
      <h1 tabindex="-1">{{ l.editor }}</h1>
      <button :disabled="busy || uploading" @click="run(logout)">{{ l.out }}</button>
    </div>
    <p role="status">{{ message ? l[message] : '' }}</p>
    <fieldset v-if="form" class="grid editor" :disabled="busy || uploading">
      <aside>
        <button class="primary" @click="select()">{{ l.add }}</button>
        <ArticleFilter v-model:type="filterType" v-model:topic="filterTopic" :locale="locale" />
        <p v-if="!filtered.length">{{ l.none }}</p>
        <button v-for="item in filtered" :key="item.id ?? item.feature" class="entry"
                :aria-pressed="item.id != null ? item.id === form.id : item.feature === form.feature" @click="select(item)">
          <small>{{ item.status ? l[item.status] : c.builtIn }}</small>
          {{ item[locale].title || l.unnamed }}
          <small>{{ describe(item,locale) }}</small>
        </button>
      </aside>
      <section>
        <div class="classification">
          <label>{{ c.type }}
            <select v-model="form.type"><option v-for="key in types" :key="key" :value="key">{{ c[key] }}</option></select>
          </label>
          <label>{{ c.topic }}
            <select v-model="form.topic"><option v-for="key in topics" :key="key" :value="key">{{ c[key] }}</option></select>
          </label>
          <label>{{ c.placement }}
            <select v-model="form.standalone">
              <option :value="false">{{ c.course }}</option>
              <option :value="true">{{ c.standalone }}</option>
            </select>
          </label>
          <template v-if="!form.standalone">
            <label>{{ c.module }}<input v-model.number="form.module" list="modules" type="number" min="1" max="999" required></label>
            <datalist id="modules"><option v-for="n in modules" :key="n" :value="n"/></datalist>
            <label>{{ c.chapter }}<input v-model.number="form.chapter" list="chapters" type="number" min="1" max="999" :placeholder="c.optional"></label>
            <datalist id="chapters"><option v-for="n in chapters" :key="n" :value="n"/></datalist>
            <label>{{ c.number }}<input v-model.number="form.number" type="number" min="1" max="999" required></label>
          </template>
        </div>
        <p v-if="!form.standalone" class="editor-help">{{ c.chapterHelp }}</p>
        <p v-if="form.feature" class="editor-help">{{ c.note }}</p>
        <div class="tools">
          <button :aria-pressed="lang === 'en'" lang="en" @click="lang='en'">English</button>
          <button :aria-pressed="lang === 'km'" lang="km" @click="lang='km'">ខ្មែរ</button>
          <button @click="preview=!preview">{{ preview ? l.edit : l.preview }}</button>
        </div>
        <div v-if="preview" class="reading" :lang="lang">
          <div class="label">{{ describe(form,lang) }}</div>
          <h2 class="preview-title">{{ form[lang].title }}</h2>
          <LessonContent :body="form[lang].body" />
        </div>
        <template v-else>
          <label>{{ l.title }}<input v-model="form[lang].title" :lang="lang" maxlength="200"></label>
          <VisualEditor :key="[editSession,lang].join('-')" v-model="form[lang].body"
            :lang="lang" :locale="locale" :label="l.body" :busy="busy || uploading"
            @uploading="uploading = $event" />
        </template>
        <div class="tools">
          <button @click="run(() => save('save'))">{{ l.save }}<span v-if="dirty" aria-hidden="true"> *</span></button>
          <button class="primary" @click="run(() => save('publish'))">{{ l.publish }}</button>
          <button v-if="form.status && form.status !== 'draft'" @click="run(() => save('withdraw'))">{{ form.feature ? c.restore : l.withdraw }}</button>
        </div>
      </section>
    </fieldset>
  </main>
</template>
