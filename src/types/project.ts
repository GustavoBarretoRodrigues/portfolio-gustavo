export type ProfileMode = 'all' | 'fullstack' | 'servicedesk'

export type ProjectCategory = 'fullstack' | 'servicedesk'

export interface ProjectCaseStudy {
  overview: string
  problem: string
  solution: string
  architecture?: string[]
  results: string[]
  learnings: string[]
}

export interface Project {
  id: string
  title: string
  shortTitle: string
  category: ProjectCategory
  categoryLabel: string
  impactMetric: string
  impactLabel: string
  summary: string
  technologies: string[]
  featured: boolean
  caseStudy: ProjectCaseStudy
}

export interface SkillGroup {
  id: string
  title: string
  category: 'core' | 'learning'
  relatedProfiles: ProjectCategory[]
  skills: string[]
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  type: 'work' | 'education'
  description: string
  highlights: string[]
}
