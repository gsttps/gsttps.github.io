// Experiencia profesional (fuente: CV 2026).
// Data-driven: para agregar un puesto basta con añadir un objeto al
// arreglo — la línea de tiempo de Experience.tsx se genera sola.
// Orden: del más reciente al más antiguo.

export interface Job {
  id: string
  role_es: string
  role_en: string
  company_es: string
  /** Si se omite, se usa `company_es` en ambos idiomas. */
  company_en?: string
  period_es: string
  period_en: string
  /** Puesto vigente → muestra el indicador "activo". */
  current?: boolean
  bullets_es: string[]
  bullets_en: string[]
  /** Tecnologías / temas clave (nombres neutros, no se traducen). */
  tags: string[]
}

export const jobs: Job[] = [
  {
    id: 'politropia',
    role_es: 'Desarrollador de Soluciones de IA',
    role_en: 'AI Solutions Developer',
    company_es: 'Politropia · práctica profesional',
    company_en: 'Politropia · internship',
    period_es: 'Sep 2026 — actualidad',
    period_en: 'Sep 2026 — present',
    current: true,
    bullets_es: [
      'Desarrollo de una solución con IA integrada en un sistema dirigido a instituciones nacionales.',
      'Investigación técnica y diseño de arquitectura para una solución basada en IA y GraphRAG.',
      'Implementación de pipelines RAG y GraphRAG con grafos de conocimiento en Neo4j y Redis.',
      'Orquestación de flujos con n8n e integración de herramientas y modelos mediante MCP.',
    ],
    bullets_en: [
      'Building an AI-integrated solution within a system aimed at national institutions.',
      'Technical research and architecture design for an AI and GraphRAG-based solution.',
      'Implementing RAG and GraphRAG pipelines with knowledge graphs on Neo4j and Redis.',
      'Orchestrating workflows with n8n and integrating tools and models through MCP.',
    ],
    tags: ['RAG', 'GraphRAG', 'Neo4j', 'Redis', 'n8n', 'MCP'],
  },
  {
    id: 'freelance',
    role_es: 'Desarrollador Full Stack',
    role_en: 'Full Stack Developer',
    company_es: 'Independiente · freelance',
    company_en: 'Independent · freelance',
    period_es: 'May 2026 — actualidad',
    period_en: 'May 2026 — present',
    current: true,
    bullets_es: [
      'Desarrollo de sistemas a medida según las necesidades de cada cliente.',
      'Automatización de procesos de negocio e integración de servicios mediante n8n.',
      'Diseño y desarrollo de landing pages responsivas orientadas al usuario final.',
    ],
    bullets_en: [
      'Building custom systems tailored to each client’s needs.',
      'Automating business processes and integrating services with n8n.',
      'Designing and developing responsive, user-focused landing pages.',
    ],
    tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'n8n'],
  },
  {
    id: 'soporte-ti',
    role_es: 'Técnico de Soporte TI',
    role_en: 'IT Support Technician',
    company_es: 'Servicio técnico · La Serena',
    company_en: 'IT services · La Serena',
    period_es: '2017 — 2023',
    period_en: '2017 — 2023',
    bullets_es: [
      'Soporte presencial y remoto de hardware, software y conectividad para pequeñas empresas y farmacias.',
      'Instalación y configuración de Windows y Linux; diagnóstico, reparación y mantenimiento de equipos.',
      'Armado de equipos a medida e implementación y mantenimiento de redes locales.',
    ],
    bullets_en: [
      'On-site and remote hardware, software and connectivity support for small businesses and pharmacies.',
      'Windows and Linux installation and configuration; equipment diagnosis, repair and maintenance.',
      'Custom PC builds plus setup and maintenance of local networks.',
    ],
    tags: ['Windows', 'Linux', 'LAN', 'Hardware'],
  },
]
