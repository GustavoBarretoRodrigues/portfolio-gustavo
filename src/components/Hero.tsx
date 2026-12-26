import type { ProfileMode } from '../types/project'

interface HeroProps {
  profile: ProfileMode
}

const subtitleByProfile: Record<ProfileMode, string> = {
  all: 'Desenvolvedor Full Stack | Automação de Processos | Soluções de TI',
  fullstack: 'Desenvolvedor Full Stack | Python, APIs REST & Automação',
  servicedesk: 'Analista de Suporte Técnico | GLPI, Infraestrutura & Processos',
}

const indicators = [
  {
    value: '~70%',
    description:
      'Redução estimada no tempo de execução de uma rotina automatizada.',
    accentClass: 'text-accent-blue',
  },
  {
    value: '5',
    description: 'Entidades configuradas na estrutura do GLPI.',
    accentClass: 'text-accent-green',
  },
  {
    value: '~20',
    description: 'Usuários atendidos semanalmente pelo chatbot.',
    accentClass: 'text-accent-blue',
  },
]

export function Hero({ profile }: HeroProps) {
  const isFullstackHighlighted = profile === 'fullstack'
  const isServiceDeskHighlighted = profile === 'servicedesk'

  return (
    <section
      id="inicio"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:py-24"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-text-secondary/20 bg-bg-card px-3 py-1 text-xs font-medium text-accent-green">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent-green"
              aria-hidden="true"
            />
            Portfólio Profissional
          </p>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            Gustavo B. Rodrigues
          </h1>

          <p
            className={`mt-3 text-base font-medium sm:text-lg ${
              profile === 'servicedesk'
                ? 'text-accent-green'
                : 'text-accent-blue'
            }`}
          >
            {subtitleByProfile[profile]}
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Desenvolvo soluções que automatizam processos, integram sistemas e
            otimizam operações de TI. Experiência prática com Python, APIs REST,
            GLPI e infraestrutura.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center rounded-lg bg-accent-blue px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-accent-blue/90 focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
            >
              Explorar Projetos
            </a>

            <a
              href="/curriculos/curriculo-fullstack.pdf"
              download
              className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
                isFullstackHighlighted
                  ? 'border-accent-blue bg-accent-blue/15 text-accent-blue focus:ring-accent-blue/50'
                  : 'border-text-secondary/25 bg-bg-card text-text-primary hover:border-accent-blue/60 hover:text-accent-blue focus:ring-accent-blue/40'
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
              className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
                isServiceDeskHighlighted
                  ? 'border-accent-green bg-accent-green/15 text-accent-green focus:ring-accent-green/50'
                  : 'border-text-secondary/25 bg-bg-card text-text-primary hover:border-accent-green/60 hover:text-accent-green focus:ring-accent-green/40'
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

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-text-secondary">
            <a
              href="https://github.com/GustavoBarretoRodrigues"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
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
              href="https://www.linkedin.com/in/gustavo-rodrigues-b5a018312/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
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

            <a
              href="mailto:gustavo.barreto013@hotmail.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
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
              gustavo.barreto013@hotmail.com
            </a>
          </div>
        </div>

        <aside
          aria-label="Indicadores de impacto"
          className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1"
        >
          {indicators.map((item) => (
            <div
              key={item.value}
              className="rounded-2xl border border-text-secondary/20 bg-bg-card p-5 transition-colors hover:border-text-secondary/35"
            >
              <p className={`text-3xl font-bold tracking-tight ${item.accentClass}`}>
                {item.value}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}
