import React from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import axe from 'axe-core'
import Container from './main'
import { restore, save, numbers } from './utils'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
const interval = 7_000

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms)
  })
}

it('calls by keyboard, announces updates and restores history after remount', async () => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
  const user = userEvent.setup()
  save({ remaining: numbers, called: [] })
  const view = render(<Container />)
  await user.tab()
  expect(screen.getByRole('button', { name: 'Start Call' })).toHaveFocus()
  advance(20000)
  expect(restore().called).toEqual([])
  await user.keyboard('{Enter}')
  expect(restore().called).toEqual([90])
  advance(interval - 1)
  expect(restore().called).toEqual([90])
  advance(4 * interval + 1)
  expect(
    screen.getByText('Remaining numbers: 84').closest('.recent'),
  ).toBeTruthy()
  expect(
    within(screen.getByRole('region', { name: 'Current number' })).getByRole(
      'button',
      { name: 'Pause' },
    ),
  ).toBeVisible()
  expect(screen.getByRole('status')).toHaveTextContent(
    'Called 85. 84 remaining',
  )
  expect(view.container.querySelector('.ball')).toHaveTextContent(/^85$/)
  expect(
    Array.from(
      view.container.querySelectorAll('.recent strong'),
      (cell) => cell.textContent,
    ),
  ).toEqual(['90', '89', '88', '87', '86'])
  await user.tab()
  expect(screen.getByRole('button', { name: 'Reset board' })).toHaveFocus()
  view.unmount()
  render(<Container />)
  expect(screen.getByRole('status')).toHaveTextContent(
    'Called 85. 84 remaining',
  )
  advance(20000)
  expect(restore().called).toHaveLength(6)
  await user.click(screen.getByRole('button', { name: 'Resume' }))
  advance(interval)
  expect(restore().called).toEqual([90, 89, 88, 87, 86, 85, 84])
})

it('keeps calls on cancel and clears them on confirmation', async () => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
  const user = userEvent.setup()
  render(<Container />)
  await user.click(screen.getByText('Start Call'))
  const before = restore()
  const reset = screen.getByRole('button', { name: 'Reset board' })
  await user.click(reset)
  advance(20000)
  await user.click(screen.getByText('Cancel'))
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(restore()).toEqual(before)
  advance(interval)
  expect(restore().called).toHaveLength(2)
  await user.click(reset)
  await user.click(within(screen.getByRole('dialog')).getByText('Reset board'))
  expect(screen.getByRole('status')).toHaveTextContent(
    'No number called. 90 remaining',
  )
  advance(20000)
  expect(screen.getByText('Start Call')).toBeVisible()
  expect(restore().called).toEqual([])
})

it('finishes after 90 calls and ignores additional clicks', () => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
  render(<Container />)
  const order = restore().remaining.reverse()
  const button = screen.getByText('Start Call')
  fireEvent.click(button)
  advance(88 * interval)
  expect(restore().remaining).toHaveLength(1)
  advance(interval)
  expect(button).toBeDisabled()
  expect(vi.getTimerCount()).toBe(0)
  expect(button).toHaveAttribute('aria-disabled', 'true')
  expect(button).toHaveTextContent('Game complete')
  expect(restore()).toEqual({ remaining: [], called: order })
})

it('keeps playing in memory when saving fails', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error()
  })
  render(<Container />)
  fireEvent.click(screen.getByText('Start Call'))
  expect(screen.getByRole('alert')).toHaveTextContent('Unable to save')
  expect(screen.getByRole('status')).toHaveTextContent('89 remaining')
})

it('passes automated accessibility checks after a call', async () => {
  const { container } = render(<Container />)
  fireEvent.click(screen.getByText('Start Call'))
  // jsdom cannot measure rendered contrast.
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  })
  expect(results.violations.map((v) => v.id)).toEqual([])
})

it('pauses across reset cancellation, resumes after a full interval and cleans up', () => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
  const view = render(<Container />)
  const button = screen.getByText('Start Call')
  fireEvent.click(button)
  advance(5000)
  fireEvent.click(screen.getByText('Pause'))
  fireEvent.click(screen.getByRole('button', { name: 'Reset board' }))
  fireEvent.click(screen.getByText('Cancel'))
  advance(30000)
  expect(restore().called).toHaveLength(1)
  expect(button).toHaveTextContent('Resume')
  for (let i = 0; i < 5; i++) fireEvent.click(button)
  advance(interval - 1)
  expect(restore().called).toHaveLength(1)
  advance(1)
  expect(restore().called).toHaveLength(2)
  view.unmount()
  expect(vi.getTimerCount()).toBe(0)
})

it('speaks new draws once and skips restored history', () => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
  const spoken: string[] = []
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      constructor(public text: string) {}
    },
  )
  vi.stubGlobal('speechSynthesis', {
    speak: ({ text }: SpeechSynthesisUtterance) => spoken.push(text),
  })
  save({ remaining: [...numbers.slice(1, 89), 1, 90], called: [] })
  const view = render(<Container />)
  fireEvent.click(screen.getByText('Start Call'))
  advance(interval)
  expect(spoken).toEqual(['9', '0', '90', '1'])
  view.unmount()
  render(<Container />)
  expect(spoken).toHaveLength(4)
})
