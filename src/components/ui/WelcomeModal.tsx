import { ExternalLink, Coffee, Users, UserCheck } from 'lucide-react'
import logoElemento from '../../assets/logoElemento.png'
import { Modal } from './Modal'
import { buttonStyles } from './buttonStyles'

interface WelcomeModalProps {
  name: string
  onClose: () => void
}

const nextSteps = [
  { icon: UserCheck, label: 'Seu perfil já está visível para outros membros' },
  { icon: Users, label: 'Conecte-se com devs da comunidade' },
  { icon: Coffee, label: 'Participe de projetos, cafés e discussões' },
]

export function WelcomeModal({ name, onClose }: WelcomeModalProps) {
  const firstName = name.trim().split(' ')[0]

  return (
    <Modal labelledBy="welcome-title" describedBy="welcome-desc" onClose={onClose} className="max-w-[440px] overflow-hidden">
      {(close) => (
        <>
          <div className="flex items-end gap-4 bg-raised px-6 sm:px-8 pt-6 pb-5 border-b border-line">
            <img src={logoElemento} alt="" className="size-20 object-contain -mb-1 shrink-0" />
            <div className="pb-1">
              <p className="font-mono text-xs text-ink-3">
                <span aria-hidden="true">// </span>perfil criado
              </p>
              <h2 id="welcome-title" className="mt-1 text-2xl font-medium leading-8 text-ink">
                Boas-vindas, {firstName}
              </h2>
            </div>
          </div>

          <div className="px-6 sm:px-8 pt-6 pb-6 sm:pb-8">
            <p id="welcome-desc" className="text-[15px] leading-6 text-ink-2">
              Seu perfil foi criado com sucesso. Você acabou de entrar em uma comunidade feita por devs, para devs.
              Aqui você vai encontrar pessoas no mesmo caminho que você, aprendendo, construindo e evoluindo juntos.
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              {nextSteps.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-start gap-3 text-[15px] leading-6 text-ink">
                  <Icon className="size-4 mt-1 shrink-0 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-2">
              <a
                href="https://cafebugado.com.br/comunidade"
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className={buttonStyles({ variant: 'primary', size: 'md', fullWidth: true })}
              >
                Ver meu perfil na comunidade
                <ExternalLink className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <button type="button" onClick={close} className={buttonStyles({ variant: 'ghost', size: 'md', fullWidth: true })}>
                Fechar
              </button>
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}
