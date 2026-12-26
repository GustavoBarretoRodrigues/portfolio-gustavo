import { useEffect, useId, useRef, type MouseEvent } from 'react'
import type { Project } from '../types/project'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((element) => {
    if (element.hasAttribute('disabled') || element.hidden) {
      return false
    }

    const style = window.getComputedStyle(element)
    return style.display !== 'none' && style.visibility !== 'hidden'
  })
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const titleId = useId()
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!project) {
      return
    }

    const previousOverflow = document.body.style.overflow
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab' || !modalRef.current) {
        return
      }

      const focusableElements = getFocusableElements(modalRef.current)

      if (focusableElements.length === 0) {
        event.preventDefault()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      const activeElement = document.activeElement

      if (event.shiftKey) {
        if (
          activeElement === firstElement ||
          !modalRef.current.contains(activeElement)
        ) {
          event.preventDefault()
          lastElement.focus()
        }
        return
      }

      if (
        activeElement === lastElement ||
        !modalRef.current.contains(activeElement)
      ) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow

      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus()
      }
    }
  }, [project])

  if (!project) {
    return null
  }

  const isServiceDesk = project.category === 'servicedesk'

  const badgeClasses = isServiceDesk
    ? 'border-accent-green/35 bg-accent-green/15 text-accent-green'
    : 'border-accent-blue/35 bg-accent-blue/15 text-accent-blue'

  const accentTextClasses = isServiceDesk
    ? 'text-accent-green'
    : 'text-accent-blue'

  const accentRingClasses = isServiceDesk
    ? 'focus:ring-accent-green/50'
    : 'focus:ring-accent-blue/50'

  const architectureSteps = project.caseStudy.architecture

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-main/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-text-secondary/25 bg-bg-card shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-text-secondary/15 px-6 py-5">
          <div className="min-w-0">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${badgeClasses}`}
            >
              {project.categoryLabel}
            </span>

            <h2
              id={titleId}
              className="mt-3 text-xl font-bold tracking-tight text-text-primary sm:text-2xl"
            >
              {project.title}
            </h2>

            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className={`text-lg font-bold ${accentTextClasses}`}>
                {project.impactMetric}
              </span>
              <span className="text-xs text-text-secondary sm:text-sm">
                {project.impactLabel}
              </span>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar estudo de caso"
            className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-text-secondary/25 bg-bg-main/60 p-2 text-text-secondary transition-colors hover:border-text-secondary/45 hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-card ${accentRingClasses}`}
          >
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
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
              Visão geral
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {project.caseStudy.overview}
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
              Problema
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {project.caseStudy.problem}
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
              Solução
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {project.caseStudy.solution}
            </p>
          </section>

          {architectureSteps && architectureSteps.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
                Arquitetura
              </h3>
              <ol
                aria-label="Fluxo da arquitetura"
                className="mt-3 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:items-center"
              >
                {architectureSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row"
                  >
                    <span className="inline-flex w-full max-w-xs justify-center rounded-lg border border-text-secondary/25 bg-bg-main/70 px-3 py-2 text-center text-xs font-medium text-text-primary sm:w-auto sm:max-w-none sm:text-sm">
                      {step}
                    </span>
                    {index < architectureSteps.length - 1 && (
                      <svg
                        className={`h-4 w-4 shrink-0 rotate-90 sm:rotate-0 ${accentTextClasses}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
              Tecnologias
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-text-secondary/20 bg-bg-main/70 px-2.5 py-1 text-xs text-text-secondary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
              Resultados
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-text-secondary">
              {project.caseStudy.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
              Aprendizados
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-text-secondary">
              {project.caseStudy.learnings.map((learning) => (
                <li key={learning}>{learning}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex justify-end border-t border-text-secondary/15 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className={`rounded-lg border border-text-secondary/25 bg-bg-main/60 px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-text-secondary/45 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-card ${accentRingClasses}`}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}
