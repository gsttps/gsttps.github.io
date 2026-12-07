import { motion } from 'motion/react'
import {
  ShieldCheck,
  Crosshair,
  BrainCircuit,
  Server,
  Database,
  FileSearch,
  Network,
  Plug,
  Cpu,
  Bot,
  Workflow,
  Braces,
  ScanSearch,
  type LucideIcon,
} from 'lucide-react'
import { skillCategories, type SkillCategory } from '../data/skills'
import { useI18n } from '../i18n/I18nContext'
import { SectionTitle } from './SectionTitle'

// Mapa de iconos lucide referenciables desde skills.ts con el prefijo 'lucide:'.
// Para añadir uno nuevo: impórtalo arriba y agrégalo aquí con su clave.
const LUCIDE_MAP: Record<string, LucideIcon> = {
  crosshair: Crosshair,
  'file-search': FileSearch,
  network: Network,
  plug: Plug,
  'brain-circuit': BrainCircuit,
  cpu: Cpu,
  bot: Bot,
  workflow: Workflow,
  braces: Braces,
  database: Database,
  server: Server,
  'scan-search': ScanSearch,
}

export function Skills() {
  const { t } = useI18n()

  return (
    <section id="skills" className="bg-bg-elevated/30 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle kicker={t('skills.kicker')} title={t('skills.title')} />

        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((category, i) => (
            <CategoryCard key={category.id} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  const { t, lang } = useI18n()
  const isSecurity = category.accent === 'magenta'
  const accent = isSecurity ? 'text-neon-magenta' : 'text-neon-cyan'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`panel p-6 ${category.note ? 'md:col-span-2' : ''}`}
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-text-primary text-xs font-medium tracking-[0.2em] uppercase">
          {t(`skills.categories.${category.id}`)}
        </h3>
        {category.note && (
          <span className={`font-mono text-[11px] ${accent}`}>
            {'// '}
            {t(`skills.notes.${category.note}`)}
          </span>
        )}
      </div>

      <ul className="flex flex-wrap gap-2">
        {category.skills.map((skill) => {
          // Nombre según idioma (name_en solo si está definido)
          const label = lang === 'en' && skill.name_en ? skill.name_en : skill.name

          // Resuelve el ícono lucide si el icon usa el prefijo 'lucide:'
          const lucideKey = skill.icon?.startsWith('lucide:')
            ? skill.icon.slice('lucide:'.length)
            : null
          const LucideGlyph = lucideKey ? LUCIDE_MAP[lucideKey] : null

          return (
            <li
              key={skill.name}
              className={`group flex items-center gap-2 rounded border border-text-primary/[0.08] bg-bg-base/40 px-2.5 py-1.5 text-sm text-text-primary/90 transition-colors ${
                isSecurity ? 'hover:border-neon-magenta/50' : 'hover:border-neon-cyan/50'
              }`}
            >
              {/* Íconos monocromos: se tiñen del acento solo al pasar el cursor */}
              <span
                className={`text-text-secondary flex shrink-0 transition-colors ${
                  isSecurity ? 'group-hover:text-neon-magenta' : 'group-hover:text-neon-cyan'
                }`}
              >
                {LucideGlyph ? (
                  <LucideGlyph size={15} />
                ) : skill.icon ? (
                  <i className={`${skill.icon} text-base`} aria-hidden="true" />
                ) : (
                  <ShieldCheck size={15} />
                )}
              </span>
              <span className="font-mono text-[13px]">{label}</span>
            </li>
          )
        })}
      </ul>
    </motion.div>
  )
}
