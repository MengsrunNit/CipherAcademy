import type { Lesson } from './lessons'
import { discovery } from './data/discovery'

export const types = ['lesson', 'story', 'biography', 'concept', 'experiment', 'application'] as const
export const topics = ['cryptography', 'history', 'mathematics', 'computing', 'everyday'] as const
export type ArticleType = typeof types[number]
export type Topic = typeof topics[number]
export type Feature = 'enigma' | 'encryption'

export const catalog = {
  en: {
    type: 'Content type', topic: 'Topic', placement: 'Placement', standalone: 'Standalone',
    course: 'In a module', chapter: 'Chapter', optional: 'Optional', module: 'Module', number: 'Lesson',
    lesson: 'Lesson', story: 'Story', biography: 'Biography', concept: 'Concept',
    experiment: 'Experiment', application: 'Real-world example',
    cryptography: 'Cryptography', history: 'History', mathematics: 'Mathematics',
    computing: 'Computer science', everyday: 'Everyday life',
    allTypes: 'All types', allTopics: 'All topics', filter: 'Filter articles',
    builtIn: 'Original', restore: 'Restore original', restorePrompt: 'Show the original article again? Your edits will remain in drafts.',
    note: 'Publishing updates the existing page. The original stays visible until then.',
    chapterHelp: 'Choose an existing number or enter a new one. Leave chapter blank to place a lesson directly in the module.'
  },
  km: {
    type: 'ប្រភេទខ្លឹមសារ', topic: 'ប្រធានបទ', placement: 'ទីតាំង', standalone: 'អត្ថបទឯករាជ្យ',
    course: 'ក្នុងផ្នែក', chapter: 'ជំពូក', optional: 'មិនចាំបាច់បំពេញ', module: 'ផ្នែក', number: 'មេរៀន',
    lesson: 'មេរៀន', story: 'រឿងរ៉ាវ', biography: 'ជីវប្រវត្តិ', concept: 'គោលគំនិត',
    experiment: 'ការសាកល្បង', application: 'ឧទាហរណ៍ជាក់ស្ដែង',
    cryptography: 'គ្រីបតូក្រាហ្វី', history: 'ប្រវត្តិសាស្ត្រ', mathematics: 'គណិតវិទ្យា',
    computing: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', everyday: 'ជីវិតប្រចាំថ្ងៃ',
    allTypes: 'គ្រប់ប្រភេទ', allTopics: 'គ្រប់ប្រធានបទ', filter: 'ចម្រាញ់អត្ថបទ',
    builtIn: 'អត្ថបទដើម', restore: 'បង្ហាញអត្ថបទដើមវិញ', restorePrompt: 'បង្ហាញអត្ថបទដើមវិញឬ? ការកែប្រែរបស់អ្នកនឹងរក្សាទុកជាសេចក្ដីព្រាង។',
    note: 'ពេលផ្សាយ អត្ថបទថ្មីនឹងបង្ហាញនៅលើទំព័រដដែល។ មុនពេលនោះ អ្នកអាននៅតែឃើញអត្ថបទដើម។',
    chapterHelp: 'ជ្រើសលេខដែលមានស្រាប់ ឬបញ្ចូលលេខថ្មី។ បើមិនបែងចែកជាជំពូកទេ ទុកប្រអប់ជំពូកឱ្យនៅទទេ។'
  }
}
type Locale = keyof typeof catalog

export function position(item: Lesson) {
  if (item.standalone) return '◇'
  return [item.module, item.chapter, item.number].filter(Boolean).join('.')
}

export function describe(item: Lesson, locale: Locale) {
  const c = catalog[locale]
  const parts: string[] = [c[item.type ?? 'lesson'], c[item.topic ?? 'cryptography']]
  if (!item.standalone) {
    if (!item.type || item.type === 'lesson') parts.shift()
    parts.push(c.module + ' ' + item.module)
    if (item.chapter) parts.push(c.chapter + ' ' + item.chapter)
    parts.push(c.number + ' ' + item.number)
  }
  return parts.join(' · ')
}

export function original(feature: Feature): Lesson {
  function translation(lang: Locale) {
    const article = discovery[lang][feature]
    const body = [article.opening, '> ' + article.question,
      ...article.sections.flatMap(section => ['## ' + section.heading, ...section.paragraphs])]
    return { title: article.title, body: body.join('\n\n') }
  }
  return {
    feature, standalone:true, module:1, number:1,
    type: feature === 'enigma' ? 'story' : 'concept',
    topic: feature === 'enigma' ? 'history' : 'cryptography',
    en: translation('en'), km: translation('km')
  }
}

export function matchesFilter(item: { type?: string; topic?: string }, type: string, topic: string) {
  return (!type || (item.type ?? 'lesson') === type) && (!topic || (item.topic ?? 'cryptography') === topic)
}

export function collection(locale: Locale, published: Lesson[]) {
  const base = discovery[locale]
  function entry(feature: Feature) {
    const item = published.find(row => row.feature === feature)
    const article = base[feature]
    return {
      ...article,
      title: item?.[locale].title ?? article.title,
      kind: item ? describe(item,locale) : article.kind,
      type: item?.type ?? (feature === 'enigma' ? 'story' : 'concept'),
      topic: item?.topic ?? (feature === 'enigma' ? 'history' : 'cryptography'),
      body: item?.[locale].body
    }
  }
  return {
    ...base, enigma: entry('enigma'), encryption: entry('encryption'),
    learn: { ...base.learn, type:'experiment' as const, topic:'cryptography' as const }
  }
}
