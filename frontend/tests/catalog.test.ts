import { expect, test } from 'vitest'
import { collection, describe, matchesFilter, original, position } from '../src/catalog'
import { order, type Lesson } from '../src/lessons'

const legacy: Lesson = {
  module: 1, number: 2, en: {title:'Example',body:''}, km:{title:'ឧទាហរណ៍',body:''}
}

test('older lessons keep their position, with chapter lessons before standalone articles', () => {
  const entries = [original('enigma'), {...legacy,chapter:2}, {...legacy,chapter:1}, legacy]
  expect(entries.sort(order).map(position)).toEqual(['1.2','1.1.2','1.2.2','◇'])
  expect(matchesFilter(legacy,'lesson','cryptography')).toBe(true)
  expect(describe({...legacy,chapter:2},'km')).toContain('ជំពូក 2')
})

test('history is a topic independent of article type and numbering', () => {
  const story = original('enigma')
  expect(matchesFilter(story,'story','history')).toBe(true)
  expect(matchesFilter(story,'concept','history')).toBe(false)
  expect(describe(story,'en')).toBe('Story · History')
  story.en.title = 'Edited'
  expect(collection('en',[story]).enigma.title).toBe('Edited')
  expect(collection('en',[]).enigma.title).not.toBe('Edited')
})
