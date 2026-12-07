// Formación académica y certificaciones (fuente: CV 2026).
// Data-driven: Education.tsx renderiza ambos arreglos.

export interface Degree {
  id: string
  title_es: string
  title_en: string
  institution_es: string
  institution_en?: string
  status_es: string
  status_en: string
  /** En curso → indicador "activo". */
  current?: boolean
}

export interface Certification {
  id: string
  name_es: string
  /** Si se omite, se usa `name_es` en ambos idiomas. */
  name_en?: string
  issuer: string
  year: string
}

export const degrees: Degree[] = [
  {
    id: 'ing-informatica',
    title_es: 'Ingeniería en Informática',
    title_en: 'Computer Engineering',
    institution_es: 'INACAP · jornada vespertina',
    institution_en: 'INACAP · evening program',
    status_es: 'En curso',
    status_en: 'In progress',
    current: true,
  },
  {
    id: 'analista-programador',
    title_es: 'Técnico Analista Programador',
    title_en: 'Programmer Analyst (technical degree)',
    institution_es: 'INACAP',
    status_es: 'Egresado 2026',
    status_en: 'Graduated 2026',
  },
]

export const certifications: Certification[] = [
  {
    id: 'google-cybersecurity',
    name_es: 'Certificado Profesional de Ciberseguridad de Google',
    name_en: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google · Coursera',
    year: '2026',
  },
  {
    id: 'uchile-backend',
    name_es: 'Desarrollo Backend Essentials',
    name_en: 'Backend Development Essentials',
    issuer: 'Universidad de Chile · Educación Continua',
    year: '2025',
  },
  {
    id: 'aiep-web',
    name_es: 'Diplomado en Diseño y Desarrollo Web',
    name_en: 'Diploma in Web Design & Development',
    issuer: 'AIEP · SENCE',
    year: '2025',
  },
  {
    id: 'cisco-cybersecurity',
    name_es: 'Fundamentos de Ciberseguridad',
    name_en: 'Cybersecurity Fundamentals',
    issuer: 'Cisco Networking Academy',
    year: '2024',
  },
  {
    id: 'cisco-it-essentials',
    name_es: 'IT Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2015',
  },
]
