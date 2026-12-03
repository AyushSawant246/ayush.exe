'use client'

import { useEffect, useRef } from 'react'

/**
 * Call inside a dialog component that is only mounted while open.
 * Locks page scroll, closes on Escape, focuses the returned ref and
 * restores focus to the previously focused element on close.
 */
export function useDialog(onClose: () => void, onKey?: (event: KeyboardEvent) => void) {
  const initialFocusRef = useRef<HTMLButtonElement>(null)
  const handlers = useRef({ onClose, onKey })
  handlers.current = { onClose, onKey }

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const previousOverflow = html.style.overflow
    html.style.overflow = 'hidden'
    initialFocusRef.current?.focus()

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handlers.current.onClose()
      else handlers.current.onKey?.(event)
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
      html.style.overflow = previousOverflow
      previous?.focus()
    }
  }, [])

  return initialFocusRef
}
