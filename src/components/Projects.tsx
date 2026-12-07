import { projects } from '../data/projects'
import { useT } from '../i18n/I18nContext'
import { SectionTitle } from './SectionTitle'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  const t = useT()

  return (
    <section id="proyectos" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle kicker={t('projects.kicker')} title={t('projects.title')} />

        {/* Dos columnas: las descripciones son largas y respiran mejor */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Aviso breve en lugar de una card vacía */}
        <p className="font-mono text-text-secondary mt-8 text-sm">
          <span className="text-neon-magenta">//</span> {t('projects.soon')}
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-[blink_1.1s_steps(1)_infinite] bg-neon-cyan/70"
          />
        </p>
      </div>
    </section>
  )
}
