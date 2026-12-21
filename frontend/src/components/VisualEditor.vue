<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import { extensions } from '../richText'
import { markdown } from '../markdown'
import type { LessonBody } from '../lessons'

const props = defineProps<{
  modelValue: LessonBody
  locale: 'en' | 'km'
  lang: 'en' | 'km'
  label: string
  busy: boolean
}>()
const emit = defineEmits<{
  'update:modelValue': [LessonBody]
  uploading: [boolean]
}>()
const copy = {
  en: {
    heading:'Heading', sub:'Subheading', bold:'Bold', italic:'Italic', underline:'Underline',
    list:'Bullet list', ordered:'Numbered list', quote:'Quote', link:'Link', url:'Link URL (leave blank to remove)',
    undo:'Undo', redo:'Redo', image:'Image', caption:'Caption', alt:'Image description (alt text)',
    size:'Width', align:'Alignment', left:'Left', center:'Center', right:'Right', remove:'Remove image',
    help:'Insert, drop or paste a JPEG, PNG or WebP up to 8 MB. Select an image to edit it.',
    loading:'Uploading image…', error:'Upload failed. Check the image, your connection and sign-in.',
    table:'Insert table', row:'Add row', column:'Add column', deleteTable:'Remove table'
  },
  km: {
    heading:'ចំណងជើង', sub:'ចំណងជើងរង', bold:'អក្សរដិត', italic:'អក្សរទ្រេត', underline:'គូសបន្ទាត់ក្រោម',
    list:'បញ្ជីចំណុច', ordered:'បញ្ជីលេខ', quote:'សម្រង់', link:'តំណ', url:'អាសយដ្ឋានតំណ (ទុកទទេដើម្បីលុប)',
    undo:'មិនធ្វើវិញ', redo:'ធ្វើឡើងវិញ', image:'រូបភាព', caption:'ចំណងជើងរូបភាព', alt:'អត្ថបទពិពណ៌នារូបភាព',
    size:'ទទឹង', align:'ទីតាំង', left:'ឆ្វេង', center:'កណ្ដាល', right:'ស្ដាំ', remove:'ដករូបភាពចេញ',
    help:'បញ្ចូល អូស ឬបិទភ្ជាប់រូបភាព JPEG, PNG ឬ WebP ទំហំរហូតដល់ ៨ MB។ ជ្រើសរូបភាពដើម្បីកែ។',
    loading:'កំពុងបង្ហោះរូបភាព…', error:'បង្ហោះមិនបាន។ សូមពិនិត្យរូបភាព ការតភ្ជាប់ និងគណនី។',
    table:'បញ្ចូលតារាង', row:'បន្ថែមជួរដេក', column:'បន្ថែមជួរឈរ', deleteTable:'លុបតារាង'
  }
}
const t = computed(() => copy[props.locale])
const file = ref<HTMLInputElement>()
const progress = ref<'loading'|'error'>()
const editor = useEditor({
  extensions,
  content: typeof props.modelValue === 'string' ? markdown.render(props.modelValue) : props.modelValue,
  editorProps: {
    attributes: { role:'textbox', 'aria-multiline':'true', 'aria-label':props.label, lang:props.lang },
    handlePaste(_, event) { return insertFiles(event.clipboardData?.files) },
    handleDrop(view, event, _, moved) {
      if (moved) return false
      const point = view.posAtCoords({ left:event.clientX, top:event.clientY })
      return insertFiles(event.dataTransfer?.files, point?.pos)
    }
  },
  onUpdate({ editor }) { emit('update:modelValue', editor.getJSON()) }
})
watch(() => props.label, label => editor.value?.view.dom.setAttribute('aria-label', label))
watch(() => props.busy, busy => editor.value?.setEditable(!busy, false))
const image = computed(() => editor.value?.isActive('figure') ? editor.value.getAttributes('figure') : null)

