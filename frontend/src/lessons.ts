import type { ArticleType, Topic, Feature } from './catalog'
import type { JSONContent } from '@tiptap/core'

export type LessonBody = string | JSONContent

export interface Lesson {
  id?: number
  revision?: number
  type?: ArticleType
  topic?: Topic
  feature?: Feature
  standalone?: boolean
  chapter?: number | ''
  module?: number
  number?: number
  en: { title: string; body: LessonBody }
  km: { title: string; body: LessonBody }
  status?: 'draft' | 'live' | 'changed'
}


export const order = (a: Lesson, b: Lesson) => Number(!!a.standalone) - Number(!!b.standalone) ||
  (a.standalone ? (a.id ?? 0) - (b.id ?? 0) :
    (a.module ?? 0) - (b.module ?? 0) || Number(a.chapter || 0) - Number(b.chapter || 0) || (a.number ?? 0) - (b.number ?? 0))

export async function request<T>(path: string, data?: object): Promise<T> {
  const response = await fetch('/api/' + path, {
    method: data ? 'POST' : 'GET',
    headers: { 'X-Academy': 'editor', 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!response.ok) throw response.status
  return response.json()
}

export const labels = {
  en: {
    menu:'Menu', close:'Close menu', overview:'Overview', read:'Open lesson', 
    explore:'Explore how a secret message changes when you switch the key.',
    dashboard:'Learning dashboard', editor:'Article editor', module:'Module', number:'Lesson',
    library:'Lesson library', loading:'Loading lessons…', empty:'No lessons published yet.',
    error:'Could not load lessons. Check the API server.', missing:'This lesson is unavailable.',
    intro:'Sign in to write, edit and publish articles.', show:'Show password', hide:'Hide password',
    offline:'Can’t reach the lesson server. Check that it’s running and try again.',
    incorrect:'Incorrect password. Please try again.', signing:'Signing in…',
    sign:'Sign in', out:'Sign out', password:'Admin password', add:'+ New article',
    title:'Title', body:'Article content', preview:'Preview', edit:'Edit',
    save:'Save draft', publish:'Publish', withdraw:'Unpublish', saved:'Saved',
    draft:'Draft', live:'Published', changed:'Unpublished edits', unnamed:'Untitled',
    invalid:'Check the numbers and titles. Publishing requires a title and content in both languages.',
    denied:'Sign-in failed or session expired.', retry:'Too many attempts. Try again in a minute.',
    conflict:'Newer edits exist. Copy your changes before reloading.',
    discard:'Discard unsaved changes?', failed:'Request failed. Check the server and try again.',
    ready:'Read a lesson, explore a cipher or try a mission.', activity:'Interactive lesson',
    search:'Search lessons', none:'No matching lessons', confirm:'Remove this lesson from public view?',
    large:'Lesson is too long. Shorten the text before saving.'
  },
  km: {
    menu:'ម៉ឺនុយ', close:'បិទម៉ឺនុយ', overview:'ទិដ្ឋភាពទូទៅ', read:'បើកមេរៀន', 
    explore:'សាកប្ដូរសោ ហើយមើលថាតើសារសម្ងាត់ប្រែប្រួលយ៉ាងដូចម្ដេច។',
    dashboard:'ផ្ទាំងសិក្សា', editor:'កែសម្រួលអត្ថបទ', module:'ផ្នែក', number:'មេរៀន',
    library:'បណ្ណាល័យមេរៀន', loading:'កំពុងផ្ទុកមេរៀន…', empty:'មិនទាន់មានមេរៀនដែលបានផ្សាយទេ។',
    error:'មិនអាចផ្ទុកមេរៀនបានទេ។ សូមពិនិត្យម៉ាស៊ីនមេ។', missing:'មិនអាចបើកមេរៀននេះបានទេ។',
    intro:'ចូលគណនីដើម្បីសរសេរ កែសម្រួល និងផ្សាយអត្ថបទ។', show:'បង្ហាញពាក្យសម្ងាត់', hide:'លាក់ពាក្យសម្ងាត់',
    offline:'មិនអាចភ្ជាប់ទៅម៉ាស៊ីនមេបានទេ។ សូមពិនិត្យថាម៉ាស៊ីនមេកំពុងដំណើរការ រួចសាកម្ដងទៀត។',
    incorrect:'ពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ។ សូមសាកម្ដងទៀត។', signing:'កំពុងចូលគណនី…',
    sign:'ចូលគណនី', out:'ចាកចេញ', password:'ពាក្យសម្ងាត់អ្នកគ្រប់គ្រង', add:'+ បង្កើតអត្ថបទ',
    title:'ចំណងជើង', body:'ខ្លឹមសារអត្ថបទ', preview:'មើលជាមុន', edit:'កែសម្រួល',
    save:'រក្សាទុកសេចក្ដីព្រាង', publish:'ផ្សាយ', withdraw:'ដកចេញពីការផ្សាយ', saved:'បានរក្សាទុក',
    draft:'សេចក្ដីព្រាង', live:'បានផ្សាយ', changed:'ការកែប្រែមិនទាន់ផ្សាយ', unnamed:'គ្មានចំណងជើង',
    invalid:'សូមពិនិត្យលេខ និងចំណងជើង។ ត្រូវមានចំណងជើង និងខ្លឹមសារទាំងពីរភាសាដើម្បីផ្សាយ។',
    denied:'ចូលគណនីមិនបាន ឬផុតពេលប្រើប្រាស់។', retry:'សូមសាកម្ដងទៀតនៅមួយនាទីក្រោយ។',
    conflict:'មានការកែប្រែថ្មីជាងនេះ។ សូមចម្លងអត្ថបទរបស់អ្នកមុនផ្ទុកទំព័រឡើងវិញ។',
    discard:'បោះបង់ការកែប្រែដែលមិនបានរក្សាទុកឬ?', failed:'មានបញ្ហា។ សូមពិនិត្យម៉ាស៊ីនមេ ហើយសាកម្ដងទៀត។',
    ready:'អានមេរៀន ស្វែងយល់ពីកូដសម្ងាត់ ឬសាកល្បងបេសកកម្ម។', activity:'មេរៀនអន្តរកម្ម',
    search:'ស្វែងរកមេរៀន', none:'រកមេរៀនមិនឃើញ', confirm:'ឈប់ផ្សាយមេរៀននេះឬ?',
    large:'មេរៀនវែងពេក។ សូមកាត់ខ្លឹមសារខ្លះមុនរក្សាទុក។'
  }
}
