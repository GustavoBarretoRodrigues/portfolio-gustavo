import type { Project } from '../types/project'

interface ProjectCardProps {
  project: Project
  onSelectProject: (project: Project) => void
}

export function ProjectCard({ project, onSelectProject }: ProjectCardProps) {
  const isServiceDesk = project.category === 'servicedesk'

  const badgeClasses = isServiceDesk
    ? 'border-accent-green/35 bg-accent-green/15 text-accent-green'
    : 'border-accent-blue/35 bg-accent-blue/15 text-accent-blue'

  const metricClasses = isServiceDesk
    ? 'text-accent-green'
    : 'text-accent-blue'

  const hoverBorderClasses = isServiceDesk
    ? 'hover:border-accent-green/40'
    : 'hover:border-accent-blue/40'

  const buttonClasses = isServiceDesk
    ? 'border-accent-green/40 text-accent-green hover:bg-accent-green/15 focus:ring-accent-green/50'
    : 'border-accent-blue/40 text-accent-blue hover:bg-accent-blue/15 focus:ring-accent-blue/50'

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border border-text-secondary/20 bg-bg-card p-6 transition-colors duration-200 ${hoverBorderClasses}`}
    >
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${badgeClasses}`}
        >
          {project.categoryLabel}
        </span>

        <div className="text-left sm:text-right">
          <p className={`text-lg font-bold leading-tight ${metricClasses}`}>
            {project.impactMetric}
          </p>
          <p className="text-xs text-text-secondary">{project.impactLabel}</p>
        </div>
      </div>

      <h3 className="mt-5 text-xl font-semibold tracking-tight text-text-primary">
        {project.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        {project.summary}
      </p>

      <ul
        aria-label={`Tecnologias utilizadas em ${project.title}`}
        className="mt-5 flex flex-wrap gap-2"
      >
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-text-secondary/20 bg-bg-main/70 px-2.5 py-1 text-xs text-text-secondary"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-lg border bg-bg-main/40 px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-card sm:w-auto ${buttonClasses}`}
        >
          Ver Estudo de Caso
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
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </article>
  )
}
