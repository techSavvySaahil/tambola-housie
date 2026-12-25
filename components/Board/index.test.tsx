import React from 'react'
import { render, screen } from '@testing-library/react'
import { it, expect } from 'vitest'
import Board from './index'

it('keeps all 90 cells ordered and distinguishes the latest call', () => {
  render(<Board called={[23, 7]} />)
  const cells = screen.getAllByRole('listitem')
  expect(cells.map((cell) => cell.firstChild?.textContent)).toEqual(
    Array.from({ length: 90 }, (_, i) => String(i + 1)),
  )
  expect(cells[22]).toHaveClass('called')
  expect(cells[6]).toHaveClass('current')
  expect(cells[0]).toHaveClass('uncalled')
})
