import { useEffect, useRef, useState } from 'react'
import type { ProfileMode } from '../types/project'

interface ContactProps {
  profile: ProfileMode
}

type CopyStatus = 'idle' | 'copied' | 'error'

const EMAIL_ADDRESS = 'gustavo.barreto013@hotmail.com'
const GITHUB_URL = 'https://github.com/GustavoBarretoRodrigues'
const LINKEDIN_URL = 'https://www.linkedin.com/in/gustavo-rodrigues-b5a018312/'

export function Contact({ profile }: ContactProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const timeoutRef = useRef<number | null>(null)

  const clearScheduledReset = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      clearScheduledReset()
    }
  }, [])

  const scheduleReset = () => {
    clearScheduledReset()
    timeoutRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
      timeoutRef.current = null
    }, 2500)
  }

  const handleCopyEmail = async () => {
    clearScheduledReset()

    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      setCopyStatus('error')
      scheduleReset()
      return
    }

    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopyStatus('copied')
      scheduleReset()
    } catch {
      setCopyStatus('error')
      scheduleReset()
    }
  }

  const isFullstackHighlighted = profile === 'fullstack'
  const isServiceDeskHighlighted = profile === 'servicedesk'

  return (
    <section
      id="contato"
      className="mx-auto max-w-6xl border-t border-text-secondary/15 px-4 py-14 sm:px-6 md:py-20"
    >
      <div className="rounded-2xl border border-text-secondary/20 bg-bg-card p-6 sm:p-8 lg:p-10">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            Vamos conversar?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
            Aberto a oportunidades Júnior em Desenvolvimento Full Stack,
            Automação ou Service Desk, nas modalidades CLT ou PJ, em Porto
            Alegre ou remoto.
          </p>
        </div>

        <div className="mt-7">
          <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            E-mail
          </p>
          <p className="mt-1 break-all text-base font-semibold text-text-primary sm:text-lg">
            {EMAIL_ADDRESS}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-blue px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-accent-blue/90 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 focus:ring-offset-2 focus:ring-offset-bg-card"
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            Enviar e-mail
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-text-secondary/25 bg-bg-main/60 px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-text-secondary/45 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 focus:ring-offset-2 focus:ring-offset-bg-card"
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
            Copiar e-mail
          </button>

          <p
            aria-live="polite"
            className={`min-h-[1.25rem] text-sm font-medium ${
              copyStatus === 'copied'
                ? 'text-accent-green'
                : 'text-text-secondary'
            }`}
          >
            {copyStatus === 'copied' && 'E-mail copiado!'}
            {copyStatus === 'error' &&
              'Não foi possível copiar automaticamente. Copie o endereço exibido acima.'}
          </p>
        </div>

        <div className="mt-8 grid gap-6 border-t border-text-secondary/15 pt-7 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
              Links profissionais
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir perfil no GitHub em nova aba"
                className="inline-flex items-center gap-2 rounded-lg border border-text-secondary/20 bg-bg-main/50 px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-text-secondary/45 focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                GitHub
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir perfil no LinkedIn em nova aba"
                className="inline-flex items-center gap-2 rounded-lg border border-text-secondary/20 bg-bg-main/50 px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-text-secondary/45 focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
              Currículos
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="/curriculos/curriculo-fullstack.pdf"
                download
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
                  isFullstackHighlighted
                    ? 'border-accent-blue bg-accent-blue/15 text-accent-blue focus:ring-accent-blue/50'
                    : 'border-text-secondary/25 bg-bg-main/50 text-text-primary hover:border-accent-blue/60 hover:text-accent-blue focus:ring-accent-blue/40'
                }`}
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                Baixar CV Full Stack
              </a>

              <a
                href="/curriculos/curriculo-servicedesk.pdf"
                download
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
                  isServiceDeskHighlighted
                    ? 'border-accent-green bg-accent-green/15 text-accent-green focus:ring-accent-green/50'
                    : 'border-text-secondary/25 bg-bg-main/50 text-text-primary hover:border-accent-green/60 hover:text-accent-green focus:ring-accent-green/40'
                }`}
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                Baixar CV Service Desk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
