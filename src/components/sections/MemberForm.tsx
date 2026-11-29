import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Phone } from 'lucide-react'
import { memberSchema, type MemberSchemaData } from '../../schemas/memberSchema'
import { INTEREST_AREAS, EXPERIENCE_LEVELS, AVAILABILITY_OPTIONS, BRAZIL_STATES } from '../../constants/options'
import { maskWhatsApp } from '../../utils/masks'
import { useRegisterMember } from '../../hooks/useRegisterMember'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Textarea } from '../ui/Textarea'
import { FormField, FieldError } from '../ui/FormField'
import { DuplicateModal } from '../ui/DuplicateModal'
import { WelcomeModal } from '../ui/WelcomeModal'

const INTEREST_OPTIONS = INTEREST_AREAS.map((a) => ({ value: a, label: a }))
const LEVEL_OPTIONS = EXPERIENCE_LEVELS.map((l) => ({ value: l, label: l }))
const AVAILABILITY_OPTS = AVAILABILITY_OPTIONS.map((a) => ({ value: a, label: a }))
const STATE_OPTIONS = BRAZIL_STATES.map((s) => ({ value: s.value, label: `${s.value} – ${s.label}` }))

export function MemberForm() {
  const { submit, isLoading, duplicateField, closeDuplicateModal, welcomeName, closeWelcomeModal } = useRegisterMember()

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm<MemberSchemaData>({
    resolver: zodResolver(memberSchema),
    mode: 'onChange',
    defaultValues: {
      terms_accepted: false,
    },
  })

  const aboutValue = watch('about') ?? ''

  const onSubmit = async (data: MemberSchemaData) => {
    const success = await submit(data)
    if (success) reset()
  }

  return (
    <>
    {welcomeName && <WelcomeModal name={welcomeName} onClose={closeWelcomeModal} />}
    {duplicateField && <DuplicateModal field={duplicateField} onClose={closeDuplicateModal} />}
    <section id="cadastro" className="border-t border-line">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 py-16 sm:py-24">
        <div className="mb-8 sm:mb-10">
          <h2 className="text-[28px] leading-9 font-medium tracking-[-0.01em] text-ink sm:text-4xl sm:leading-[1.15] sm:tracking-[-0.02em]">
            Entre para a comunidade
          </h2>
          <p className="mt-3 text-base leading-7 text-ink-2 sm:text-lg sm:leading-8">
            Preencha o formulário abaixo. É rápido e gratuito.
          </p>
          <p className="mt-2 text-sm leading-6 text-ink-3">
            Todos os campos são obrigatórios, exceto os marcados como{' '}
            <span className="font-mono text-xs">
              <span aria-hidden="true">// </span>opcional
            </span>
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-10 rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(31,27,22,0.04)] sm:p-8"
        >
          {/* Dados principais */}
          <fieldset className="min-w-0">
            <legend className="mb-5 w-full border-b border-line pb-3 text-base font-medium text-ink">
              Informações principais
            </legend>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <FormField label="Nome completo" htmlFor="full_name" error={errors.full_name?.message} required>
                  <Input id="full_name" placeholder="Seu nome completo" error={!!errors.full_name} {...register('full_name')} />
                </FormField>
              </div>
              <div className="sm:col-span-2">
                <FormField label="E-mail" htmlFor="email" error={errors.email?.message} required>
                  <Input id="email" type="email" placeholder="seu@email.com" error={!!errors.email} {...register('email')} />
                </FormField>
              </div>
              <FormField label="Cidade" htmlFor="city" error={errors.city?.message} required>
                <Input id="city" placeholder="Sua cidade" error={!!errors.city} {...register('city')} />
              </FormField>
              <FormField label="Estado" htmlFor="state" error={errors.state?.message} required>
                <Controller
                  name="state"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="state"
                      options={STATE_OPTIONS}
                      placeholder="Selecione o estado"
                      error={!!errors.state}
                      {...field}
                    />
                  )}
                />
              </FormField>
              <FormField label="Área de interesse" htmlFor="interest_area" error={errors.interest_area?.message} required>
                <Controller
                  name="interest_area"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="interest_area"
                      options={INTEREST_OPTIONS}
                      placeholder="Selecione sua área"
                      error={!!errors.interest_area}
                      {...field}
                    />
                  )}
                />
              </FormField>
              <FormField label="Cargo atual" htmlFor="current_role" error={errors.current_role?.message}>
                <Input id="current_role" placeholder="Ex: Desenvolvedor Front-end" error={!!errors.current_role} {...register('current_role')} />
              </FormField>
              <FormField label="Nível de experiência" htmlFor="experience_level" error={errors.experience_level?.message}>
                <Controller
                  name="experience_level"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="experience_level"
                      options={LEVEL_OPTIONS}
                      placeholder="Selecione seu nível"
                      error={!!errors.experience_level}
                      {...field}
                    />
                  )}
                />
              </FormField>
              <FormField label="Disponibilidade" htmlFor="availability" error={errors.availability?.message}>
                <Controller
                  name="availability"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="availability"
                      options={AVAILABILITY_OPTS}
                      placeholder="Selecione sua disponibilidade"
                      error={!!errors.availability}
                      {...field}
                    />
                  )}
                />
              </FormField>
            </div>
          </fieldset>

          {/* Sobre */}
          <div>
            <FormField
              label="Sobre você"
              htmlFor="about"
              error={errors.about?.message}
              required
              hint="Fale sobre sua trajetória, interesses e o que você busca na comunidade."
            >
              <Textarea
                id="about"
                rows={5}
                placeholder="Ex: estudo React há um ano e quero contribuir com projetos open source"
                error={!!errors.about}
                currentLength={aboutValue.length}
                maxLength={600}
                {...register('about')}
              />
            </FormField>
          </div>

          {/* Links */}
          <fieldset className="min-w-0">
            <legend className="mb-5 w-full border-b border-line pb-3 text-base font-medium text-ink">
              Links e redes sociais
            </legend>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField label="LinkedIn" htmlFor="linkedin_url" error={errors.linkedin_url?.message} required>
                <Input id="linkedin_url" placeholder="https://linkedin.com/in/usuario" error={!!errors.linkedin_url} {...register('linkedin_url')} />
              </FormField>
              <FormField label="GitHub" htmlFor="github_url" error={errors.github_url?.message} required>
                <Input id="github_url" placeholder="https://github.com/usuario" error={!!errors.github_url} {...register('github_url')} />
              </FormField>
              <FormField label="Portfólio" htmlFor="portfolio_url" error={errors.portfolio_url?.message}>
                <Input id="portfolio_url" placeholder="https://seusite.com.br" error={!!errors.portfolio_url} {...register('portfolio_url')} />
              </FormField>
              <FormField
                label="WhatsApp"
                htmlFor="whatsapp"
                error={errors.whatsapp?.message}
              >
                <Controller
                  name="whatsapp"
                  control={control}
                  render={({ field: { onChange, value, ...field } }) => (
                    <div className="relative">
                      <Phone
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-ink-3 pointer-events-none"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <Input
                        id="whatsapp"
                        placeholder="(11) 91234-5678"
                        className="pl-10"
                        error={!!errors.whatsapp}
                        value={value ?? ''}
                        onChange={(e) => onChange(maskWhatsApp(e.target.value))}
                        {...field}
                      />
                    </div>
                  )}
                />
              </FormField>
            </div>
          </fieldset>

          {/* Termos */}
          <div>
            <div
              className={`flex items-start gap-3 rounded-xl border p-4 transition-colors duration-150 ease-brand ${
                errors.terms_accepted ? 'border-danger/40 bg-danger-soft' : 'border-line bg-raised/60'
              }`}
            >
              <input
                id="terms_accepted"
                type="checkbox"
                aria-invalid={!!errors.terms_accepted || undefined}
                aria-describedby={errors.terms_accepted ? 'terms_accepted-error' : undefined}
                className="mt-1 size-4 shrink-0 cursor-pointer accent-accent rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                {...register('terms_accepted')}
              />
              <label htmlFor="terms_accepted" className="cursor-pointer text-sm leading-6 text-ink-2">
                Concordo com os <span className="font-medium text-ink">Termos de Uso</span> e{' '}
                <span className="font-medium text-ink">Política de Privacidade</span> do Café Bugado. Meus dados
                serão usados apenas para fins da comunidade.
              </label>
            </div>
            {errors.terms_accepted && (
              <div className="mt-2">
                <FieldError id="terms_accepted-error">{errors.terms_accepted.message}</FieldError>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <Button
              type="submit"
              size="lg"
              fullWidth
              loading={isLoading}
              disabled={!isValid || isLoading}
            >
              {isLoading ? 'Enviando cadastro…' : 'Entrar na comunidade'}
            </Button>

            <p className="text-center text-[13px] leading-5 text-ink-3">
              Seus dados ficam seguros e não serão compartilhados com terceiros
            </p>
          </div>
        </form>
      </div>
    </section>
    </>
  )
}
