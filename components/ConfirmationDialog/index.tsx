import React, { useId, type Ref } from 'react'

type ConfirmationDialogProps = {
  ref: Ref<HTMLDialogElement>
  title: string
  description: string
  showCancelBtn: boolean
  confirmationBtnText: string
  onClose?: () => void
  confirmationCallback: () => void
}

export default function ConfirmationDialog({
  ref,
  title,
  description,
  showCancelBtn,
  confirmationBtnText,
  onClose,
  confirmationCallback,
}: ConfirmationDialogProps) {
  const titleId = useId()
  const descriptionId = useId()

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <h2 id={titleId}>{title}</h2>
      <p id={descriptionId}>{description}</p>
      <form method="dialog">
        {showCancelBtn && <button className="reset">Cancel</button>}
        <button className="approve" onClick={confirmationCallback}>
          {confirmationBtnText}
        </button>
      </form>
    </dialog>
  )
}
