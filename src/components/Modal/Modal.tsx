"use client"
import { ReactNode, useEffect, useId } from "react"

// SVG because the site font (Londrina Solid) has no "×" glyph.
export const CloseIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

interface ModalProps {
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}

export const Modal = ({ title, description, onClose, children, footer }: ModalProps) => {
  const titleId = useId()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = overflow
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full sm:max-w-3xl max-h-[90dvh] flex flex-col theme-bg-elevated border theme-border rounded-t-3xl sm:rounded-3xl shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b theme-border">
          <div>
            <h2 id={titleId} className="text-2xl sm:text-3xl font-black theme-text">{title}</h2>
            {description && <p className="theme-text-muted text-sm mt-1">{description}</p>}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 shrink-0 rounded-xl theme-text-muted hover:theme-text hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="overflow-y-auto p-5 sm:p-6">{children}</div>
        {footer && <div className="p-4 sm:p-5 border-t theme-border flex justify-end gap-3">{footer}</div>}
      </div>
    </div>
  )
}
