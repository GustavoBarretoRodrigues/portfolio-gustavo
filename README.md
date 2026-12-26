# Portfólio — Gustavo B. Rodrigues

Portfólio profissional de página única desenvolvido para apresentar projetos, stack técnica, trajetória e formas de contato em **Desenvolvimento Full Stack**, **Automação de Processos** e **Infraestrutura / Service Desk**.

## ✨ Funcionalidades

- **Perfis dinâmicos via URL (`?perfil=`):**
  - Padrão (`/`): visão completa (`Todos`).
  - `?perfil=fullstack`: destaca projetos, stack e currículo de Full Stack & Automação.
  - `?perfil=servicedesk`: destaca projetos, stack e currículo de Infraestrutura & Service Desk.
- **Filtro local de projetos:** permite explorar outras áreas na seção de projetos sem alterar o perfil global nem a URL.
- **Modal acessível de estudos de caso:** foco gerenciado (*focus trap*), fechamento com `Escape` e clique fora, e exibição responsiva da arquitetura quando disponível.
- **Stack técnica e trajetória:** separação entre tecnologias principais e em formação, além de linha do tempo independente para experiência profissional e formação acadêmica.
- **Contato prático:** cópia de e-mail com feedback via `aria-live="polite"`, links externos e download direto dos dois currículos em PDF.
- **Responsividade, acessibilidade e SEO:** suporte a `prefers-reduced-motion`, semântica HTML e metadados Open Graph.

## 🛠️ Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- ESLint

## 📁 Estrutura Principal

```text
src/
├── components/   # Header, Hero, ProjectsSection, ProjectCard, ProjectModal, TechStack, Timeline, About, Contact, Footer
├── data/         # Dados centralizados (projetos, skills e experiência)
├── hooks/        # useProfile (sincronização com ?perfil= na URL)
└── types/        # Interfaces TypeScript
public/
└── curriculos/   # Currículos em PDF (Full Stack e Service Desk)
