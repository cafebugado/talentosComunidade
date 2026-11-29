import { type InputHTMLAttributes, forwardRef } from 'react'
import { errorId, fieldStyles } from './fieldStyles'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        aria-invalid={error || undefined}
        aria-describedby={error ? errorId(props.id) : undefined}
        className={fieldStyles(error, `h-11 px-3.5 ${className}`)}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'
