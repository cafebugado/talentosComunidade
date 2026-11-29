import { type TextareaHTMLAttributes, forwardRef } from 'react'
import { errorId, fieldStyles } from './fieldStyles'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
  currentLength?: number
  maxLength?: number
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, currentLength, maxLength, className = '', ...props }, ref) => {
    const isNearLimit = maxLength && currentLength !== undefined && currentLength > maxLength * 0.85
    const counterId = props.id ? `${props.id}-counter` : undefined
    const describedBy = [error ? errorId(props.id) : undefined, counterId].filter(Boolean).join(' ') || undefined

    return (
      <div className="flex flex-col gap-1.5">
        <textarea
          ref={ref}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          className={fieldStyles(error, `px-3.5 py-3 leading-6 resize-none ${className}`)}
          {...props}
        />
        {maxLength !== undefined && currentLength !== undefined && (
          <p
            id={counterId}
            className={`self-end font-mono text-xs tabular-nums ${
              currentLength > maxLength
                ? 'text-danger'
                : isNearLimit
                ? 'text-warn'
                : 'text-ink-3'
            }`}
          >
            {currentLength}/{maxLength}
          </p>
        )}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'
