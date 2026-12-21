import type { Lesson } from './lessons'
import type { UnwrapRef } from 'vue'
import type { useGame } from './composables/useGame'
import type { en } from './locales/en'
import type { km } from './locales/km'

export interface ViewProps {
  t: typeof en | typeof km
  locale: 'en' | 'km'
  game: UnwrapRef<ReturnType<typeof useGame>>
  lessons: Lesson[]
  state: 'loading' | 'ready' | 'error'
  missionAction: string
}
