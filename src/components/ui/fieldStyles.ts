// Estilo comum de Input, Select e Textarea
export function fieldStyles(error?: boolean, className = '') {
  return [
    'w-full rounded-[10px] border bg-surface text-base sm:text-[15px] text-ink',
    'placeholder:text-ink-3 outline-none',
    'transition-[border-color,box-shadow,background-color] duration-150 ease-brand',
    'focus:ring-4',
    'disabled:bg-raised disabled:cursor-not-allowed',
    error
      ? 'border-danger bg-danger-soft focus:border-danger focus:ring-danger/12'
      : 'border-line-strong hover:border-line-hover focus:border-accent focus:ring-accent/15',
    className,
  ]
    .filter(Boolean)
    .join(' ')
}

export function errorId(id?: string) {
  return id ? `${id}-error` : undefined
}
