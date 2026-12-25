import React from 'react'
import { render } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import PreviousNumbersCard from './index'

it.each([
  { called: [], expected: ['–', '–', '–', '–', '–'] },
  { called: [42], expected: ['–', '–', '–', '–', '–'] },
  { called: [42, 8, 71, 3, 12], expected: ['42', '8', '71', '3', '–'] },
  { called: [42, 8, 71, 3, 12, 25], expected: ['42', '8', '71', '3', '12'] },
  {
    called: [42, 8, 71, 3, 12, 25, 17],
    expected: ['8', '71', '3', '12', '25'],
  },
])(
  'shows up to five calls in chronological order excluding the current call for $called',
  ({ called, expected }) => {
    const { container } = render(
      <PreviousNumbersCard
        called={called}
        remainingCount={90 - called.length}
        onReset={vi.fn()}
      />,
    )
    expect(
      Array.from(
        container.querySelectorAll('span'),
        (cell) => cell.textContent,
      ),
    ).toEqual(expected)
  },
)
