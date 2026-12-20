import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ISOTIPO, hexPath, placePiece, roundedPolygon } from '../src/app/lib/hex-path.ts'

test('hexágono arredondado tem 6 cantos curvos e fecha o caminho', () => {
  const d = hexPath(0, 0, 100)
  assert.match(d, /^M/)
  assert.equal(d.match(/Q/g)?.length, 6)
  assert.match(d, /Z$/)
})

test('o primeiro canto fica no raio certo (rot 0 = vértice à direita)', () => {
  const [, x, y] = hexPath(0, 0, 100).match(/Q(-?[\d.]+),(-?[\d.]+)/) ?? []
  assert.equal(Number(x), 100)
  assert.equal(Number(y), 0)
})

test('canto arredondado nunca passa de 45% da aresta', () => {
  const d = roundedPolygon([[0, 0], [10, 0], [10, 10], [0, 10]], 100)
  assert.match(d, /^M0\.0,4\.5 Q0\.0,0\.0 4\.5,0\.0/)
})

test('peça do símbolo é centralizada, escalada e girada em volta do centro', () => {
  const [w, h] = ISOTIPO.size
  assert.deepEqual(placePiece([[w / 2, h / 2]], 0.5, 30, 100, 200), [[100, 200]])
  const [[x, y]] = placePiece([[w, h / 2]], 0.5, 90, 0, 0)
  assert.ok(Math.abs(x) < 1e-9 && Math.abs(y - 250) < 1e-9)
})
