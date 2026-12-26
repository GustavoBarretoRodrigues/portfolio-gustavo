import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { useProfile } from './hooks/useProfile'

function App() {
  const { profile, setProfile } = useProfile()

  return (
    <div className="min-h-screen bg-bg-main text-text-primary">
      <Header profile={profile} onChangeProfile={setProfile} />

      <main>
        <Hero profile={profile} />
      </main>
    </div>
  )
}

export default App
