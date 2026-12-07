import { motion } from 'motion/react'
import { useI18n } from '../i18n/I18nContext'
import { SectionTitle } from './SectionTitle'

// Orden de las líneas que imprime el `whoami` de la terminal.
const FACT_KEYS = ['location', 'study', 'focus', 'experience', 'security'] as const

// Pilares del enfoque profesional (perfil del CV).
const PILLARS = ['ai', 'fullstack', 'infra'] as const

export function About() {
  const { t } = useI18n()

  return (
    <section id="sobre-mi" className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <SectionTitle kicker={t('about.kicker')} title={t('about.title')} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid items-start gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14"
      >
        <p className="text-text-secondary text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
          {t('about.p1')}
        </p>

        {/* El kicker dice "whoami": aquí está su salida real */}
        <div className="panel overflow-hidden font-mono text-sm">
          <div className="flex items-center justify-between border-b border-text-primary/[0.07] px-4 py-2 text-[11px] text-text-secondary">
            <span>gsttps@portfolio:~</span>
            <span>bash</span>
          </div>
          <div className="px-4 py-4">
            <p>
              <span className="text-neon-magenta">$</span>{' '}
              <span className="text-text-primary">whoami --verbose</span>
            </p>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
              {FACT_KEYS.map((key) => (
                <div key={key} className="contents">
                  <dt className="text-text-secondary">{t(`about.terminal.${key}`)}</dt>
                  <dd className={key === 'security' ? 'text-neon-magenta' : 'text-text-primary'}>
                    {t(`about.facts.${key}`)}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3" aria-hidden="true">
              <span className="text-neon-magenta">$</span>{' '}
              <span className="inline-block h-4 w-2 translate-y-0.5 animate-[blink_1.1s_steps(1)_infinite] bg-neon-cyan" />
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Enfoque: tres columnas, sin íconos decorativos ─────── */}
      <div className="mt-20">
        <p className="font-mono text-neon-magenta/80 mb-2 text-xs tracking-widest">
          {t('about.approach.kicker')}
        </p>
        <h3 className="text-text-primary text-xl font-semibold sm:text-2xl">
          {t('about.approach.title')}
        </h3>

        <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
          {PILLARS.map((key, i) => (
            <motion.article
              key={key}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              // Línea superior fina con un segmento cian: marca sin "cajita"
              className="relative border-t border-text-primary/10 pt-5 before:absolute before:-top-px before:left-0 before:h-px before:w-10 before:bg-neon-cyan"
            >
              <h4 className="font-mono text-text-primary text-sm font-medium tracking-wide uppercase">
                {t(`about.approach.${key}.title`)}
              </h4>
              <p className="text-text-secondary mt-3 text-[15px] leading-relaxed">
                {t(`about.approach.${key}.desc`)}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
