import type { CvData } from '../types';

export const cvEs: CvData = {
  header: {
    name: 'Gorka Erdozáin Carrascal',
    title: 'Desarrollador Frontend · React · TypeScript · Tooling de IA',
    location: 'Pamplona, España',
    contacts: [
      { label: '000 000 000' },
      { label: 'hi@gorkadev.com', href: 'mailto:hi@gorkadev.com' },
      { label: 'linkedin.com/in/gorkadev', href: 'https://www.linkedin.com/in/gorkadev/' },
      { label: 'github.com/gorkadev', href: 'https://github.com/gorkadev' },
    ],
  },

  summary:
    'Desarrollador frontend con más de 3 años en un SaaS de gestión deportiva usado a diario por más de 700 centros ' +
    'en más de 20 países. Especializado en React y TypeScript, con foco en sistemas de componentes: he creado desde ' +
    'cero la nueva generación de la librería interna sobre Radix UI y Base UI. Construyo además el tooling de IA que ' +
    'usa mi equipo —servidores MCP, skills y workflows agénticos— y lidero la formación interna sobre programación ' +
    'asistida por IA.',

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
            'Creación desde cero de los 10 componentes de nueva generación de la librería interna (tabla, selector, ' +
              'datepicker, tabs, formularios) sobre Radix UI y Base UI, con APIs de compound components, tipado ' +
              'estricto y accesibilidad de serie. Autor principal de 83 de los 122 componentes y segundo ' +
              'contribuidor del repositorio.',
            'Diseño y desarrollo del componente de tabla de datos de nueva generación (6.200 líneas, 40 archivos): ' +
              'filtrado, ordenación, paginación, internacionalización y persistencia de estado. Hoy es la base de ' +
              'las vistas de listado del panel de administración.',
            'Migración del sistema de estilos de Tailwind a SCSS mediante una tabla de equivalencias y una skill de ' +
              'migración reutilizable, unificando componentes que antes mezclaban librerías dispares o CSS a mano.',
            'Rediseño de la estructura del frontend hacia una organización modular granular (25 módulos), acercando ' +
              'hooks, tests y utilidades a la vista que los consume y reduciendo el acoplamiento con la carpeta común.',
          ],
        },
        {
          label: 'IA y Developer Experience',
          items: [
            'Desarrollo de un servidor MCP que expone la librería de componentes a agentes de IA mediante 7 ' +
              'herramientas de búsqueda, consulta y validación, evitando que los asistentes generen componentes ' +
              'inexistentes. En uso por todo el equipo frontend.',
            'Diseño del ecosistema de IA de los dos repositorios del producto: 28 skills propias —incluido el ' +
              'meta-tooling de creación y sincronización—, instrucciones anidadas con tabla de auto-invocación y ' +
              'scope, y scripts que despliegan skills y MCPs a cualquier agente del equipo.',
            'Formación interna cada 1-2 meses a un equipo de 10-12 desarrolladores sobre programación agéntica, ' +
              'workflows con IA y buenas prácticas de frontend, además del onboarding y mentoring de nuevas ' +
              'incorporaciones.',
          ],
        },
        {
          label: 'Backend',
          items: [
            'Contribución a backend en PHP, Symfony y MySQL bajo arquitectura DDD: casos de uso, controladores, ' +
              'migración de endpoints a la nueva versión de la API y diagnóstico de problemas de rendimiento N+1.',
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
        'Ecosistema de tres paquetes TypeScript para cliente HTTP tipado: motor de reintentos con backoff y jitter, ' +
        'interceptores asíncronos, transportes intercambiables, bindings de React y contratos con Zod. Monorepo con ' +
        'Turborepo y changesets, documentación desplegada.',
      links: ['api-zero.vercel.app', 'github.com/api-zero'],
    },
  ],

  // 26 tecnologias. Por encima de ~25 el listado diluye en lugar de posicionar,
  // asi que solo entra lo que se sostiene con trabajo hecho. Fuera lo implicito
  // (Git, HTML, JavaScript) y lo que no es una tecnologia (code review).
  skills: [
    {
      label: 'Frontend',
      items: ['React', 'TypeScript', 'SCSS', 'Tailwind CSS', 'Next.js'],
    },
    {
      label: 'UI y sistemas de diseño',
      items: ['Radix UI', 'Base UI', 'shadcn/ui', 'Storybook', 'Accesibilidad (WAI-ARIA)'],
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
