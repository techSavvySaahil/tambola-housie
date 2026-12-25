# Tambola Housie

Host a game of Tambola (Housie) from a phone, tablet, or desktop. Draw numbers
one at a time and use the shared board to help players check their tickets.

## Features

- **Start Call** draws immediately, then calls a new number every 10 seconds.
- **Pause** stops automatic calls. **Resume** waits 10 seconds before the next
  draw. Opening the reset dialog also pauses calls until you decide.
- **No repeat calls** — A Fisher–Yates shuffle puts all 90 numbers in a random
  order at the start of each game.
- **Number board** — The responsive grid highlights the current number and
  keeps earlier calls marked.
- **Call history** — Review the five previous numbers in the order they were
  drawn and see how many numbers remain.
- **Saved progress** — Refresh the page in the same browser to restore the game in a paused state
  with the call history and remaining draw order intact.
- **Reset board** — Confirm before clearing the history and reshuffling all
  90 numbers.
- **Accessibility** — Use the keyboard to operate the controls. Screen readers
  announce the current number and remaining count.

## Tech stack

- **Frontend** — React 19, JavaScript, and TypeScript
- **Layout and styling** — CSS Grid, Flexbox, and Nunito via Fontsource
- **Game state and persistence** — React hooks and browser local storage
- **Random number generation** — Fisher–Yates shuffle using the Web Crypto API
- **Development and build** — Vite and Prettier
- **Testing and coverage** — Vitest, React Testing Library, jsdom, axe-core,
  and V8 coverage
