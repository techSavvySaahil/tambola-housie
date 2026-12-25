import React from 'react'
import './style.css'

type NumberProps = {
  value: number
  state: 'current' | 'called' | 'uncalled'
}

export default function Number({ value, state }: NumberProps) {
  return (
    <li className={state}>
      {value}
      <span className="sr"> {state}</span>
    </li>
  )
}
