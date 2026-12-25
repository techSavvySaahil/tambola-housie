import { expect, it, vi } from 'vitest'
import { newGame, draw, numbers, restore, save } from './utils'

it('shuffles 1–90 without modifying the board', () => {
  const game = newGame()
  const ordered = Array.from({ length: 90 }, (_, i) => i + 1)
  expect(numbers).toEqual(ordered)
  expect([...game.remaining].sort((a, b) => a - b)).toEqual(ordered)
  expect(game.called).toEqual([])
})

it('rejects biased samples and swaps with the sampled index', () => {
  const random = vi.spyOn(crypto, 'getRandomValues')
  const sample = (value: number) => (buffer: ArrayBufferView) => {
    if (!(buffer instanceof Uint32Array)) throw new Error()
    return buffer.fill(value)
  }
  random
    .mockImplementation(sample(0))
    .mockImplementationOnce(sample(0xffffffff))
  expect(newGame().remaining).toEqual([...numbers.slice(1), 1])
  expect(random).toHaveBeenCalledTimes(90)
})

it('draws from the end without mutating prior state and stops at exhaustion', () => {
  const initial = newGame()
  const order = [...initial.remaining]
  let game = initial
  for (let i = 1; i <= 90; i++) {
    game = draw(game)
    expect(game).toEqual({
      remaining: order.slice(0, -i),
      called: order.slice(-i).reverse(),
    })
  }
  expect(initial).toEqual({ remaining: order, called: [] })
  expect(draw(game)).toBe(game)
})

it('restores both sequences in order', () => {
  const game = draw(newGame())
  expect(save(game)).toBe(true)
  expect(restore()).toEqual(game)
})

it.each([
  '{',
  '{}',
  JSON.stringify({ remaining: [], called: [] }),
  JSON.stringify({ remaining: numbers.slice(1), called: [2] }),
  JSON.stringify({ remaining: numbers.slice(1), called: ['1'] }),
])('discards invalid snapshot %#', (raw) => {
  localStorage.setItem('tambola-v1', raw)
  expect(restore()).toEqual({
    called: [],
    remaining: expect.arrayContaining(numbers),
  })
})
it('handles blocked storage', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error()
  })
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error()
  })
  const game = restore()
  expect(game.remaining).toHaveLength(90)
  expect(save(game)).toBe(false)
})
