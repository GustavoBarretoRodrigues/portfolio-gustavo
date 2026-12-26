import { useState } from 'react'
import type { ProfileMode } from '../types/project'

interface HeaderProps {
  profile: ProfileMode
  onChangeProfile: (mode: ProfileMode) => void
}

const navLinks = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#stack', label: 'Stack' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
]

const profileOptions: { mode: ProfileMode; label: string }[] = [
  { mode: 'all', label: 'Todos' },
  { mode: 'fullstack', label: 'Full Stack' },
  { mode: 'servicedesk', label: 'Service Desk' },
]

function getProfileButtonClasses(mode: ProfileMode, isActive: boolean): string {
  const base =
    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-bg-card'

  if (!isActive) {
    return `${base} text-text-secondary hover:bg-bg-main/70 hover:text-text-primary focus:ring-accent-blue/50`
  }

  if (mode === 'servicedesk') {
    return `${base} bg-accent-green/20 text-accent-green ring-1 ring-inset ring-accent-green/40 focus:ring-accent-green/50`
  }

  return `${base} bg-accent-blue/20 text-accent-blue ring-1 ring-inset ring-accent-blue/40 focus:ring-accent-blue/50`
}

export function Header({ profile, onChangeProfile }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleCloseMenu = () => {
    setIsMenuOpen(false)
  }

  const handleSelectProfile = (mode: ProfileMode) => {
    onChangeProfile(mode)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-text-secondary/15 bg-bg-main/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#inicio"
          onClick={handleCloseMenu}
          className="shrink-0 text-sm font-semibold tracking-tight text-text-primary transition-colors hover:text-accent-blue sm:text-base"
        >
          Gustavo B. Rodrigues
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-1 rounded-lg border border-text-secondary/20 bg-bg-card p-1 lg:flex">
          {profileOptions.map((option) => (
            <button
              key={option.mode}
              type="button"
              aria-pressed={profile === option.mode}
              onClick={() => handleSelectProfile(option.mode)}
              className={getProfileButtonClasses(
                option.mode,
                profile === option.mode,
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex items-center justify-center rounded-lg border border-text-secondary/20 bg-bg-card p-2 text-text-primary transition-colors hover:border-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 lg:hidden"
        >
          {isMenuOpen ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-text-secondary/15 bg-bg-main/95 px-4 pb-4 pt-3 backdrop-blur-md lg:hidden">
          <nav
            aria-label="Navegação mobile"
            className="flex flex-col gap-1 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleCloseMenu}
                className="rounded-lg px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-bg-card hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 border-t border-text-secondary/15 pt-3 md:mt-0 md:border-t-0 md:pt-0">
            <p className="mb-2 px-1 text-xs font-medium text-text-secondary">
              Filtrar perfil
            </p>
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-text-secondary/20 bg-bg-card p-1.5">
              {profileOptions.map((option) => (
                <button
                  key={option.mode}
                  type="button"
                  aria-pressed={profile === option.mode}
                  onClick={() => handleSelectProfile(option.mode)}
                  className={getProfileButtonClasses(
                    option.mode,
                    profile === option.mode,
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
