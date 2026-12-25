# Tambola Housie

Host a game of Tambola (Housie) from a phone, tablet, or desktop. Draw numbers
one at a time and use the shared board to help players check their tickets.

## Features

- **Call Next** draws a number from 1 to 90 and displays it prominently.
- **No repeat calls** — A Fisher–Yates shuffle puts all 90 numbers in a random
  order at the start of each game.
- **Number board** — The responsive grid highlights the current number and
  keeps earlier calls marked.
- **Call history** — Review the five previous numbers in the order they were
  drawn and see how many numbers remain.
- **Saved progress** — Refresh the page in the same browser to resume the game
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
