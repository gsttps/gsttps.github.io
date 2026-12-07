import { motion } from 'motion/react'
import { degrees, certifications } from '../data/education'
import { useI18n } from '../i18n/I18nContext'
import { SectionTitle } from './SectionTitle'

/** Formación académica + cursos y certificaciones.
    Datos en src/data/education.ts. */
export function Education() {
  const { t, lang } = useI18n()
  const es = lang === 'es'

  return (
    <section id="formacion" className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <SectionTitle kicker={t('education.kicker')} title={t('education.title')} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="grid gap-12 md:grid-cols-[1fr_1.35fr]"
      >
        {/* ── Formación académica ─────────────────────────── */}
        <div>
          <h3 className="font-mono text-text-secondary mb-4 text-xs tracking-[0.2em] uppercase">
            {t('education.academic')}
          </h3>
          <ul className="space-y-3">
            {degrees.map((d) => (
              <li key={d.id} className="panel p-5">
                <p className="text-text-primary font-semibold">{es ? d.title_es : d.title_en}</p>
                <p className="text-text-secondary mt-1 text-sm">
                  {es ? d.institution_es : (d.institution_en ?? d.institution_es)}
                </p>
                <p
                  className={`font-mono mt-3 flex items-center gap-1.5 text-xs ${
                    d.current ? 'text-neon-magenta' : 'text-neon-cyan/80'
                  }`}
                >
                  {d.current && (
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-magenta" />
                  )}
                  {es ? d.status_es : d.status_en}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Cursos y certificaciones: lista con año alineado ── */}
        <div>
          <h3 className="font-mono text-text-secondary mb-4 text-xs tracking-[0.2em] uppercase">
            {t('education.certifications')}
          </h3>
          <ul className="border-t border-text-primary/10">
            {certifications.map((c) => (
              <li
                key={c.id}
                className="flex items-baseline gap-4 border-b border-text-primary/10 py-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-text-primary text-[15px]">
                    {es ? c.name_es : (c.name_en ?? c.name_es)}
                  </p>
                  <p className="text-text-secondary mt-0.5 text-sm">{c.issuer}</p>
                </div>
                <span className="font-mono text-neon-cyan/80 shrink-0 text-xs">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
