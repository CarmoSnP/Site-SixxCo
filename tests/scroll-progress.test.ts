import assert from 'node:assert/strict'
import { test } from 'node:test'
import { scrollProgress } from '../src/app/hooks/use-scroll-progress.ts'

test('enter mode maps element top from start to end of viewport', () => {
  assert.equal(scrollProgress({ top: 1000, height: 500 }, 1000, { start: 1, end: 0.2 }), 0)
  assert.equal(scrollProgress({ top: 600, height: 500 }, 1000, { start: 1, end: 0.2 }), 0.5)
  assert.equal(scrollProgress({ top: 200, height: 500 }, 1000, { start: 1, end: 0.2 }), 1)
  assert.equal(scrollProgress({ top: -400, height: 500 }, 1000, { start: 1, end: 0.2 }), 1)
})

test('pinned mode spans the extra scroll height', () => {
  assert.equal(scrollProgress({ top: 100, height: 3000 }, 1000, { pinned: true }), 0)
  assert.equal(scrollProgress({ top: -1000, height: 3000 }, 1000, { pinned: true }), 0.5)
  assert.equal(scrollProgress({ top: -2500, height: 3000 }, 1000, { pinned: true }), 1)
  assert.equal(scrollProgress({ top: 0, height: 800 }, 1000, { pinned: true }), 0)
})
