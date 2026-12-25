import React from 'react'
import Icon from '../Icon'

type PreviousNumbersCardProps = {
  called: readonly number[]
  remainingCount: number
  onReset: () => void
}

export default function PreviousNumbersCard({
  called,
  remainingCount,
  onReset,
}: PreviousNumbersCardProps) {
  const firstElemIndex = called.length > 5 ? called.length - 6 : 0
  const lastFive = called.slice(firstElemIndex, called.length - 1)

  return (
    <section className="recent">
      <h2>
        <Icon path="M3 4v6h6 M3 10a9 9 0 1 1 2 8 M12 7v5l3 2" />
        Previous numbers
      </h2>
      <div>
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i}>
            {i + 1 <= lastFive.length ? <strong>{lastFive[i]}</strong> : '–'}
          </span>
        ))}
      </div>
      <p className="remaining">Remaining numbers: {remainingCount}</p>
      <button className="reset" onClick={onReset}>
        <Icon path="M3 4v6h6 M3 10a9 9 0 1 1 2 8" />
        Reset board
      </button>
    </section>
  )
}
