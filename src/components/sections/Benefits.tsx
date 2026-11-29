import { User, Users, BookOpen, Briefcase, FolderGit2 } from 'lucide-react'

const benefits = [
  {
    icon: User,
    title: 'Seu perfil visível',
    description:
      'Crie seu perfil e apareça na área de membros. Mostre suas skills, projetos e evolua sendo visto por outros devs e recrutadores.',
  },
  {
    icon: Users,
    title: 'Conexões reais',
    description:
      'Conecte-se com pessoas que estão no mesmo momento que você. Troque experiências, peça ajuda e construa junto.',
  },
  {
    icon: BookOpen,
    title: 'Aprendizado na prática',
    description:
      'Participe de projetos, compartilhe o que está estudando e evolua com feedback de quem já está no mercado.',
  },
  {
    icon: Briefcase,
    title: 'Oportunidades dentro da comunidade',
    description:
      'Tenha acesso a vagas, freelas e parcerias que circulam diretamente entre os membros.',
  },
  {
    icon: FolderGit2,
    title: 'Construa seu portfólio na prática',
    description:
      'Participe de iniciativas da comunidade e ganhe experiência real para colocar no seu GitHub e LinkedIn.',
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[28px] leading-9 font-medium tracking-[-0.01em] text-ink text-balance sm:text-4xl sm:leading-[1.15] sm:tracking-[-0.02em]">
              Por que criar seu perfil na Café Bugado?
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-ink-2 sm:text-lg sm:leading-8">
              Aqui você não só entra na comunidade, você passa a fazer parte dela de verdade.
            </p>
            <p className="mt-6 font-mono text-xs text-ink-3">
              <span aria-hidden="true">// </span>criar seu perfil leva menos de 2 minutos
            </p>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {benefits.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4 py-6">
                <Icon className="size-4.5 mt-1 shrink-0 text-ink-2" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-[17px] leading-7 font-medium text-ink">{title}</h3>
                  <p className="mt-1 text-[15px] leading-6 text-ink-2">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
