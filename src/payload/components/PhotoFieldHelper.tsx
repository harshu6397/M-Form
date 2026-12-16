'use client'

import { type ReactNode, useEffect } from 'react'

const ROW = '.upload--has-one .upload-relationship-details'
const LABELS: Record<string, string> = {
  [`${ROW}__edit`]: 'Edit photo details',
  [`${ROW}__remove`]: 'Change photo',
}

/**
 * Makes single-photo fields easier to use. Payload shows only a tiny pencil
 * and × on a photo that is already set, and the upload buttons appear only
 * after × is pressed. custom.css turns those icons into labelled buttons
 * ("Edit details", "Change photo"); this provider gives them accessible names
 * and makes "Change photo" open the upload window straight away.
 * Nothing is saved until the editor presses Save, so cancelling is safe.
 */
export function PhotoFieldHelper({ children }: { children: ReactNode }) {
  useEffect(() => {
    const label = () => {
      for (const [selector, text] of Object.entries(LABELS)) {
        document.querySelectorAll<HTMLButtonElement>(selector).forEach((button) => {
          if (button.getAttribute('aria-label') !== text) {
            button.setAttribute('aria-label', text)
            button.title = text
          }
        })
      }
    }
    label()
    const observer = new MutationObserver(label)
    observer.observe(document.body, { childList: true, subtree: true })

    // After Payload clears the photo, wait for the upload buttons to render,
    // then press "Create New" so the upload window opens. Listens in the
    // capture phase: React removes the clicked button while handling the
    // click, so by the bubble phase it is no longer inside its field.
    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element | null)?.closest(`${ROW}__remove`)
      const field = button?.closest('.field-type')
      if (!field) return
      let tries = 0
      const openUpload = () => {
        const create = field.querySelector<HTMLButtonElement>('.upload__createNewToggler')
        if (create) create.click()
        else if (++tries < 30) requestAnimationFrame(openUpload)
      }
      requestAnimationFrame(openUpload)
    }
    document.addEventListener('click', onClick, true)

    return () => {
      observer.disconnect()
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  return <>{children}</>
}
