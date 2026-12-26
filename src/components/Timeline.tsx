import { experiences } from '../data/experience'
import type { ExperienceItem } from '../types/project'

interface TimelineListProps {
  title: string
  items: ExperienceItem[]
  variant: 'work' | 'education'
}

function TimelineList({ title, items, variant }: TimelineListProps) {
  if (items.length === 0) {
    return null
  }

  const isEducation = variant === 'education'
  const lineClasses = isEducation
    ? 'border-accent-green/35'
    : 'border-accent-blue/35'
  const dotClasses = isEducation
    ? 'bg-accent-green ring-accent-green/20'
    : 'bg-accent-blue ring-accent-blue/20'
  const badgeClasses = isEducation
    ? 'border-accent-green/35 bg-accent-green/15 text-accent-green'
    : 'border-accent-blue/35 bg-accent-blue/15 text-accent-blue'
  const badgeLabel = isEducation ? 'Formação' : 'Experiência'

  return (
    <div>
      <h3 className="text-lg font-semibold tracking-tight text-text-primary">
        {title}
      </h3>

      <ol className={`mt-5 space-y-6 border-l-2 pl-6 sm:pl-8 ${lineClasses}`}>
        {items.map((item) => (
          <li key={item.id} className="relative">
            <span
              className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full ring-4 sm:-left-[39px] ${dotClasses}`}
              aria-hidden="true"
            />

            <div className="rounded-2xl border border-text-secondary/20 bg-bg-card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClasses}`}
                >
                  {badgeLabel}
                </span>

                <span className="text-xs font-medium text-text-secondary sm:text-sm">
                  {item.period}
                </span>
              </div>

              <h4 className="mt-4 text-base font-semibold tracking-tight text-text-primary sm:text-lg">
                {item.role}
              </h4>

              <p className="mt-1 text-sm font-medium text-text-secondary">
                {item.organization}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>

              {item.highlights.length > 0 && (
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-text-secondary">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Timeline() {
  const workItems = experiences.filter((item) => item.type === 'work')
  const educationItems = experiences.filter((item) => item.type === 'education')

  return (
    <section
      id="experiencia"
      className="mx-auto max-w-6xl border-t border-text-secondary/15 px-4 py-14 sm:px-6 md:py-20"
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          Experiência e Formação
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
          Trajetória profissional e formação acadêmica organizadas em linha do
          tempo.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
        <TimelineList
          title="Experiência Profissional"
          items={workItems}
          variant="work"
        />

        <TimelineList
          title="Formação Acadêmica"
          items={educationItems}
          variant="education"
        />
      </div>
    </section>
  )
}
