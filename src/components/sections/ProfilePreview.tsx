import { MapPin, CodeXml, Link2 } from 'lucide-react'
import logoElemento from '../../assets/logoElemento.png'

// Membro fictício, montado com as mesmas opções do formulário de cadastro
const example = {
  name: 'Ana Souza',
  initials: 'AS',
  role: 'Desenvolvedora Front-end',
  area: 'Front-end',
  level: 'Júnior',
  place: 'Recife, PE',
  availability: 'Aberto a oportunidades',
  about: 'Estudo React e TypeScript há um ano, estou montando meu portfólio e quero contribuir com projetos da comunidade.',
  github: 'github.com/anasouza',
  linkedin: 'linkedin.com/in/anasouza',
}

export function ProfilePreview() {
  return (
    <figure className="relative mx-auto w-full max-w-[420px] pt-16 lg:mx-0 lg:ml-auto">
      <img
        src={logoElemento}
        alt=""
        className="pointer-events-none absolute right-6 top-0 z-10 w-28 object-contain select-none"
      />

      <div
        aria-hidden="true"
        className="relative rounded-2xl border border-line bg-surface shadow-[0_1px_2px_rgba(31,27,22,0.04),0_12px_32px_rgba(31,27,22,0.08)]"
      >
        <div className="flex items-center gap-3 p-5 pb-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[15px] font-medium text-accent-ink">
            {example.initials}
          </div>
          <div className="min-w-0">
            <p className="text-[17px] font-medium leading-6 text-ink">{example.name}</p>
            <p className="truncate text-sm leading-5 text-ink-2">{example.role}</p>
          </div>
        </div>

        <div className="px-5">
          <p className="inline-flex items-center gap-2 rounded-md bg-raised px-2 h-6 text-xs text-ink-2">
            <span className="size-1.5 rounded-full bg-positive" />
            {example.availability}
          </p>
        </div>

        <dl className="mx-5 mt-4 grid grid-cols-3 gap-3 border-y border-line py-4">
          <div>
            <dt className="text-xs text-ink-3">Área</dt>
            <dd className="mt-0.5 text-sm text-ink">{example.area}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-3">Nível</dt>
            <dd className="mt-0.5 text-sm text-ink">{example.level}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-3">Local</dt>
            <dd className="mt-0.5 flex items-center gap-1 text-sm text-ink">
              <MapPin className="size-3.5 shrink-0 text-ink-3" strokeWidth={1.5} />
              <span className="truncate">{example.place}</span>
            </dd>
          </div>
        </dl>

        <p className="hidden sm:block px-5 pt-4 text-sm leading-6 text-ink-2">{example.about}</p>

        <ul className="flex flex-col gap-2 p-5 pt-4 font-mono text-xs text-ink-2">
          <li className="flex items-center gap-2">
            <CodeXml className="size-3.5 shrink-0 text-ink-3" strokeWidth={1.5} />
            {example.github}
          </li>
          <li className="flex items-center gap-2">
            <Link2 className="size-3.5 shrink-0 text-ink-3" strokeWidth={1.5} />
            {example.linkedin}
          </li>
        </ul>
      </div>

      <figcaption className="mt-4 text-center text-sm text-ink-3 lg:text-left">
        Seu nome, seus projetos e sua evolução em um só lugar
      </figcaption>
    </figure>
  )
}
