import React from 'react'
import Icon from '../Icon'

type CurrentNumberCardProps = {
  last: number | undefined
  remainingCount: number
  running: boolean
  onToggle: () => void
}

export default function CurrentNumberCard({
  last,
  remainingCount,
  running,
  onToggle,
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
      <button
        className="next"
        aria-disabled={done}
        disabled={done}
        onClick={onToggle}
      >
        {done ? (
          'Game complete'
        ) : (
          <>
            {running ? 'Pause' : last === undefined ? 'Start Call' : 'Resume'}
            <Icon path={running ? 'M8 5v14 M16 5v14' : 'M6 4l13 8-13 8z'} />
          </>
        )}
      </button>
    </section>
  )
}
