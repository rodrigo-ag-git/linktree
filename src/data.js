import perfilImg from './perfil.png'

export const profile = {
  name: 'Rodrigo Alexandre Gonçalves',
  role: 'Desenvolvedor full-stack',
  bio: `Arquiteto de soluções digitais.
Apoiando times na construção de sistemas Web e Desktop.
Meu papel é transformar necessidades de negócio em arquiteturas sólidas e escaláveis.`,
  avatarUrl: perfilImg,
}

export const projects = [
  {
    name: 'QS CRM',
    description: 'CRM completo para gestão de relacionamento com clientes.',
    url: 'https://crm.qsai.com.br',
    demo: {
      email: 'demo@qsai.com.br',
      password: 'D3mo#123456!',
    },
  },
  {
    name: 'QS Finance',
    description: 'Plataforma de análise financeira interativa.',
    url: 'https://finance.qsai.com.br',
    demo: {
      email: 'demo@qsai.com.br',
      password: 'D3mo#123456!',
    },
  },
  {
    name: 'QS Stock',
    description: 'Sistema de gestão de estoque e distribuição.',
    url: 'https://stock.qsai.com.br',
    demo: {
      email: 'demo@qsai.com.br',
      password: 'D3mo#123456!',
    },
  },
  {
    name: 'Vota Brasil',
    description: 'Visualização geográfica interativa: mapa coroplético por município mostrando a distribuição de votos por partido em UF nas Eleições 2014, 2022, 2026 (1º Turno) e 2026 (2º Turno). Projeto criado durante processo seletivo.',
    url: 'https://votabrasil.qsai.com.br',
  },
  {
    name: 'Fitbem',
    description: 'Sistema de gestão da saúde e bem-estar, com foco em conectar pessoas a profissionais de saúde. Projeto acadêmico.',
    url: 'https://fitbem.qsai.com.br',
  },
]

export const socialLinks = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rodrigo-alexandre-goncalves/',
    icon: 'linkedin',
  },
  {
    label: 'E-mail',
    url: 'mailto:rodrigo.ag.dev@gmail.com',
    icon: 'mail',
  },
]
