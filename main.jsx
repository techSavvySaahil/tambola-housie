import React, { useCallback, useEffect, useRef, useState } from 'react'

import '@fontsource-variable/nunito/index.css'
import './style.css'
import Board from './components/Board'
import { newGame, draw, restore, save, speakCompleteNumber } from './utils'

import { useAutoCall } from './hooks/useAutoCall'
import ConfirmationDialog from './components/ConfirmationDialog'
import CurrentNumberCard from './components/CurrentNumberCard'
import PreviousNumbersCard from './components/PreviousNumbersCard'

export default function Container() {
  const [game, setGame] = useState(restore)
  const [saveError, setSaveError] = useState(false)
  const dialog = useRef(/** @type {HTMLDialogElement | null} */ (null))
  const { remaining, called } = game
  const [running, setRunning] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const last = called.at(-1)
  const previous = useRef(last)
  const callNext = useCallback(() => setGame(draw), [])
  useAutoCall(running && !resetOpen && remaining.length > 0, callNext)

  function toggleCalling() {
    if (!called.length) callNext()
    setRunning((active) => !active)
  }

  useEffect(() => {
    if (last !== undefined && last !== previous.current)
      speakCompleteNumber(last)
    previous.current = last
  }, [last])

  useEffect(() => {
    setSaveError(!save(game))
  }, [game])

  return (
    <>
      <header>
        <h1>
          <span className="logo" aria-hidden="true">
            <i>7</i>
            <i>9</i>
          </span>
          Tambola Housie
        </h1>
      </header>
      <main>
        {saveError && (
          <p role="alert">Unable to save. Refreshing may lose this game.</p>
        )}
        <div className="call-panel">
          <CurrentNumberCard
            last={last}
            remainingCount={remaining.length}
            running={running}
            onToggle={toggleCalling}
          />
          <PreviousNumbersCard
            called={called}
            remainingCount={remaining.length}
            onReset={() => {
              setResetOpen(true)
              dialog.current?.showModal()
            }}
          />
        </div>
        <Board called={called} />
      </main>
      <ConfirmationDialog
        ref={dialog}
        title="Reset board?"
        description="This clears all calls and shuffles the 90 numbers."
        showCancelBtn
        confirmationBtnText="Reset board"
        onClose={() => setResetOpen(false)}
        confirmationCallback={() => {
          setRunning(false)
          setGame(newGame())
        }}
      />
    </>
  )
}