function insertFiles(files?: FileList | null, pos?: number) {
  if (!files?.length) return false
  if (!props.busy && progress.value !== 'loading') void upload(Array.from(files), pos)
  return true
}
async function upload(files: File[], pos?: number) {
  const ed = editor.value
  if (!ed) return
  progress.value = 'loading'
  emit('uploading', true)
  try {
    if (pos !== undefined) ed.commands.setTextSelection(pos)
    for (const image of files) {
      if (image.size > 8 * 1024 * 1024 || !['image/png','image/jpeg','image/webp'].includes(image.type)) throw Error()
      const response = await fetch('/api/images', { method:'POST', headers:{'X-Academy':'editor'}, body:image })
      if (!response.ok) throw Error()
      const { src } = await response.json()
      if (ed.isDestroyed) return
      ed.commands.insertContent({ type:'figure', attrs:{src} })
    }
    progress.value = undefined
  } catch { progress.value = 'error' }
  finally { emit('uploading', false) }
}
function link() {
  const ed = editor.value!
  const url = window.prompt(t.value.url, ed.getAttributes('link').href || '')
  if (url === null) return
  const chain = ed.chain().focus().extendMarkRange('link')
  if (url.trim()) chain.setLink({ href:url.trim() }).run()
  else chain.unsetLink().run()
}
function attr(key: string, event: Event) {
  editor.value?.commands.updateAttributes('figure', { [key]:(event.target as HTMLInputElement).value })
}
</script>

<template>
  <div v-if="editor" class="composer">
    <div class="format" role="group" :aria-label="label">
      <button :aria-label="t.undo" :title="t.undo" :disabled="!editor.can().undo()" @click="editor.chain().focus().undo().run()">↶</button>
      <button :aria-label="t.redo" :title="t.redo" :disabled="!editor.can().redo()" @click="editor.chain().focus().redo().run()">↷</button>
      <button v-for="level in ([2,3] as const)" :key="level" :title="level===2?t.heading:t.sub"
        :aria-pressed="editor.isActive('heading',{level})" @click="editor.chain().focus().toggleHeading({level}).run()">H{{ level }}</button>
      <button :aria-label="t.bold" :title="t.bold" :aria-pressed="editor.isActive('bold')" @click="editor.chain().focus().toggleBold().run()"><b>B</b></button>
      <button :aria-label="t.italic" :title="t.italic" :aria-pressed="editor.isActive('italic')" @click="editor.chain().focus().toggleItalic().run()"><i>I</i></button>
      <button :aria-label="t.underline" :title="t.underline" :aria-pressed="editor.isActive('underline')" @click="editor.chain().focus().toggleUnderline().run()"><u>U</u></button>
      <button :aria-label="t.list" :title="t.list" :aria-pressed="editor.isActive('bulletList')" @click="editor.chain().focus().toggleBulletList().run()">• ≡</button>
      <button :aria-label="t.ordered" :title="t.ordered" :aria-pressed="editor.isActive('orderedList')" @click="editor.chain().focus().toggleOrderedList().run()">1 ≡</button>
      <button :aria-label="t.quote" :title="t.quote" :aria-pressed="editor.isActive('blockquote')" @click="editor.chain().focus().toggleBlockquote().run()">❝</button>
      <button :aria-pressed="editor.isActive('link')" @click="link">{{ t.link }}</button>
      <button :aria-label="t.table" :title="t.table" @click="editor.chain().focus().insertTable({rows:3,cols:2}).run()">⊞</button>
      <button class="primary" @click="file?.click()">+ {{ t.image }}</button>
      <input ref="file" hidden type="file" multiple accept="image/png,image/jpeg,image/webp"
        @change="insertFiles(file?.files); file!.value=''">
      <template v-if="editor.isActive('table')">
        <button @click="editor.chain().focus().addRowAfter().run()">{{ t.row }}</button>
        <button @click="editor.chain().focus().addColumnAfter().run()">{{ t.column }}</button>
        <button @click="editor.chain().focus().deleteTable().run()">{{ t.deleteTable }}</button>
      </template>
    </div>
    <p role="status">{{ progress ? t[progress] : t.help }}</p>
    <div v-if="image" class="figure-options">
      <label>{{ t.alt }}<input :value="image.alt" @input="attr('alt',$event)"></label>
      <label>{{ t.caption }}<input :value="image.caption" @input="attr('caption',$event)"></label>
      <label>{{ t.size }}
        <select :value="image.size" @change="attr('size',$event)">
          <option v-for="size in [25,50,75,100]" :key="size" :value="size">{{ size }}%</option>
        </select>
      </label>
      <label>{{ t.align }}
        <select :value="image.align" @change="attr('align',$event)">
          <option v-for="side in (['left','center','right'] as const)" :key="side" :value="side">{{ t[side] }}</option>
        </select>
      </label>
      <button @click="editor.chain().focus().deleteSelection().run()">{{ t.remove }}</button>
    </div>
    <EditorContent class="reading" :editor="editor" />
  </div>
</template>
