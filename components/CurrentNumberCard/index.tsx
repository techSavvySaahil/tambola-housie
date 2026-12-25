import React from 'react'
import Icon from '../Icon'

type CurrentNumberCardProps = {
  last: number | undefined
  remainingCount: number
  onCallNext: () => void
}

export default function CurrentNumberCard({
  last,
  remainingCount,
  onCallNext,
}: CurrentNumberCardProps) {
  const done = remainingCount === 0
  return (
    <section className="caller" aria-label="Current number">
      <div className="stage" aria-hidden="true">
        <b>✦</b>
        <b>✦</b>
        <b>✦</b>
        <b>✦</b>
        <div className="ball">{last ? <strong>{last}</strong> : '–'}</div>
      </div>
      <div className="sr" role="status">
        {last ? 'Called ' + last : 'No number called'}. {remainingCount}{' '}
        remaining. {done && 'Game complete'}
      </div>
      <button className="next" aria-disabled={done} onClick={onCallNext}>
        {done ? (
          'Game complete'
        ) : (
          <>
            Call Next <Icon path="M4 12h16m-7-7 7 7-7 7" />
          </>
        )}
      </button>
    </section>
  )
}
