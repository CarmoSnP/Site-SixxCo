import assert from 'node:assert/strict'
import { test } from 'node:test'
import { hasCaseStudy, nextCaseStudy } from '../src/app/services/projects.ts'
import type { Project } from '../src/app/types/project.ts'

const make = (id: string, extra: Partial<Project> = {}): Project =>
  ({ id, title: id, client: id, category: 'design', year: 2026, summary: '', ...extra })

test('only projects with a cover and no external url get a case study', () => {
  assert.ok(hasCaseStudy(make('a', { cover: '/a.webp' })))
  assert.ok(!hasCaseStudy(make('b')))
  assert.ok(!hasCaseStudy(make('c', { cover: '/c.webp', url: 'https://c.com' })))
})

test('next case study cycles and skips projects without a page', () => {
  const list = [make('a', { cover: '/a' }), make('x'), make('b', { cover: '/b' })]
  assert.equal(nextCaseStudy(list, 'a')?.id, 'b')
  assert.equal(nextCaseStudy(list, 'b')?.id, 'a')
  assert.equal(nextCaseStudy(list, 'x'), undefined)
  assert.equal(nextCaseStudy([make('a', { cover: '/a' })], 'a'), undefined)
})
