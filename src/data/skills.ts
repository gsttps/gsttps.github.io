// Skills agrupados por categoría (spec §6.4).
// Editar este arreglo agrega/quita badges automáticamente.
//
// `icon` admite tres formatos:
//   · 'devicon-…'      → clase devicon (CDN), se renderiza coloreada
//   · 'lucide:nombre'  → ícono de lucide-react (ver LUCIDE_MAP en Skills.tsx)
//   · null             → fallback genérico (escudo)
//
// `name_en` es opcional: solo se usa cuando el nombre cambia entre idiomas
// (ej. "Herramientas de seguridad ofensiva" → "Offensive security tools").
// Los nombres de tecnologías (React, Python…) son neutros y no lo necesitan.

export interface Skill {
  name: string
  /** Nombre alternativo en inglés. Si se omite, se usa `name` en ambos idiomas. */
  name_en?: string
  icon: string | null
}

export interface SkillCategory {
  /** Clave de i18n: skills.categories.<id> */
  id: 'ai' | 'frontend' | 'backend' | 'databases' | 'infra' | 'security'
  /** Acento visual: cyan por defecto, magenta para seguridad (el "plus"). */
  accent: 'cyan' | 'magenta'
  /** Si está definido, la card ocupa el ancho completo y muestra la
      etiqueta skills.notes.<note> (ej. "Foco principal"). */
  note?: 'focus' | 'plus'
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    accent: 'cyan',
    note: 'focus',
    skills: [
      { name: 'RAG', icon: 'lucide:file-search' },
      { name: 'GraphRAG', icon: 'lucide:network' },
      { name: 'MCP', icon: 'lucide:plug' },
      {
        name: 'Integración de LLMs',
        name_en: 'LLM integration',
        icon: 'lucide:brain-circuit',
      },
      {
        name: 'Fine-tuning de modelos locales',
        name_en: 'Local model fine-tuning',
        icon: 'lucide:cpu',
      },
      { name: 'Agentes IA', name_en: 'AI agents', icon: 'lucide:bot' },
      { name: 'n8n', icon: 'lucide:workflow' },
    ],
  },
  {
    id: 'frontend',
    accent: 'cyan',
    skills: [
      { name: 'React', icon: 'devicon-react-original' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain' },
      { name: 'Vite', icon: 'devicon-vitejs-plain' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original' },
      { name: 'HTML5', icon: 'devicon-html5-plain' },
      { name: 'CSS3', icon: 'devicon-css3-plain' },
    ],
  },
  {
    id: 'backend',
    accent: 'cyan',
    skills: [
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'FastAPI', icon: 'devicon-fastapi-plain' },
      { name: 'APIs REST', name_en: 'REST APIs', icon: 'lucide:braces' },
      { name: 'SQL', icon: 'lucide:database' },
    ],
  },
  {
    id: 'databases',
    accent: 'cyan',
    skills: [
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
      { name: 'Neo4j', icon: 'devicon-neo4j-plain' },
      { name: 'Redis', icon: 'devicon-redis-plain' },
      { name: 'MongoDB', icon: 'devicon-mongodb-plain' },
      { name: 'Oracle SQL', icon: 'devicon-oracle-original' },
    ],
  },
  {
    id: 'infra',
    accent: 'cyan',
    skills: [
      { name: 'Linux (Arch)', icon: 'devicon-archlinux-plain' },
      { name: 'Docker', icon: 'devicon-docker-plain' },
      { name: 'Nginx', icon: 'devicon-nginx-original' },
      { name: 'Apache', icon: 'devicon-apache-plain' },
      { name: 'Caddy', icon: 'lucide:server' },
      { name: 'Windows Server', icon: 'devicon-windows11-original' },
      { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark' },
      { name: 'Azure', icon: 'devicon-azure-plain' },
      { name: 'Git', icon: 'devicon-git-plain' },
      { name: 'GitHub', icon: 'devicon-github-original' },
    ],
  },
  {
    id: 'security',
    accent: 'magenta',
    note: 'plus',
    skills: [
      {
        name: 'Análisis de vulnerabilidades en Linux',
        name_en: 'Linux vulnerability analysis',
        icon: 'lucide:scan-search',
      },
      {
        name: 'Herramientas de seguridad ofensiva',
        name_en: 'Offensive security tools',
        icon: 'lucide:crosshair',
      },
      { name: 'Bash', icon: 'devicon-bash-plain' },
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'Google Cybersecurity Certificate', icon: 'devicon-google-plain' },
    ],
  },
]
