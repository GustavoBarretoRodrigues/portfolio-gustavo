import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    id: 'chatbot-triagem',
    title: 'Chatbot de Triagem para Service Desk',
    shortTitle: 'Chatbot de Triagem',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Automação',
    impactMetric: '~20/semana',
    impactLabel: 'Usuários atendidos',
    summary:
      'Chatbot baseado em regras e fluxos de conversa integrado ao WhatsApp e à API do GLPI para consulta de artigos de FAQ, com retenção de 24h no PostgreSQL.',
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Evolution API',
      'API REST',
    ],
    featured: true,
    caseStudy: {
      overview:
        'Projeto de automação da triagem inicial de atendimento via WhatsApp utilizando fluxos determinísticos baseados em regras, sem uso de IA generativa.',
      problem:
        'Necessidade de organizar o primeiro contato dos usuários do Service Desk e facilitar o acesso rápido a orientações já documentadas em artigos de FAQ.',
      solution:
        'Integração do WhatsApp por meio da Evolution API com um back-end em FastAPI que conduz o fluxo de conversa, consulta exclusivamente artigos de FAQ na API do GLPI e armazena dados temporários no PostgreSQL com política de retenção de 24 horas (LGPD).',
      architecture: [
        'WhatsApp',
        'Evolution API',
        'FastAPI',
        'API GLPI + PostgreSQL',
      ],
      results: [
        'Estimativa de aproximadamente 20 usuários atendidos por semana.',
        'Retenção de dados limitada a 24 horas no PostgreSQL em alinhamento com a LGPD.',
        'Testes unitários aprovados para os fluxos desenvolvidos.',
      ],
      learnings: [
        'Estruturação de integrações entre mensageria, API REST e sistema de chamados.',
        'Aplicação prática de retenção temporária de dados considerando requisitos de privacidade (LGPD).',
        'Validação de fluxos baseados em regras com testes unitários.',
      ],
    },
  },
  {
    id: 'reestruturacao-glpi',
    title: 'Reestruturação do GLPI 11',
    shortTitle: 'Reestruturação GLPI 11',
    category: 'servicedesk',
    categoryLabel: 'Infraestrutura & Service Desk',
    impactMetric: '2/10 → 1/30',
    impactLabel: 'Redução de erros na abertura',
    summary:
      'Reestruturação do GLPI 11 para 5 entidades hospitalares, cobrindo perfis de acesso, categorias, formulários e regras de atribuição em ambiente de testes isolado.',
    technologies: ['GLPI 11', 'Docker', 'Ubuntu Server'],
    featured: true,
    caseStudy: {
      overview:
        'Revisão estrutural e validação de configurações do GLPI 11 para atender 5 entidades hospitalares com maior clareza operacional.',
      problem:
        'Abertura de chamados com erros recorrentes e necessidade de reorganizar entidades, perfis de acesso, categorias, formulários e regras de atribuição.',
      solution:
        'Reconfiguração completa das entidades hospitalares, perfis, categorias, formulários e regras de atribuição, validada previamente em ambiente de testes isolado utilizando VM com Ubuntu Server e Docker.',
      results: [
        'Redução relatada de erros na abertura de chamados de 2 em 10 para 1 em 30.',
        'Padronização de estrutura para 5 entidades hospitalares.',
        'Validação prévia realizada em ambiente isolado (Ubuntu Server + Docker).',
      ],
      learnings: [
        'Organização multi-entidade, controle de perfis e regras de atribuição no GLPI 11.',
        'Importância de validar alterações críticas em ambiente isolado antes da aplicação em produção.',
      ],
    },
  },
  {
    id: 'automacao-gmat',
    title: 'Automação de Liberação de Acessos',
    shortTitle: 'Automação GMAT',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Automação',
    impactMetric: '~70%',
    impactLabel: 'Redução no tempo de processo',
    summary:
      'Automação em segundo plano da rotina manual de liberação de acessos no sistema GMAT usando Python e Playwright.',
    technologies: ['Python', 'Playwright'],
    featured: false,
    caseStudy: {
      overview:
        'Desenvolvimento de script automatizado para executar em segundo plano a rotina de liberação de acessos no sistema GMAT.',
      problem:
        'A liberação de acessos exigia execução manual repetitiva, consumindo tempo operacional da equipe.',
      solution:
        'Implementação de automação com Python e Playwright executada em segundo plano, comparando o tempo do processo manual com o tempo do processo automatizado.',
      results: [
        'Redução estimada em torno de 70% no tempo do processo, obtida pela comparação entre execução manual e automatizada.',
      ],
      learnings: [
        'Automação de fluxos web repetitivos em segundo plano com Playwright.',
        'Comparação prática de desempenho entre rotina manual e automatizada.',
      ],
    },
  },
  {
    id: 'rede-corporativa',
    title: 'Topologia de Rede Corporativa',
    shortTitle: 'Rede Corporativa',
    category: 'servicedesk',
    categoryLabel: 'Infraestrutura & Service Desk',
    impactMetric: '4 depts',
    impactLabel: 'Departamentos segmentados',
    summary:
      'Planejamento e simulação de topologia de rede corporativa segmentada para Engenharia, TI Interno, Compras e Infraestrutura.',
    technologies: ['Redes', 'Sub-redes', 'Roteamento'],
    featured: false,
    caseStudy: {
      overview:
        'Projeto de planejamento e simulação de arquitetura de rede corporativa com segmentação departamental.',
      problem:
        'Necessidade de organizar e separar logicamente o tráfego entre quatro departamentos distintos em uma rede corporativa.',
      solution:
        'Elaboração e simulação de topologia segmentada com divisão em sub-redes e definição de roteamento para Engenharia, TI Interno, Compras e Infraestrutura.',
      results: [
        'Segmentação planejada e simulada para 4 departamentos: Engenharia, TI Interno, Compras e Infraestrutura.',
      ],
      learnings: [
        'Planejamento lógico de sub-redes e roteamento para organização departamental.',
        'Validação conceitual de topologias em ambiente simulado.',
      ],
    },
  },
]
