export type Game = {
  remaining: number[]
  called: number[]
}

export const numbers = Array.from({ length: 90 }, (_, i) => i + 1)

export function newGame(): Game {
  const remaining = [...numbers]
  // Fisher–Yates with rejection sampling to avoid modulo bias.
  const sample = new Uint32Array(1)
  for (let size = remaining.length; size > 1; size--) {
    const limit = 2 ** 32 - (2 ** 32 % size)
    do crypto.getRandomValues(sample)
    while (sample[0]! >= limit)
    const j = sample[0]! % size
    ;[remaining[size - 1], remaining[j]] = [remaining[j]!, remaining[size - 1]!]
  }
  return { remaining, called: [] }
}

function speak(value: number) {
  const utterance = new SpeechSynthesisUtterance(String(value))
  utterance.lang = 'en-IN'
  utterance.rate = 1
  utterance.pitch = 1
  window.speechSynthesis.speak(utterance)
}

export function speakCompleteNumber(number: number) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return

  const tens = Math.floor(number / 10)
  const ones = number % 10
  if (tens > 0) speak(tens)
  speak(ones)
  if (tens > 0) speak(number)
}

export function draw(game: Game): Game {
  const next = game.remaining.at(-1)
  if (next === undefined) return game

  return {
    remaining: game.remaining.slice(0, -1),
    called: [...game.called, next],
  }
}

const key = 'tambola-v1'

export function restore(): Game {
  try {
    const { remaining, called } = JSON.parse(localStorage.getItem(key) || '{}')
    if (
      Array.isArray(remaining) &&
      Array.isArray(called) &&
      remaining.length + called.length === numbers.length
    ) {
      const all = new Set([...remaining, ...called])
      if (numbers.every((n) => all.has(n))) return { remaining, called }
    }
  } catch {
    // Missing storage or invalid JSON. Saving is checked separately.
  }
  return newGame()
}

export function save(game: Game): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(game))
    return true
  } catch {
    return false
  }
}
