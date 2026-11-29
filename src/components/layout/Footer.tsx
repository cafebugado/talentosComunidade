import { Heart } from 'lucide-react'
import logoElemento from '../../assets/logoElemento.png'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <img src={logoElemento} alt="" className="size-6 object-contain" />
            <span className="text-[15px] font-semibold text-ink">Café Bugado</span>
          </div>
          <p className="text-sm leading-6 text-ink-2 sm:text-center sm:max-w-md">
            Feito com{' '}
            <Heart className="inline size-3.5 -mt-0.5 fill-current text-ink-3" strokeWidth={1.5} aria-label="amor" />{' '}
            bugs e muito café por gente que acredita no poder da colaboração.
          </p>
          <p className="font-mono text-xs text-ink-3 tabular-nums">© {new Date().getFullYear()} Café Bugado</p>
        </div>
      </div>
    </footer>
  )
}
