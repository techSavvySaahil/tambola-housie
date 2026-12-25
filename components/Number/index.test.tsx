import React from 'react'
import { render, screen } from '@testing-library/react'
import { it, expect } from 'vitest'
import Number from './index'

it.each(['current', 'called', 'uncalled'] as const)(
  'shows and describes a %s number',
  (state) => {
    render(
      <ol>
        <Number value={12} state={state} />
      </ol>,
    )
    const cell = screen.getByRole('listitem')
    expect(cell).toHaveClass(state)
    expect(cell).toHaveTextContent('12 ' + state)
  },
)
