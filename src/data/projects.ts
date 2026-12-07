// Proyectos data-driven. Para agregar uno nuevo basta con añadir
// un objeto a este arreglo — la UI se genera sola.

export interface Project {
  id: string
  title: string
  description_es: string
  description_en: string
  /** Slugs de devicon para los badges de stack, ej. 'react', 'python'. */
  stack: string[]
  /** Repositorio. Opcional: hay proyectos privados / de clientes. */
  github?: string
  liveDemo?: string
  image?: string
}

export const projects: Project[] = [
  {
    id: 'mantenedor-tributario',
    title: 'mantenedor-tributario',
    description_es:
      'Sistema para gestionar calificaciones tributarias de corredores de bolsa: cargas masivas con flujo de aprobación, autenticación de dos factores, aislamiento de datos entre corredores y bitácora de auditoría verificable. Incluye, como prueba de concepto, un asistente que recupera contexto desde un grafo de conocimiento citando sus fuentes.',
    description_en:
      'Tax classification management system for stockbrokers: bulk uploads with an approval workflow, two-factor authentication, data isolation between brokers and a verifiable audit log. Includes, as a proof of concept, an assistant that retrieves context from a knowledge graph and cites its sources.',
    stack: ['react', 'typescript', 'fastapi', 'postgresql', 'mongodb', 'docker', 'graphrag'],
  },
  {
    id: 'automatizacion-cobranza',
    title: 'automatizacion-cobranza',
    description_es:
      'Cobranza automatizada con n8n y MCP: el dueño registra y edita las cuentas de sus clientes en Excel desde su asistente de IA, y el sistema envía los cobros por WhatsApp o correo en la fecha de corte de cada mes.',
    description_en:
      'Automated billing with n8n and MCP: the business owner records and edits client accounts in Excel from their AI assistant, and the system sends payment requests via WhatsApp or email on each month’s billing date.',
    stack: ['n8n', 'mcp', 'excel', 'whatsapp', 'email'],
  },
  {
    id: 'sistema-cafeteria',
    title: 'sistema-cafeteria',
    // ⚠️ Afinar descripción con features reales + agregar screenshot.
    description_es:
      'Sistema de gestión para cafetería desarrollado con React en el frontend y FastAPI + PostgreSQL en el backend. Incluye administración de productos, pedidos e inventario.',
    description_en:
      'Cafeteria management system built with React on the frontend and FastAPI + PostgreSQL on the backend. Includes product, order, and inventory management.',
    stack: ['react', 'typescript', 'fastapi', 'postgresql'],
    github: 'https://github.com/gsttps/sistema-cafeteria',
    // liveDemo: '',
    // image: '/projects/sistema-cafeteria.png',
  },
  {
    id: 'prototipo-osint',
    title: 'Herramienta de Osint',
    // ⚠️ Afinar descripción con lo que hace realmente el proyecto.
    description_es:
      'Prototipo de herramienta OSINT (Open Source Intelligence) para reconocimiento pasivo. Automatiza la recolección de información pública sobre dominios, IPs y usuarios a partir de fuentes abiertas, orientado a prácticas de ciberseguridad y análisis de superficie de ataque.',
    description_en:
      'OSINT (Open Source Intelligence) prototype tool for passive reconnaissance. Automates the collection of public information about domains, IPs, and users from open sources — built for cybersecurity practice and attack surface analysis.',
    stack: ['python'],
    github: 'https://github.com/gsttps/prototipo-osint',
    // liveDemo: '',
    // image: '/projects/prototipo-osint.png',
  },
]
