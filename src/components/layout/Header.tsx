import logoElemento from '../../assets/logoElemento.png'
import { buttonStyles } from '../ui/buttonStyles'

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-sm border-b border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <img src={logoElemento} alt="" className="size-8 object-contain" />
            <span className="text-[17px] font-semibold leading-none text-ink">Café Bugado</span>
          </a>
          <nav aria-label="Principal" className="flex items-center gap-2 sm:gap-6">
            <a
              href="#beneficios"
              className="hidden sm:inline text-sm text-ink-2 hover:text-ink transition-colors duration-150 ease-brand rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Benefícios
            </a>
            <a href="#cadastro" className={buttonStyles({ variant: 'primary', size: 'sm' })}>
              Participar
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
