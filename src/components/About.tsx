export function About() {
  return (
    <section
      id="sobre"
      className="mx-auto max-w-6xl border-t border-text-secondary/15 px-4 py-14 sm:px-6 md:py-20"
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          Sobre mim
        </h2>
      </div>

      <div className="mt-8 rounded-2xl border border-text-secondary/20 bg-bg-card p-6 sm:p-8">
        <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base">
          <p>
            Atualmente curso Sistemas de Informação e atuo na prática unindo
            suporte técnico, infraestrutura e desenvolvimento de automações. Essa
            vivência me permite enxergar a tecnologia tanto pelo lado de quem
            constrói quanto pelo lado de quem opera e utiliza os sistemas no dia
            a dia.
          </p>

          <p>
            Tenho facilidade em transitar entre desenvolvimento de software,
            automação de processos e administração de ambientes como GLPI,
            Docker e Ubuntu Server, buscando sempre resolver problemas reais com
            clareza e objetividade.
          </p>

          <p>
            Meu foco está em construir soluções organizadas, bem documentadas e
            fáceis de manter, que gerem ganho prático para a equipe e para quem
            depende da ferramenta.
          </p>
        </div>
      </div>
    </section>
  )
}
