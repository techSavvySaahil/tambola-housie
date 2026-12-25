import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

// jsdom lacks native dialog opening and method="dialog" submission.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  document.addEventListener('submit', (event) => {
    const form = event.target
    if (
      form instanceof HTMLFormElement &&
      form.getAttribute('method') === 'dialog'
    ) {
      event.preventDefault()
      const dialog = form.closest('dialog')
      if (dialog) {
        dialog.open = false
        dialog.dispatchEvent(new Event('close'))
      }
    }
  })
}
