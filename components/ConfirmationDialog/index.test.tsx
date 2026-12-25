import React, { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import ConfirmationDialog from './index'

it.each([true, false])(
  'handles confirmation with showCancelBtn=%s',
  async (showCancelBtn) => {
    const user = userEvent.setup()
    const ref = createRef<HTMLDialogElement>()
    const confirm = vi.fn()
    render(
      <ConfirmationDialog
        ref={ref}
        title="Continue?"
        description="Start a new round."
        showCancelBtn={showCancelBtn}
        confirmationBtnText="Start"
        confirmationCallback={confirm}
      />,
    )
    ref.current?.showModal()
    const dialog = screen.getByRole('dialog', { name: 'Continue?' })
    expect(dialog).toHaveAccessibleDescription('Start a new round.')
    if (showCancelBtn) {
      await user.click(screen.getByRole('button', { name: 'Cancel' }))
      expect(confirm).not.toHaveBeenCalled()
      expect(dialog).not.toBeVisible()
      ref.current?.showModal()
    } else {
      expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull()
    }
    await user.click(screen.getByRole('button', { name: 'Start' }))
    expect(confirm).toHaveBeenCalledTimes(1)
    expect(dialog).not.toBeVisible()
  },
)
