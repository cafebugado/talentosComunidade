import { ArrowUpRight } from 'lucide-react'
import { buttonStyles } from '../ui/buttonStyles'
import { ProfilePreview } from './ProfilePreview'

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="animate-enter">
            <h1 className="text-[36px] leading-[1.1] font-medium tracking-[-0.02em] text-ink text-balance sm:text-5xl sm:leading-[1.08] lg:text-[56px] lg:leading-[1.05] lg:tracking-[-0.03em]">
              Entre para a comunidade onde seu perfil vira oportunidade
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-7 text-ink-2 sm:text-lg sm:leading-8">
              Cadastre-se na Café Bugado, apareça na área de membros e conecte-se com pessoas que também estão
              construindo na tecnologia. Aqui você não só entra, você participa.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#cadastro" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                Criar meu perfil
              </a>
              <a
                href="https://cafebugado.com.br/comunidade"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: 'secondary', size: 'lg' })}
              >
                Ver membros da comunidade
                <ArrowUpRight className="size-4 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>

            <p className="mt-8 text-sm leading-6 text-ink-2">
              <span className="font-medium text-ink tabular-nums">10.000+</span> membros na comunidade, somando
              WhatsApp, Telegram e Discord
            </p>
          </div>

          <div className="animate-enter [animation-delay:80ms]">
            <ProfilePreview />
          </div>
        </div>
      </div>
    </section>
  )
}
