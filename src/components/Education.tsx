import { motion } from 'motion/react'
import { GraduationCap, Award } from 'lucide-react'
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

      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
        {/* ── Formación académica ─────────────────────────── */}
        <div>
          <h3 className="font-mono text-neon-cyan/80 mb-4 text-xs tracking-widest uppercase">
            {t('education.academic')}
          </h3>
          <ul className="space-y-4">
            {degrees.map((d, i) => (
              <motion.li
                key={d.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="neon-border-cyan flex gap-4 rounded-lg bg-bg-elevated/60 p-5"
              >
                <GraduationCap className="text-neon-cyan mt-0.5 shrink-0" size={22} />
                <div>
                  <p className="font-display text-text-primary text-base font-semibold">
                    {es ? d.title_es : d.title_en}
                  </p>
                  <p className="font-mono text-text-secondary mt-1 text-sm">
                    {es ? d.institution_es : (d.institution_en ?? d.institution_es)}
                  </p>
                  <p
                    className={`font-mono mt-2 flex items-center gap-1.5 text-xs tracking-wider uppercase ${
                      d.current ? 'text-neon-magenta' : 'text-neon-cyan/80'
                    }`}
                  >
                    {d.current && (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-magenta" />
                    )}
                    {es ? d.status_es : d.status_en}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* ── Cursos y certificaciones ────────────────────── */}
        <div>
          <h3 className="font-mono text-neon-cyan/80 mb-4 text-xs tracking-widest uppercase">
            {t('education.certifications')}
          </h3>
          <ul className="space-y-3">
            {certifications.map((c, i) => (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="neon-border-magenta flex items-start gap-4 rounded-md bg-bg-elevated/60 px-4 py-3"
              >
                <Award className="text-neon-magenta mt-0.5 shrink-0" size={18} />
                <div className="min-w-0 flex-1">
                  <p className="text-text-primary text-sm font-medium">
                    {es ? c.name_es : (c.name_en ?? c.name_es)}
                  </p>
                  <p className="font-mono text-text-secondary mt-0.5 text-xs">{c.issuer}</p>
                </div>
                <span className="font-mono text-neon-cyan shrink-0 text-xs">{c.year}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
