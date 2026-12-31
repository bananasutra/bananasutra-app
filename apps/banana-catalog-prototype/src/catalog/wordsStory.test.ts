import assert from 'node:assert/strict'
import test from 'node:test'
import type { SongCatalogItem } from './types'
import { wordsCardStoryBadge } from './wordsStory'

const song = (stage: string, extra: Partial<SongCatalogItem> = {}) =>
  ({ lyrics_pipeline_status: stage, ...extra }) as SongCatalogItem

test('NEW, SUNO and SUNO READY songs are new seedlings', () => {
  for (const stage of ['NEW', 'SUNO', 'SUNO READY']) assert.equal(wordsCardStoryBadge(song(stage)), 'seedling')
})

test('LANDR and LANDR READY songs are in the works', () => {
  for (const stage of ['LANDR', 'LANDR READY']) assert.equal(wordsCardStoryBadge(song(stage)), 'works')
})

test('no badge once the song can be heard', () => {
  assert.equal(wordsCardStoryBadge(song('SUNO READY', { has_youtube_video: true })), null)
})
