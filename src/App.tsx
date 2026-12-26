import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { useProfile } from './hooks/useProfile'
import type { Project } from './types/project'

function App() {
  const { profile, setProfile } = useProfile()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project)
  }

  return (
    <div className="min-h-screen bg-bg-main text-text-primary">
      <Header profile={profile} onChangeProfile={setProfile} />

      <main>
        <Hero profile={profile} />
        <ProjectsSection
          profile={profile}
          onSelectProject={handleSelectProject}
        />
      </main>

      {selectedProject && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-text-secondary/25 bg-bg-card px-4 py-3 shadow-xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-accent-green">
                Projeto selecionado (modal na Etapa 7)
              </p>
              <p className="mt-0.5 text-sm font-semibold text-text-primary">
                {selectedProject.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Fechar aviso de projeto selecionado"
              className="rounded-md px-1.5 py-0.5 text-xs text-text-secondary transition-colors hover:bg-bg-main hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
            >
              Fechar
            </button>
          </div>
        </aside>
      )}
    </div>
  )
}

export default App
