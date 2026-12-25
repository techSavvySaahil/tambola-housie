import React, { useEffect, useRef, useState } from 'react'

import '@fontsource-variable/nunito/index.css'
import './style.css'
import Board from './components/Board'
import { newGame, draw, restore, save } from './utils'

import ConfirmationDialog from './components/ConfirmationDialog'
import CurrentNumberCard from './components/CurrentNumberCard'
import PreviousNumbersCard from './components/PreviousNumbersCard'

export default function Container() {
  const [game, setGame] = useState(restore)
  const [saveError, setSaveError] = useState(false)
  const dialog = useRef(/** @type {HTMLDialogElement | null} */ (null))
  const { remaining, called } = game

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
            last={called.at(-1)}
            remainingCount={remaining.length}
            onCallNext={() => setGame(draw)}
          />
          <PreviousNumbersCard
            called={called}
            remainingCount={remaining.length}
            onReset={() => dialog.current?.showModal()}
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
        confirmationCallback={() => setGame(newGame())}
      />
    </>
  )
}
