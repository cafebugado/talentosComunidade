import { type ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'
import { errorId } from './fieldStyles'

interface FormFieldProps {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  hint?: string
  children: ReactNode
}

export function FormField({ label, htmlFor, error, required, hint, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
          {label}
        </label>
        {!required && (
          <span className="font-mono text-xs text-ink-3">
            <span aria-hidden="true">// </span>opcional
          </span>
        )}
      </div>
      {children}
      {hint && !error && <p className="text-[13px] leading-5 text-ink-3">{hint}</p>}
      {error && <FieldError id={errorId(htmlFor)}>{error}</FieldError>}
    </div>
  )
}

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className="flex items-start gap-1.5 text-[13px] leading-5 text-danger" role="alert">
      <CircleAlert className="size-3.5 mt-0.75 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      {children}
    </p>
  )
}
