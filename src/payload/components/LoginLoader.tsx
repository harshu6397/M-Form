'use client'

import { useAuth } from '@payloadcms/ui'
import { useEffect, useRef } from 'react'

/**
 * Shows a spinner on the login button from the moment it is pressed until the
 * dashboard opens. Payload only greys the button out during the request and
 * re-enables it before the dashboard has loaded, which looks like nothing is
 * happening. Renders nothing itself: it marks the button with `data-loading`
 * and the CSS in custom.css draws the spinner.
 */
export function LoginLoader() {
  const { user } = useAuth()
  const userRef = useRef(user)
  userRef.current = user

  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>('form.login__form')
    const button = form?.querySelector<HTMLButtonElement>('.form-submit button')
    if (!form || !button) return

    const setLoading = (on: boolean) => {
      if (on) button.setAttribute('data-loading', 'true')
      else button.removeAttribute('data-loading')
      button.setAttribute('aria-busy', on ? 'true' : 'false')
    }

    const onSubmit = () => setLoading(true)
    form.addEventListener('submit', onSubmit)

    // When the request finishes Payload re-enables the button. If no user was
    // signed in by then the login failed (wrong password), so stop the spinner;
    // if it succeeded, keep it until the dashboard replaces this page.
    const observer = new MutationObserver(() => {
      if (!button.disabled && !userRef.current && button.hasAttribute('data-loading')) {
        setLoading(false)
      }
    })
    observer.observe(button, { attributes: true, attributeFilter: ['disabled'] })

    return () => {
      form.removeEventListener('submit', onSubmit)
      observer.disconnect()
    }
  }, [])

  return null
}
