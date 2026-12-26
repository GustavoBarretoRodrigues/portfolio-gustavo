import { skillGroups } from '../data/skills'
import type { ProfileMode, SkillGroup } from '../types/project'

interface TechStackProps {
  profile: ProfileMode
}

function getCoreCardClasses(group: SkillGroup, profile: ProfileMode): string {
  const base =
    'rounded-2xl border bg-bg-card p-6 transition-all duration-200'

  if (profile === 'all') {
    return `${base} border-text-secondary/20`
  }

  const isHighlighted = group.relatedProfiles.includes(profile)

  if (!isHighlighted) {
    return `${base} border-text-secondary/15 opacity-65`
  }

  if (profile === 'servicedesk') {
    return `${base} border-accent-green/50 ring-1 ring-inset ring-accent-green/20`
  }

  return `${base} border-accent-blue/50 ring-1 ring-inset ring-accent-blue/20`
}

function getHighlightLabel(profile: ProfileMode): string {
  if (profile === 'servicedesk') {
    return 'Destaque: Service Desk'
  }

  return 'Destaque: Full Stack'
}

export function TechStack({ profile }: TechStackProps) {
  const coreGroups = skillGroups.filter((group) => group.category === 'core')
  const learningGroups = skillGroups.filter(
    (group) => group.category === 'learning',
  )

  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl border-t border-text-secondary/15 px-4 py-14 sm:px-6 md:py-20"
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          Stack Técnica
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
          Organização das tecnologias e ferramentas por área, com separação clara
          entre a base principal e o que está em formação.
        </p>
      </div>

      <div className="mt-9">
        <h3 className="text-lg font-semibold tracking-tight text-text-primary">
          Tecnologias e ferramentas principais
        </h3>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          {coreGroups.map((group) => {
            const isHighlighted =
              profile !== 'all' && group.relatedProfiles.includes(profile)
            const badgeClasses =
              profile === 'servicedesk'
                ? 'border-accent-green/35 bg-accent-green/15 text-accent-green'
                : 'border-accent-blue/35 bg-accent-blue/15 text-accent-blue'

            return (
              <div
                key={group.id}
                className={getCoreCardClasses(group, profile)}
              >
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h4 className="text-base font-semibold text-text-primary">
                    {group.title}
                  </h4>

                  {isHighlighted && (
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClasses}`}
                    >
                      {getHighlightLabel(profile)}
                    </span>
                  )}
                </div>

                <ul
                  aria-label={`Tecnologias de ${group.title}`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-text-secondary/25 bg-bg-main/75 px-3 py-1.5 text-xs font-medium text-text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>

      {learningGroups.length > 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-text-secondary/35 bg-bg-card/60 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-text-primary">
                Tecnologias em formação
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Temas em estudo e desenvolvimento contínuo, ainda não aplicados
                como competências de produção.
              </p>
            </div>

            <span className="inline-flex items-center rounded-full border border-accent-blue/35 bg-accent-blue/15 px-3 py-1 text-xs font-medium text-accent-blue">
              Em desenvolvimento
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4">
            {learningGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-text-secondary/20 bg-bg-main/50 p-4"
              >
                <h4 className="text-sm font-semibold text-text-primary">
                  {group.title}
                </h4>

                <ul
                  aria-label={`Tecnologias em ${group.title}`}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-dashed border-accent-blue/40 bg-bg-card px-3 py-1.5 text-xs font-medium text-text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
