import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

interface ModalProps {
  labelledBy: string
  describedBy?: string
  onClose: () => void
  className?: string
  children: (close: () => void) => ReactNode
}

const EXIT_MS = 180
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

export function Modal({ labelledBy, describedBy, onClose, className = '', children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [leaving, setLeaving] = useState(false)

  const close = useCallback(() => {
    setLeaving(true)
    setTimeout(onClose, EXIT_MS)
  }, [onClose])

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()

    return () => {
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [close])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-ink/40 transition-opacity duration-200 ease-brand animate-fade ${
        leaving ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={close}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        className={`relative w-full bg-surface rounded-[20px] border border-line shadow-[0_24px_64px_rgba(31,27,22,0.18)] outline-none animate-pop transition-[opacity,transform] duration-200 ease-brand ${
          leaving ? 'opacity-0 translate-y-2' : ''
        } ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children(close)}
      </div>
    </div>
  )
}
