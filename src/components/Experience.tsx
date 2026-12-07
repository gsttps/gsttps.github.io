import { motion } from 'motion/react'
import { jobs, type Job } from '../data/experience'
import { useI18n } from '../i18n/I18nContext'
import { SectionTitle } from './SectionTitle'

/** Línea de tiempo vertical de experiencia profesional.
    Datos en src/data/experience.ts (más reciente primero). */
export function Experience() {
  const { t } = useI18n()

  return (
    <section id="experiencia" className="bg-bg-elevated/30 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle kicker={t('experience.kicker')} title={t('experience.title')} />

        {/* La línea vertical vive en el <ol>; cada nodo se posiciona sobre ella */}
        <ol className="relative space-y-8 border-l border-neon-cyan/20 pl-6 sm:pl-10">
          {jobs.map((job, i) => (
            <JobItem key={job.id} job={job} index={i} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function JobItem({ job, index }: { job: Job; index: number }) {
  const { lang, t } = useI18n()
  const es = lang === 'es'
  const role = es ? job.role_es : job.role_en
  const company = es ? job.company_es : (job.company_en ?? job.company_es)
  const period = es ? job.period_es : job.period_en
  const bullets = es ? job.bullets_es : job.bullets_en

  return (
    <motion.li
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      {/* Nodo de la línea de tiempo */}
      <span
        aria-hidden="true"
        className={`absolute top-6 -left-[31px] h-3 w-3 rounded-full border-2 sm:-left-[47px] ${
          job.current
            ? 'border-neon-magenta bg-neon-magenta glow-magenta'
            : 'border-neon-cyan/60 bg-bg-base'
        }`}
      />

      <article className="panel p-5 sm:p-6">
        <header className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div>
            <h3 className="text-text-primary text-lg font-semibold">{role}</h3>
            {company && <p className="font-mono text-neon-cyan/80 mt-1 text-sm">{company}</p>}
          </div>

          <div className="flex items-center gap-2">
            {job.current && (
              <span className="font-mono flex items-center gap-1.5 text-[11px] tracking-widest text-neon-magenta uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-magenta" />
                {t('experience.current')}
              </span>
            )}
            <span className="font-mono text-text-secondary text-xs whitespace-nowrap">
              {period}
            </span>
          </div>
        </header>

        <ul className="text-text-secondary space-y-2 text-[15px] leading-relaxed">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2.5">
              <span className="font-mono text-neon-magenta/70 shrink-0">{'>'}</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <ul className="font-mono text-text-secondary mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-text-primary/[0.07] pt-4 text-xs">
          {job.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </article>
    </motion.li>
  )
}
