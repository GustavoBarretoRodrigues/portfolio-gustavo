import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectModal } from './components/ProjectModal'
import { ProjectsSection } from './components/ProjectsSection'
import { TechStack } from './components/TechStack'
import { Timeline } from './components/Timeline'
import { useProfile } from './hooks/useProfile'
import type { Project } from './types/project'

function App() {
  const { profile, setProfile } = useProfile()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <div className="min-h-screen bg-bg-main text-text-primary">
      <Header profile={profile} onChangeProfile={setProfile} />

      <main>
        <Hero profile={profile} />
        <ProjectsSection
          profile={profile}
          onSelectProject={setSelectedProject}
        />
        <TechStack profile={profile} />
        <Timeline />
        <About />
        <Contact profile={profile} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}

export default App
