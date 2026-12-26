import { useState } from 'react'
import { projects } from '../data/projects'
import type { ProfileMode, Project } from '../types/project'
import { ProjectCard } from './ProjectCard'

interface ProjectsSectionProps {
  profile: ProfileMode
  onSelectProject: (project: Project) => void
}

const filterOptions: { mode: ProfileMode; label: string }[] = [
  { mode: 'all', label: 'Todos' },
  { mode: 'fullstack', label: 'Full Stack & Automação' },
  { mode: 'servicedesk', label: 'Infraestrutura & Service Desk' },
]

function getFilterButtonClasses(mode: ProfileMode, isActive: boolean): string {
  const base =
    'rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-main'

  if (!isActive) {
    return `${base} border-text-secondary/20 bg-bg-card text-text-secondary hover:border-text-secondary/40 hover:text-text-primary focus:ring-accent-blue/50`
  }

  if (mode === 'servicedesk') {
    return `${base} border-accent-green/50 bg-accent-green/15 text-accent-green focus:ring-accent-green/50`
  }

  return `${base} border-accent-blue/50 bg-accent-blue/15 text-accent-blue focus:ring-accent-blue/50`
}

export function ProjectsSection({
  profile,
  onSelectProject,
}: ProjectsSectionProps) {
  const [prevProfile, setPrevProfile] = useState<ProfileMode>(profile)
  const [selectedFilter, setSelectedFilter] = useState<ProfileMode>(profile)

  if (prevProfile !== profile) {
    setPrevProfile(profile)
    setSelectedFilter(profile)
  }

  const filteredProjects = projects.filter((project) => {
    if (selectedFilter === 'all') {
      return true
    }

    return project.category === selectedFilter
  })

  return (
    <section
      id="projetos"
      className="mx-auto max-w-6xl border-t border-text-secondary/15 px-4 py-14 sm:px-6 md:py-20"
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          Projetos em destaque
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
          Soluções desenvolvidas em automação, integração de sistemas, suporte
          técnico e infraestrutura.
        </p>
      </div>

      <div
        role="group"
        aria-label="Filtrar projetos por área"
        className="mt-7 flex flex-wrap gap-2.5"
      >
        {filterOptions.map((option) => (
          <button
            key={option.mode}
            type="button"
            aria-pressed={selectedFilter === option.mode}
            onClick={() => setSelectedFilter(option.mode)}
            className={getFilterButtonClasses(
              option.mode,
              selectedFilter === option.mode,
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-text-secondary/20 bg-bg-card p-8 text-center">
          <p className="text-sm text-text-secondary">
            Nenhum projeto encontrado para o filtro selecionado.
          </p>
        </div>
      )}
    </section>
  )
}
