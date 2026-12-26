export function Footer() {
  return (
    <footer className="border-t border-text-secondary/15 bg-bg-main">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center text-sm text-text-secondary sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="font-medium text-text-primary">
            © {new Date().getFullYear()} Gustavo B. Rodrigues
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            Desenvolvido com React, TypeScript e Tailwind CSS
          </p>
        </div>

        <a
          href="#inicio"
          className="inline-flex items-center gap-1.5 rounded-lg border border-text-secondary/20 bg-bg-card px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-text-secondary/40 hover:text-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
        >
          Voltar ao topo
          <svg
            className="h-3.5 w-3.5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </a>
      </div>
    </footer>
  )
}
