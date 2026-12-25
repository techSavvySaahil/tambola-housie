import React from 'react'
import { numbers } from '../../utils'
import Number from '../Number'
import './style.css'

type BoardProps = {
  called: readonly number[]
}

export default function Board({ called }: BoardProps) {
  const current = called.at(-1)
  const calledNumbers = new Set(called)

  return (
    <section className="board" aria-label="Number board">
      <ol>
        {numbers.map((value) => (
          <Number
            key={value}
            value={value}
            state={
              value === current
                ? 'current'
                : calledNumbers.has(value)
                  ? 'called'
                  : 'uncalled'
            }
          />
        ))}
      </ol>
    </section>
  )
}
