import { Header } from './components/Header'
import { useProfile } from './hooks/useProfile'
import type { ProfileMode } from './types/project'

const profileLabels: Record<ProfileMode, string> = {
  all: 'Visão completa',
  fullstack: 'Full Stack & Automação',
  servicedesk: 'Infraestrutura & Service Desk',
}

function App() {
  const { profile, setProfile } = useProfile()

  return (
    <div id="inicio" className="min-h-screen bg-bg-main text-text-primary">
      <Header profile={profile} onChangeProfile={setProfile} />

      <main className="mx-auto flex max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="w-full max-w-md rounded-2xl border border-text-secondary/20 bg-bg-card p-8 shadow-xl">
          <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            Perfil ativo
          </p>
          <p
            className={`mt-2 text-2xl font-bold ${
              profile === 'servicedesk'
                ? 'text-accent-green'
                : 'text-accent-blue'
            }`}
          >
            {profileLabels[profile]}
          </p>
          <p className="mt-3 text-sm text-text-secondary">
            Alterne os botões no cabeçalho para validar o estado e o parâmetro{' '}
            <code className="rounded bg-bg-main px-1.5 py-0.5 text-xs text-text-primary">
              ?perfil=
            </code>{' '}
            na URL.
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
