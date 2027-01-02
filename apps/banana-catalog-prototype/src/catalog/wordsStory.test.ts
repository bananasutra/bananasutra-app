import assert from 'node:assert/strict'
import test from 'node:test'
import type { SongCatalogItem } from './types'
import { wordsCardStoryBadge } from './wordsStory'

const song = (stage: string, extra: Partial<SongCatalogItem> = {}) =>
  ({ lyrics_pipeline_status: stage, ...extra }) as SongCatalogItem

test('songs being written or still in Suno are new seedlings', () => {
  for (const stage of ['NEW', 'NEW READY', 'SUNO', 'SUNO READY']) assert.equal(wordsCardStoryBadge(song(stage)), 'seedling')
})

test('dubbed songs that are not out yet are in the works', () => {
  for (const stage of ['LANDR', 'LANDR READY', 'iCLOUD', 'iCLOUD READY']) assert.equal(wordsCardStoryBadge(song(stage)), 'works')
})

test('parked, published and redirected songs have no badge', () => {
  for (const stage of ['PARK', 'PUBLISHED', 'REDIRECTED', '']) assert.equal(wordsCardStoryBadge(song(stage)), null)
})

test('no badge once the song can be heard', () => {
  assert.equal(wordsCardStoryBadge(song('SUNO READY', { has_youtube_video: true })), null)
})
