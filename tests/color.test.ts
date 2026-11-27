import assert from 'node:assert/strict'
import { test } from 'node:test'
import { contrastRatio, hexToRgb, isHex, readableOn, rgbToHex } from '../src/app/lib/color.ts'

test('hex and rgb convert both ways', () => {
  assert.deepEqual(hexToRgb('#f4f854'), [244, 248, 84])
  assert.equal(rgbToHex([244, 248, 84]), '#f4f854')
  assert.equal(rgbToHex([300, -5, 0.4]), '#ff0000')
})

test('isHex accepts only #rrggbb', () => {
  assert.ok(isHex('#1C1c1c'))
  assert.ok(!isHex('#fff'))
  assert.ok(!isHex('1c1c1c'))
})

test('contrast ratio follows WCAG', () => {
  assert.equal(contrastRatio('#000000', '#ffffff').toFixed(0), '21')
  assert.equal(contrastRatio('#777777', '#777777'), 1)
})

test('readableOn picks ink on light and white on dark', () => {
  assert.equal(readableOn('#f4f854'), '#1c1c1c')
  assert.equal(readableOn('#1c1c1c'), '#ffffff')
})
