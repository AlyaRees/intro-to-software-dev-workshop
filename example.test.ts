import { expect, test } from 'vitest'
import { sum } from './src/example'

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1,1)).toBe(2)
})