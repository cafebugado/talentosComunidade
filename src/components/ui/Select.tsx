import { type SelectHTMLAttributes, forwardRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { errorId, fieldStyles } from './fieldStyles'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[]
  placeholder?: string
  error?: boolean
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, placeholder = 'Selecione', error, className = '', ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId(props.id) : undefined}
          className={fieldStyles(
            error,
            `h-11 pl-3.5 pr-10 appearance-none cursor-pointer ${props.value ? '' : 'text-ink-3'} ${className}`
          )}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-ink">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-ink-3 pointer-events-none"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
    )
  }
)

Select.displayName = 'Select'
