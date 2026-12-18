import { localeTags, type Locale } from './site-language'

export const researchPaths = {
  pt: '/pesquisas',
  en: '/en/research',
  es: '/es/investigacion',
} as const satisfies Record<Locale, string>

export const researchCopy = {
  pt: {
    title: 'Pesquisas no Geoparque Caiuá',
    description: 'Consulte os artigos e trabalhos apresentados em eventos sobre o Geoparque Caiuá e temas relacionados.',
    back: 'Voltar ao Geoparque', language: 'Idioma da página',
    article: 'Artigos científicos', proceedings: 'Trabalhos em eventos',
    read: 'Ler PDF', newTab: 'abre em nova aba',
  },
  en: {
    title: 'Research at Caiuá Geopark',
    description: 'Explore journal articles and conference papers on Caiuá Geopark and related topics.',
    back: 'Back to the Geopark', language: 'Page language',
    article: 'Journal articles', proceedings: 'Conference papers',
    read: 'Read PDF', newTab: 'opens in a new tab',
  },
  es: {
    title: 'Investigaciones en el Geoparque Caiuá',
    description: 'Consulta artículos y trabajos presentados en congresos sobre el Geoparque Caiuá y temas relacionados.',
    back: 'Volver al Geoparque', language: 'Idioma de la página',
    article: 'Artículos científicos', proceedings: 'Trabajos en congresos',
    read: 'Leer PDF', newTab: 'se abre en una nueva pestaña',
  },
} as const

export function researchMetadata(locale: Locale) {
  return {
    title: researchCopy[locale].title,
    description: researchCopy[locale].description,
    alternates: {
      canonical: researchPaths[locale],
      languages: {
        [localeTags.pt]: researchPaths.pt,
        [localeTags.en]: researchPaths.en,
        [localeTags.es]: researchPaths.es,
        'x-default': researchPaths.pt,
      },
    },
  }
}

type Study = {
  file: string
  title: string
  authors: string
  year: number
  language: 'pt-BR' | 'en'
  source?: string
}

export const articles: Study[] = [
  {
    file: 'Menegassi et al 2025 - Geoheritage and preliminary inventory.pdf',
    title: 'Geoheritage and preliminary inventory: Initial approaches for developing the Caiuá Geopark Project',
    authors: 'Menegassi, Silva & Borba',
    year: 2025,
    language: 'en',
    source: 'Boletín de la Sociedad Geológica Mexicana, 77(3), A061025',
  },
]

