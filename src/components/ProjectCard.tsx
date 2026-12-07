import { motion } from 'motion/react'
import { ExternalLink, Network, type LucideIcon } from 'lucide-react'
import { Github } from './BrandIcons'
import type { Project } from '../data/projects'
import { useI18n } from '../i18n/I18nContext'

// Botón "Código" oculto de momento. Cambiar a true para volver a mostrarlo.
const SHOW_CODE_LINK = false

// slug del stack -> { clase devicon o ícono lucide (opcionales), etiqueta legible }
// Los íconos van monocromos (sin `colored`) para que el stack no compita con el texto.
const STACK_META: Record<string, { icon?: string; lucide?: LucideIcon; label: string }> = {
  react: { icon: 'devicon-react-original', label: 'React' },
  typescript: { icon: 'devicon-typescript-plain', label: 'TypeScript' },
  javascript: { icon: 'devicon-javascript-plain', label: 'JavaScript' },
  fastapi: { icon: 'devicon-fastapi-plain', label: 'FastAPI' },
  python: { icon: 'devicon-python-plain', label: 'Python' },
  postgresql: { icon: 'devicon-postgresql-plain', label: 'PostgreSQL' },
  mongodb: { icon: 'devicon-mongodb-plain', label: 'MongoDB' },
  tailwindcss: { icon: 'devicon-tailwindcss-original', label: 'Tailwind' },
  vite: { icon: 'devicon-vitejs-plain', label: 'Vite' },
  docker: { icon: 'devicon-docker-plain', label: 'Docker' },
  graphrag: { lucide: Network, label: 'GraphRAG' },
  n8n: { label: 'n8n' },
  mcp: { label: 'MCP' },
  excel: { label: 'Excel' },
  whatsapp: { label: 'WhatsApp' },
  email: { label: 'Email' },
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { lang, t } = useI18n()
  const description = lang === 'es' ? project.description_es : project.description_en
  const showCode = SHOW_CODE_LINK && Boolean(project.github)

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="panel flex flex-col overflow-hidden"
    >
      {/* Solo se muestra imagen si existe: nada de placeholders vacíos */}
      {project.image && (
        <div className="h-48 overflow-hidden border-b border-text-primary/[0.07]">
          <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-mono text-text-primary text-base font-medium">
          <span className="text-neon-magenta">~/</span>
          {project.title}
        </h3>

        <p className="text-text-secondary mt-3 flex-1 text-[15px] leading-relaxed">
          {description}
        </p>

        {/* Stack */}
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-text-primary/[0.07] pt-4">
          {project.stack.map((slug) => {
            const meta = STACK_META[slug]
            return (
              <li key={slug} className="font-mono text-text-secondary flex items-center gap-1.5 text-xs">
                {meta?.icon && <i className={`${meta.icon} text-sm`} aria-hidden="true" />}
                {meta?.lucide && <meta.lucide size={13} aria-hidden="true" />}
                {meta?.label ?? slug}
              </li>
            )
          })}
        </ul>

        {/* Links (solo si hay alguno que mostrar) */}
        {(showCode || project.liveDemo) && (
          <div className="mt-5 flex gap-4">
            {showCode && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-neon-cyan flex items-center gap-1.5 text-sm transition-colors"
              >
                <Github size={16} /> {t('projects.viewCode')}
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-neon-magenta flex items-center gap-1.5 text-sm transition-colors"
              >
                <ExternalLink size={16} /> {t('projects.liveDemo')}
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}
