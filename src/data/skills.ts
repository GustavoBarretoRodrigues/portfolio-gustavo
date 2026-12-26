import type { SkillGroup } from '../types/project'

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Front-end',
    category: 'core',
    relatedProfiles: ['fullstack'],
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'backend-automacao',
    title: 'Back-end e Automação',
    category: 'core',
    relatedProfiles: ['fullstack'],
    skills: ['Python', 'FastAPI', 'APIs REST', 'Playwright', 'Git/GitHub'],
  },
  {
    id: 'dados',
    title: 'Dados',
    category: 'core',
    relatedProfiles: ['fullstack', 'servicedesk'],
    skills: ['PostgreSQL', 'SQL', 'Power BI', 'DAX', 'Power Query'],
  },
  {
    id: 'infraestrutura',
    title: 'Infraestrutura',
    category: 'core',
    relatedProfiles: ['servicedesk'],
    skills: ['GLPI', 'Docker', 'Ubuntu Server', 'Active Directory', 'Redes'],
  },
  {
    id: 'em-formacao',
    title: 'Em formação',
    category: 'learning',
    relatedProfiles: ['fullstack'],
    skills: ['Agentes de IA', 'CrewAI', 'MCP'],
  },
]
