import { expect, test } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from '../src/App.vue'

import { createMemoryHistory } from 'vue-router'
import { createAcademyRouter } from '../src/router'

async function renderPage(path: string) {
  const router = createAcademyRouter(createMemoryHistory())
  const app = createSSRApp(App).use(router)
  await router.push(path)
  await router.isReady()
  return renderToString(app)
}

test('home leads with history and offers an optional path', async () => {
  const html = await renderPage('/')
  expect(html).toContain('Learning dashboard')
  expect(html).toContain('href="/stories/enigma"')
  expect(html).toContain('Read the story')
  expect(html).toContain('href="/paths/secret-messages"')
  expect(html).toContain('CipherAcademy')
  expect(html).toContain('href="/missions"')
  expect(html).toContain('ខ្មែរ')
})

test('opens on the locker clue with three labeled choices and no solution', async () => {
  const html = await renderPage('/missions/locker')
  expect(html).toContain('moon, bird, moon')
  expect(html.match(/aria-label="Locker /g)).toHaveLength(3)
  expect(html).toContain('Show a hint')
  expect(html).not.toContain('Hint 1/3')
  expect(html).toContain('aria-label="Locker B, square, triangle, square"')
  expect(html).toContain('role="status"')
  expect(html).not.toContain('Dispatch recovered')
})

test('the mission list links to the playable locker', async () => {
  const html = await renderPage('/missions')
  expect(html).toContain('0/1 Solved')
  expect(html).toContain('href="/missions/locker"')
  expect(html).not.toContain('/missions/seal')
})

test('Learn offers a cipher experiment, a practice question and a mission link', async () => {
  const html = await renderPage('/learn')
  expect(html).toContain('How ciphers work')
  expect(html).toContain('moon, moon, bird')
  expect(html).toContain('square, square, triangle')
  expect(html).toContain('Swap the key')
  expect(html).toContain('circle, triangle, circle')
  expect(html).toContain('href="/missions/locker"')
})

test('the shared sidebar and library expose the interactive lesson without a published draft', async () => {
  const html = await renderPage('/library')
  expect(html).toContain('id="rail"')
  expect(html).toContain('href="/admin"')
  expect(html).toContain('aria-label="Search lessons"')
  expect(html).toContain('href="/learn"')
  expect(html).toContain('How ciphers work')
})

test('the optional path offers independent destinations in reading order', async () => {
  const html = (await renderPage('/paths/secret-messages')).split('<main')[1]!
  expect(html).toMatch(/href="\/stories\/enigma".*href="\/concepts\/encryption".*href="\/learn"/s)
  expect(html).not.toContain('disabled')
})

test('the history article includes sources and links to an independent concept', async () => {
  const story = (await renderPage('/stories/enigma')).split('<main')[1]!
  expect(story).toContain('Marian Rejewski')
  expect(story).toContain('Alan Turing')
  expect(story).toContain('memorials.iwm.org.uk')
  expect(story).toContain('href="/concepts/encryption"')
  const concept = (await renderPage('/concepts/encryption')).split('<main')[1]!
  expect(concept).toContain('Kampot')
  expect(concept).toContain('href="/learn"')
})

test('reading controls are available on articles and the interactive lesson', async () => {
  for (const path of ['/stories/enigma', '/learn', '/lessons/1']) {
    const html = await renderPage(path)
    expect(html).toContain('aria-label="Article text size"')
    expect(html).toMatch(/>Small<.*>Medium<.*>Large</)
    expect(html).toContain('Switch to dark mode')
  }
})
