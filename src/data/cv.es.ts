import type { CvData } from '../types';

/**
 * The phone number is the one piece of contact data that is not already public
 * elsewhere, so it stays out of the repository and out of the public web build.
 *
 * Set `VITE_CV_PHONE` in a local `.env.local` before running `pnpm pdf`: the PDF
 * you send to a person carries it. CI has no such file, so the page published at
 * /cv drops the line entirely — a phone number on a public page is a phone
 * number in a scraper's database.
 */
const PHONE = import.meta.env.VITE_CV_PHONE;

export const cvEs: CvData = {
  locale: 'es-ES',
  documentTitle: 'Gorka Erdozáin Carrascal — CV',

  ui: {
    download: 'Descargar PDF',
    downloadHint: 'Abre el diálogo de impresión: guárdalo como PDF',
    theme: 'Cambiar tema',
    language: 'Idioma',
  },

  header: {
    name: 'Gorka Erdozáin Carrascal',
    title: 'Desarrollador Frontend · React · TypeScript · Tooling de IA',
    location: 'Zaragoza, España',
    contacts: [
      ...(PHONE ? [{ label: PHONE }] : []),
      { label: 'hi@gorkadev.com', href: 'mailto:hi@gorkadev.com' },
      { label: 'linkedin.com/in/gorkadev', href: 'https://www.linkedin.com/in/gorkadev/' },
      { label: 'github.com/gorkadev', href: 'https://github.com/gorkadev' },
    ],
  },

  summary:
    'Desarrollador frontend con más de 3 años en un SaaS de gestión deportiva usado a diario por más de 700 centros ' +
    'en más de 20 países. Especializado en React, TypeScript y sistemas de componentes: he creado desde cero 76 de ' +
    'los 131 de la librería interna. Construyo además el tooling de IA que usa mi equipo —servidores MCP, skills y ' +
    'metodología agéntica— y lidero la formación interna.',

  sections: {
    experience: 'Experiencia profesional',
    projects: 'Proyectos propios',
    skills: 'Stack técnico',
    education: 'Formación',
    languages: 'Idiomas',
  },

  experience: [
    {
      company: 'Nubapp',
      context: 'SaaS de gestión de centros deportivos',
      location: 'Pamplona',
      roles: [
        { title: 'Desarrollador Frontend', period: 'Jul 2023 — Actualidad' },
        { title: 'Prácticas DAM', period: 'Mar 2023 — Jun 2023' },
      ],
      groups: [
        {
          label: 'Arquitectura y sistema de diseño',
          items: [
            'Creación desde cero de 76 de los 131 componentes de la librería interna sobre Radix UI y Base UI, con ' +
              'APIs de compound components, tipado estricto y accesibilidad heredada de las primitivas. 31 no ' +
              'tienen equivalente en catálogos públicos: calendario de reservas, validación de IBAN/BIC, ' +
              'cuestionarios, mapas.',
            'Diseño de la rejilla de datos sobre la que se apoyan las vistas de listado del panel (6.200 líneas): ' +
              'selección múltiple, filas anidadas, reordenación por arrastre, columnas configurables, paginación e ' +
              'internacionalización.',
            'Componentes de interfaz conversacional para las funcionalidades de IA del producto —hilo con ' +
              'autoscroll y anclaje, mensajes y burbujas—, con 3.500 líneas propias.',
            'Reorganización del frontend a screaming architecture: 25 módulos que nombran el dominio en lugar de la ' +
              'capa técnica, con hooks, modelos y tests colocados junto a la vista que los consume.',
          ],
        },
        {
          label: 'IA y Developer Experience',
          items: [
            'Diseño del ecosistema de IA de los dos repositorios: 28 skills propias —incluido el meta-tooling de ' +
              'creación y sincronización—, instrucciones anidadas con tabla de auto-invocación y scope, y scripts ' +
              'que las despliegan junto a los MCPs en cualquier agente.',
            'Metodología agéntica avanzada sobre ese ecosistema: subagentes en segundo plano, paralelización ' +
              'sobre worktrees aislados, desarrollo dirigido por especificación y sesiones de grilling para cerrar ' +
              'requisitos antes de escribir código.',
            'Skills que enlazan el código con las herramientas externas del equipo: gestión de incidencias en ' +
              'Jira, generación de commits y pull requests, y diagnóstico de consultas N+1 con medición ' +
              'comparativa publicada en la propia PR.',
            'Servidor MCP que expone la librería a los agentes mediante 7 herramientas de búsqueda, consulta y ' +
              'validación, de modo que el código generado parte siempre del catálogo real. En uso por todo el ' +
              'equipo frontend.',
            'Formación interna cada 1-2 meses a un equipo de 10-12 desarrolladores sobre programación agéntica y ' +
              'buenas prácticas de frontend, además del onboarding de nuevas incorporaciones.',
          ],
        },
        {
          label: 'Backend',
          items: [
            'Contribución a backend en PHP, Symfony y MySQL bajo arquitectura DDD: casos de uso, controladores, ' +
              'migración de endpoints y diagnóstico de rendimiento.',
          ],
        },
      ],
    },
  ],

  projects: [
    {
      name: 'api-zero',
      tagline: 'Open source · npm · MIT',
      description:
        'Cliente HTTP tipado para TypeScript y React que elimina el archivo de API escrito a mano en cada proyecto: ' +
        'reintentos con backoff y jitter, interceptores asíncronos para refresco de token, transportes ' +
        'intercambiables y contratos con Zod. Se sitúa por debajo de TanStack Query, que conserva la caché.',
      links: [
        { label: 'npmjs.com/org/api-zero', href: 'https://www.npmjs.com/org/api-zero' },
        { label: 'github.com/api-zero', href: 'https://github.com/api-zero' },
      ],
    },
    {
      // Sin página pública: ni este repositorio ni gorkadev.com enlazan factory.
      name: 'factory',
      tagline: 'Desarrollo activo · anunciado dic 2026',
      description:
        'Fábrica de software que convierte incidencias de Jira o Linear en pull requests con agentes de ' +
        'Claude Code en la propia máquina. Las PRs terminadas llegan a un panel Inbox con el commit en el ' +
        'que se verificaron, cuatro comprobaciones (tests, lint, typecheck, build), la confianza del ' +
        'agente y sus supuestos. Una persona da el visto bueno a cada merge; se están añadiendo bots ' +
        'específicos por tarea.',
      links: [],
    },
  ],

  // 26 technologies. Past ~25 the list dilutes instead of positioning, so only
  // what is backed by real work gets in. Out went the implicit (Git, HTML,
  // JavaScript) and what is not a technology at all (code review).
  skills: [
    {
      label: 'Frontend',
      items: ['React', 'TypeScript', 'SCSS', 'Tailwind CSS', 'Next.js'],
    },
    {
      label: 'UI y sistemas de diseño',
      items: ['Radix UI', 'Base UI', 'shadcn/ui', 'Storybook', 'Accesibilidad'],
    },
    {
      label: 'IA y tooling',
      items: ['MCP (Model Context Protocol)', 'Skills y workflows agénticos', 'Claude Code', 'GitHub Copilot', 'Rovo'],
    },
    {
      label: 'Calidad',
      items: ['Vitest', 'Jest', 'Cypress'],
    },
    {
      label: 'Backend y datos',
      items: ['PHP', 'Symfony', 'MySQL', 'DDD', 'Node.js'],
    },
    {
      label: 'Herramientas',
      items: ['Vite', 'Docker', 'Turborepo'],
    },
  ],

  education: [
    {
      degree: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      school: 'Cuatrovientos Centro Integrado, Pamplona',
      period: '2020 — 2023',
    },
    {
      degree: 'Técnico en Sistemas Microinformáticos y Redes (SMR)',
      school: 'Cuatrovientos Centro Integrado, Pamplona',
      period: '2018 — 2020',
    },
  ],

  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B2 · Lectura técnica fluida' },
  ],
};
