import { motion } from 'motion/react'
import {
  MapPin,
  GraduationCap,
  BrainCircuit,
  Server,
  ShieldCheck,
  Layers,
  Container,
} from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'
import { SectionTitle } from './SectionTitle'

export function About() {
  const { t, dict } = useI18n()

  const facts = [
    { icon: MapPin, value: dict.about.facts.location },
    { icon: GraduationCap, value: dict.about.facts.study },
    { icon: BrainCircuit, value: dict.about.facts.focus },
    { icon: Server, value: dict.about.facts.experience },
    { icon: ShieldCheck, value: dict.about.facts.security },
  ]

  // Pilares del enfoque profesional (perfil del CV).
  const pillars = [
    { key: 'ai', icon: BrainCircuit },
    { key: 'fullstack', icon: Layers },
    { key: 'infra', icon: Container },
  ] as const

  return (
    <section id="sobre-mi" className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <SectionTitle kicker={t('about.kicker')} title={t('about.title')} />

      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-text-secondary space-y-5 text-base leading-relaxed sm:text-lg"
        >
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-3"
        >
          {facts.map(({ icon: Icon, value }) => (
            <li
              key={value}
              className="neon-border-cyan flex items-center gap-3 rounded-md bg-bg-elevated/60 px-4 py-3"
            >
              <Icon className="text-neon-cyan shrink-0" size={20} />
              <span className="font-mono text-text-primary text-sm">{value}</span>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* ── Enfoque: tres pilares ─────────────────────────────── */}
      <div className="mt-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <p className="font-mono text-neon-magenta/80 mb-1 text-xs tracking-widest">
            {t('about.approach.kicker')}
          </p>
          <h3 className="font-display text-text-primary text-xl font-semibold tracking-tight sm:text-2xl">
            {t('about.approach.title')}
          </h3>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map(({ key, icon: Icon }, i) => (
            <motion.article
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="neon-border-cyan rounded-lg bg-bg-elevated/60 p-5"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-md border border-neon-cyan/30 bg-bg-base/60">
                  <Icon className="text-neon-cyan" size={18} />
                </span>
                <h4 className="font-display text-text-primary text-base font-semibold">
                  {t(`about.approach.${key}.title`)}
                </h4>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                {t(`about.approach.${key}.desc`)}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
