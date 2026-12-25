import React from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import axe from 'axe-core'
import Container from './main'
import { restore, save, numbers } from './utils'

it('calls by keyboard, announces updates and restores history after remount', async () => {
  const user = userEvent.setup()
  save({ remaining: numbers, called: [] })
  const view = render(<Container />)
  await user.tab()
  expect(screen.getByRole('button', { name: 'Call Next' })).toHaveFocus()
  await user.keyboard('{Enter}     ')
  expect(
    screen.getByText('Remaining numbers: 84').closest('.recent'),
  ).toBeTruthy()
  expect(
    within(screen.getByRole('region', { name: 'Current number' })).getByRole(
      'button',
      { name: 'Call Next' },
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
  await user.click(screen.getByRole('button', { name: 'Call Next' }))
  expect(restore().called).toEqual([90, 89, 88, 87, 86, 85, 84])
})

it('keeps calls on cancel and clears them on confirmation', async () => {
  const user = userEvent.setup()
  render(<Container />)
  await user.click(screen.getByText('Call Next'))
  const before = restore()
  const reset = screen.getByRole('button', { name: 'Reset board' })
  await user.click(reset)
  await user.click(screen.getByText('Cancel'))
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(restore()).toEqual(before)
  await user.click(reset)
  await user.click(within(screen.getByRole('dialog')).getByText('Reset board'))
  expect(screen.getByRole('status')).toHaveTextContent(
    'No number called. 90 remaining',
  )
  expect(restore().called).toEqual([])
})

it('finishes after 90 calls and ignores additional clicks', () => {
  render(<Container />)
  const order = restore().remaining.reverse()
  const button = screen.getByText('Call Next')
  for (let i = 0; i < 91; i++) fireEvent.click(button)
  expect(button).toHaveAttribute('aria-disabled', 'true')
  expect(button).toHaveTextContent('Game complete')
  expect(restore()).toEqual({ remaining: [], called: order })
})

it('keeps playing in memory when saving fails', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error()
  })
  render(<Container />)
  fireEvent.click(screen.getByText('Call Next'))
  expect(screen.getByRole('alert')).toHaveTextContent('Unable to save')
  expect(screen.getByRole('status')).toHaveTextContent('89 remaining')
})

it('passes automated accessibility checks after a call', async () => {
  const { container } = render(<Container />)
  fireEvent.click(screen.getByText('Call Next'))
  // jsdom cannot measure rendered contrast.
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  })
  expect(results.violations.map((v) => v.id)).toEqual([])
})