export const proceedings: Study[] = [
  {
    file: 'Menegassi et al 2026 - The Geological History of the Basaltic Flows and the Caiuá Desert.pdf',
    title: 'The Geological History of the Basaltic Flows and the Caiuá Desert in the Context of the Caiuá Geopark Project',
    authors: 'Menegassi et al.',
    year: 2026,
    language: 'en',
    source: 'Geomorphosites 2026',
  },
  {
    file: 'Silva et al 2026 - Integrating Geodiversity into Conservation Planning.pdf',
    title: 'Integrating Geodiversity into Conservation Planning: A Case Study of the Brazilian Amazon Biome',
    authors: 'Silva et al.',
    year: 2026,
    language: 'en',
    source: '11th IAG International Conference on Geomorphology',
  },
  {
    file: 'Silva et al 2026 - Mapeamento e análise dos índices de geodiversidade.pdf',
    title: 'Mapeamento e análise dos índices de geodiversidade dos Geoparques Mundiais da UNESCO no Brasil',
    authors: 'Silva et al.',
    year: 2026,
    language: 'pt-BR',
  },
  {
    file: 'Silva et al 2026 - The Interrelationship between Geodiversity and Biodiversity.pdf',
    title: 'The Interrelationship between Geodiversity and Biodiversity: A Didactic Approach in Paraná State Parks',
    authors: 'Silva et al.',
    year: 2026,
    language: 'en',
    source: '11th IAG International Conference on Geomorphology',
  },
  {
    file: 'Silva et al 2025 - Application of university extension to promote community engagement.pdf',
    title: 'Application of University Extension to Promote Community Engagement and Scientific Dissemination of the Caiuá Geopark Project',
    authors: 'Silva, Sander & Brumatti',
    year: 2025,
    language: 'en',
    source: '11th International Conference on UNESCO Global Geoparks',
  },
  {
    file: 'Menegassi et al 2025 - Caiuá Geopark Project - between fossils and waterfalls.pdf',
    title: 'Caiuá Geopark Project: Between Fossils and Waterfalls, a Story from the Cretaceous',
    authors: 'Menegassi, Silva & Salzer',
    year: 2025,
    language: 'en',
    source: '11th International Conference on UNESCO Global Geoparks',
  },
  {
    file: 'Pim et al 2025 - Geoproducts for Economic Development in the Caiuá Geopark Project.pdf',
    title: 'Geoproducts for Economic Development in the Caiuá Geopark Project',
    authors: 'Pim, Salzer & Silva',
    year: 2025,
    language: 'en',
    source: '11th International Conference on UNESCO Global Geoparks',
  },
  {
    file: 'Menegassi et al 2025 - Geopatrimônio e índices de geodiversidade.pdf',
    title: 'Geopatrimônio e Índices de Geodiversidade: análise comparativa entre as Cataratas do Iguaçu e o Salto Paiquerê',
    authors: 'Menegassi et al.',
    year: 2025,
    language: 'pt-BR',
    source: 'VII Simpósio Brasileiro de Patrimônio Geológico',
  },
  {
    file: 'Menegassi et al 2025 - Levantamento preliminar de roteiro geoturístico.pdf',
    title: 'Levantamento preliminar de roteiro geoturístico no território do Projeto Geoparque Caiuá – PR',
    authors: 'Menegassi et al.',
    year: 2025,
    language: 'pt-BR',
  },
  {
    file: 'Sant’Ana et al 2025 - Projeto Geoparque Caiuá - desafios e oportunidades para o turismo.pdf',
    title: 'Projeto Geoparque Caiuá: desafios e oportunidades para o turismo e o desenvolvimento sustentável do noroeste do Paraná',
    authors: 'Sant’Ana et al.',
    year: 2025,
    language: 'pt-BR',
  },
  {
    file: 'Zambon e Silva 2025 - Proposta de mapeamento interativo de atrativos geoturísticos.pdf',
    title: 'Proposta de mapeamento interativo de atrativos geoturísticos para valorização e divulgação do território no Projeto Geoparque Caiuá – PR',
    authors: 'Zambon & Silva',
    year: 2025,
    language: 'pt-BR',
  },
  {
    file: 'Reis et al 2025 - SWOT analysis for local development strategies.pdf',
    title: 'SWOT Analysis for Local Development Strategies in the Caiuá Geopark',
    authors: 'Reis et al.',
    year: 2025,
    language: 'en',
    source: '11th International Conference on UNESCO Global Geoparks',
  },
  {
    file: 'Sant’Ana et al 2024 - As descobertas paleontológicas como indutor de desenvolvimento territorial.pdf',
    title: 'As descobertas paleontológicas como indutor de desenvolvimento territorial: o exemplo do Geoparque Caiuá',
    authors: 'Sant’Ana et al.',
    year: 2024,
    language: 'pt-BR',
  },
  {
    file: 'Pereira et al 2024 - Desenvolvimento econômico através do geoturismo.pdf',
    title: 'Desenvolvimento econômico através do geoturismo no município de Cruzeiro do Oeste (PR)',
    authors: 'Pereira et al.',
    year: 2024,
    language: 'pt-BR',
  },
  {
    file: 'Silva e Dantas 2024 - Distribuição dos índices de geodiversidade.pdf',
    title: 'Distribuição dos índices de geodiversidade no território do Projeto de Geoparque Caiuá',
    authors: 'Silva & Dantas',
    year: 2024,
    language: 'pt-BR',
  },
  {
    file: 'Menegassi et al 2024 - Geoturismo e sustentabilidade.pdf',
    title: 'Geoturismo e sustentabilidade: uma breve análise nos Objetivos de Desenvolvimento Sustentável da ONU para a Agenda de 2030',
    authors: 'Menegassi, Caraminan & Cruz',
    year: 2024,
    language: 'pt-BR',
  },
  {
    file: 'Menegassi e Silva 2024 - Inventariação preliminar de geossítios.pdf',
    title: 'Inventariação preliminar de geossítios como subsídio para o Projeto de Geoparque Caiuá (PR)',
    authors: 'Menegassi & Silva',
    year: 2024,
    language: 'pt-BR',
  },
  {
    file: 'Sant’Ana et al 2024 - Projeto Geoparque Caiuá - proposta de um novo geoparque.pdf',
    title: 'Projeto Geoparque Caiuá: proposta de um novo geoparque no noroeste do Paraná',
    authors: 'Sant’Ana et al.',
    year: 2024,
    language: 'pt-BR',
  },
]
