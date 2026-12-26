function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg-main px-6 py-12 text-text-primary">
      <div className="w-full max-w-md rounded-2xl border border-text-secondary/20 bg-bg-card p-8 text-center shadow-xl">
        <span className="inline-block rounded-full bg-accent-green/10 px-3 py-1 text-xs font-medium text-accent-green">
          Ambiente pronto
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-text-primary">
          Gustavo B. Rodrigues
        </h1>

        <p className="mt-2 text-sm text-text-secondary">
          Tailwind CSS v4 configurado com sucesso
        </p>

        <button
          type="button"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-accent-blue px-5 py-2.5 text-sm font-medium text-text-primary transition hover:bg-accent-blue/90 focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
        >
          Botão de exemplo
        </button>
      </div>
    </main>
  )
}

export default App
