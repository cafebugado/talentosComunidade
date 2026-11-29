export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-[10px] font-medium whitespace-nowrap cursor-pointer select-none ' +
  'transition-[background-color,border-color,color,transform] duration-150 ease-brand active:scale-[0.98] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' +
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  secondary: 'bg-surface text-ink border border-line-strong hover:border-line-hover hover:bg-raised',
  // Mantido por compatibilidade, com o mesmo visual de secondary
  outline: 'bg-surface text-ink border border-line-strong hover:border-line-hover hover:bg-raised',
  ghost: 'text-ink-2 hover:text-ink hover:bg-raised',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-12 px-6 text-base',
}

export function buttonStyles({ variant = 'primary', size = 'md', fullWidth = false, className = '' }: ButtonStyleOptions = {}) {
  return [base, variants[variant], sizes[size], fullWidth ? 'w-full' : '', className].filter(Boolean).join(' ')
}
