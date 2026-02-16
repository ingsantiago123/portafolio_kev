import { Project, Skill, ProfessionalProject } from '../types';

// Base URL de Vite (en dev: '/', en prod: '/personal-portfolio/')
const base = import.meta.env.BASE_URL;

// ═══════════════════════════════════════════
// INFORMACIÓN PERSONAL
// ═══════════════════════════════════════════
export const personalInfo = {
  name: 'Kevin Santiago Garzón',
  shortName: 'Santiago',
  title: 'Full-Stack Developer',
  subtitle: 'PHP · Laravel · React · Automatización + IA · WordPress/Moodle Plugins',
  email: 'faunakevin2021@gmail.com',
  phone: '+57 322 479 5426',
  location: 'Bogotá, Colombia',
  linkedin: 'https://www.linkedin.com/in/kevin-santiago-garzon-fauna-b52aa9249/',
  github: 'https://github.com/ingsantiago123',
  availability: 'Freelance & Proyectos',
  // ➜ Coloca tu foto en: public/images/profile.png
  profilePhoto: `${base}images/profile.png`,
  summary:
    'Desarrollador Full-Stack con 3+ años de experiencia en PHP, Laravel, React y MySQL. Especializado en plataformas web (LMS, gestores, sistemas internos). Me diferencio por integrar IA (OpenAI API) y automatización con n8n, Google Workspace APIs y Apps Script. Desarrollo plugins en WordPress y Moodle con PHP nativo.',
};

// ═══════════════════════════════════════════
// EXPERIENCIA LABORAL
// ═══════════════════════════════════════════
export interface ExperienceData {
  role: string;
  company: string;
  period: string;
  description: string;
  blocks: { title: string; items: string[] }[];
}

export const experiences: ExperienceData[] = [
  {
    role: 'Asistente de Plataforma (Funciones de Desarrollador Full-Stack)',
    company: 'Fundación Alberto Merani',
    period: 'Ago 2024 — Dic 2025',
    description:
      'Desarrollo completo de plataformas internas, automatización con IA y administración de CMS/LMS.',
    blocks: [
      {
        title: 'Desarrollo (Laravel + React)',
        items: [
          'Construí un gestor de proyectos que centralizó la gestión antes dispersa en Excel y comunicación verbal, logrando trazabilidad documental segura y seguimiento por tareas/fases/subtareas.',
          'Implementé módulos de usuarios, roles/permisos (RBAC), historial de cambios e indicadores de rendimiento (KPIs), eliminando dispersión y reduciendo retrabajo.',
          'Integré Google Drive API para gestión documental automatizada con permisos dinámicos por proyecto.',
        ],
      },
      {
        title: 'Automatización + IA (n8n + OpenAI)',
        items: [
          'Implementé sistema de corrección y estandarización de estilos para documentos de +150 páginas con n8n + OpenAI API, reduciendo tiempos y costos en ~80% (de 2‑3 semanas a pocos días) y eliminando contratación externa.',
          'Integré IA con flujos corporativos usando n8n + APIs + Apps Script, incluyendo validaciones, rutas de excepción, logs y trazabilidad completa.',
        ],
      },
      {
        title: 'WordPress / Moodle (PHP nativo)',
        items: [
          'Desarrollé sistema para creación de CECOs (centros de costo) en PHP que redujo tiempo de ejecución en ~70% al pasar de proceso manual a automatizado con registro en base de datos.',
          'Administré Moodle: instalación/actualización de plugins, configuración de roles/permisos e integraciones personalizadas.',
        ],
      },
    ],
  },
  {
    role: 'Desarrollador de Software',
    company: 'Campbell Group S.A.S',
    period: 'Jun 2023 — Jun 2024',
    description:
      'Desarrollo de plataformas LMS, sistemas empresariales y mantenimiento de aplicaciones en PHP/Laravel.',
    blocks: [
      {
        title: 'Desarrollo de Plataforma LMS (Lulopy) — PHP nativo + MySQL',
        items: [
          'Construí plataforma LMS completa en PHP nativo + MySQL: arquitectura multi-módulo (usuarios, cursos, matrículas, evaluaciones, progreso, reportes).',
          'Implementé sistema de roles y permisos multi-nivel, módulos de evaluación (quizzes, tareas) con seguimiento de avance.',
          'Integré pasarela de pagos con WooCommerce para matrículas y activaciones en producción.',
          'Diseñé arquitectura con enfoque en seguridad, rendimiento y mantenibilidad del código.',
        ],
      },
      {
        title: 'Desarrollo y Mantenimiento de Sistemas',
        items: [
          'Desarrollo y mantenimiento de sistemas empresariales en PHP/Laravel: implementación de módulos, correcciones y mejoras continuas.',
          'Integración con pasarelas de pago y flujos de cobro según requerimientos de negocio.',
          'Soporte a integraciones y resolución de incidencias en plataforma.',
        ],
      },
    ],
  },
];

// ═══════════════════════════════════════════
// EDUCACIÓN
// ═══════════════════════════════════════════
export interface EducationData {
  degree: string;
  institution: string;
  status: string;
}

export const education: EducationData[] = [
  {
    degree: 'Ingeniería de Sistemas',
    institution: 'Corporación Unificada Nacional (CUN)',
    status: 'Proceso de grado',
  },
  {
    degree: 'Tecnología en Ingeniería de Software',
    institution: 'Corporación Unificada Nacional (CUN)',
    status: 'Graduado',
  },
  {
    degree: 'Técnico en Sistemas',
    institution: 'Corporación Unificada Nacional (CUN)',
    status: 'Graduado',
  },
];

// ═══════════════════════════════════════════
// PROYECTOS (datos reales del CV)
// ═══════════════════════════════════════════
export const projects: Project[] = [
  {
    id: 'gestor-proyectos',
    title: 'Gestor de Proyectos — Fundación Alberto Merani',
    description:
      'Plataforma de gestión de proyectos que centralizó procesos antes dispersos en Excel. Incluye trazabilidad documental, seguimiento por tareas/fases/subtareas, RBAC, historial de cambios, KPIs e integración con Google Drive API para permisos dinámicos por proyecto.',
    tags: ['Laravel', 'React', 'Docker', 'Redis', 'Google Drive API', 'MySQL'],
    category: 'fullstack',
    image: `${base}images/gestor-proyectos.png`,
  },
  {
    id: 'automatizacion-ia-documentos',
    title: 'Sistema de Corrección de Documentos con IA',
    description:
      'Automatización de corrección y estandarización de estilos para documentos de +150 páginas usando n8n + OpenAI API. Redujo tiempos y costos en ~80% (de 2‑3 semanas a pocos días), eliminando contratación externa. Incluye validaciones, rutas de excepción, logs y trazabilidad completa.',
    tags: ['n8n', 'OpenAI API', 'Webhooks', 'Apps Script', 'NLP'],
    category: 'automation',
    image: `${base}images/sistema-correccion-ia.png`,
  },
  {
    id: 'flujos-ia-corporativos',
    title: 'Flujos Corporativos con IA (n8n + OpenAI)',
    description:
      'Integración de IA con flujos corporativos usando n8n, APIs REST y Apps Script. Procesamiento inteligente de texto, embeddings, clasificación automática de documentos, validaciones avanzadas y trazabilidad completa de cada operación automatizada.',
    tags: ['n8n', 'OpenAI API', 'Google APIs', 'Apps Script', 'Webhooks', 'REST API'],
    category: 'automation',
    image: `${base}images/flujos-ia-corporativos.png`,
  },
  {
    id: 'lulopy-lms',
    title: 'Lulopy — Plataforma LMS Completa',
    description:
      'Plataforma LMS desarrollada desde cero en PHP nativo + MySQL. Arquitectura multi-módulo con usuarios, cursos, matrículas, evaluaciones, progreso y reportes. Sistema de roles multi-nivel, quizzes/tareas con seguimiento de avance e integración con WooCommerce.',
    tags: ['PHP', 'MySQL', 'WooCommerce', 'JavaScript', 'MVC'],
    category: 'fullstack',
    image: `${base}images/lulopy-lms.png`,
  },
  {
    id: 'lectulingo',
    title: 'Lectulingo — Plataforma Educativa',
    description:
      'Aplicación web educativa enfocada en lectura y lenguaje, desarrollada con Laravel y React. Incluye módulos de contenido interactivo, seguimiento de progreso y panel administrativo completo.',
    tags: ['Laravel', 'React', 'PHP', 'MySQL', 'Tailwind CSS'],
    category: 'fullstack',
    image: `${base}images/lectulingo.png`,
  },
  {
    id: 'cecos-system',
    title: 'Sistema de CECOs (Centros de Costo)',
    description:
      'Sistema en PHP que automatizó la creación de centros de costo, reduciendo el tiempo de ejecución en ~70% al pasar de proceso manual a automatizado con registro en base de datos.',
    tags: ['PHP', 'MySQL', 'WordPress', 'Automatización'],
    category: 'wordpress',
    image: `${base}images/cecos-system.png`,
  },
  {
    id: 'moodle-admin',
    title: 'Administración y Plugins Moodle',
    description:
      'Administración completa de Moodle: instalación/actualización de plugins, configuración de roles y permisos, integraciones personalizadas con PHP nativo y desarrollo de extensiones a medida para la plataforma educativa.',
    tags: ['Moodle', 'PHP', 'MySQL', 'Plugins', 'LMS'],
    category: 'wordpress',
    image: `${base}images/moodle-admin.png`,
  },
  {
    id: 'integraciones-google',
    title: 'Integraciones con Google Workspace',
    description:
      'Integraciones completas con Google Workspace: Drive API para gestión documental, Gmail API para automatización de correos, Sheets API para reportes dinámicos y Apps Script para flujos personalizados.',
    tags: ['Google APIs', 'Apps Script', 'Drive', 'Gmail', 'Sheets'],
    category: 'automation',
    image: `${base}images/integraciones-google.png`,
  },
];

// ═══════════════════════════════════════════
// SKILLS (tecnologías reales del CV)
// ═══════════════════════════════════════════
export const skills: Skill[] = [
  // Frontend
  { name: 'React', icon: 'Atom', level: 90, category: 'frontend' },
  { name: 'JavaScript', icon: 'Braces', level: 92, category: 'frontend' },
  { name: 'Tailwind CSS', icon: 'Paintbrush', level: 88, category: 'frontend' },
  { name: 'Mantine UI', icon: 'LayoutGrid', level: 82, category: 'frontend' },
  { name: 'HTML/CSS', icon: 'Globe', level: 93, category: 'frontend' },
  { name: 'TypeScript', icon: 'FileType', level: 80, category: 'frontend' },

  // Backend
  { name: 'PHP', icon: 'Code', level: 95, category: 'backend' },
  { name: 'Laravel', icon: 'Layers', level: 93, category: 'backend' },
  { name: 'APIs REST', icon: 'Plug', level: 90, category: 'backend' },
  { name: 'MySQL', icon: 'Database', level: 90, category: 'backend' },
  { name: 'Eloquent ORM', icon: 'Zap', level: 88, category: 'backend' },
  { name: 'RBAC / MVC', icon: 'Building', level: 90, category: 'backend' },

  // Automatización, IA & DevOps
  { name: 'n8n', icon: 'Workflow', level: 92, category: 'tools' },
  { name: 'OpenAI API', icon: 'Bot', level: 88, category: 'tools' },
  { name: 'Webhooks', icon: 'Webhook', level: 90, category: 'tools' },
  { name: 'Google APIs', icon: 'BarChart3', level: 88, category: 'tools' },
  { name: 'Apps Script', icon: 'ScrollText', level: 85, category: 'tools' },
  { name: 'Docker', icon: 'Container', level: 80, category: 'tools' },
  { name: 'Git', icon: 'GitBranch', level: 90, category: 'tools' },
  { name: 'Linux', icon: 'Terminal', level: 78, category: 'tools' },
  { name: 'Redis', icon: 'CircleDot', level: 75, category: 'tools' },

  // CMS / LMS
  { name: 'WordPress', icon: 'FileEdit', level: 90, category: 'cms' },
  { name: 'Moodle', icon: 'GraduationCap', level: 85, category: 'cms' },
  { name: 'WooCommerce', icon: 'ShoppingCart', level: 85, category: 'cms' },
  { name: 'Plugin Dev (PHP)', icon: 'Plug2', level: 90, category: 'cms' },
];

export const categoryLabels: Record<string, string> = {
  fullstack: 'Full Stack',
  frontend: 'Frontend',
  backend: 'Backend',
  wordpress: 'WordPress / Moodle',
  automation: 'Automatización & IA',
};

export const skillCategoryLabels: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend & Bases de Datos',
  tools: 'Automatización, IA & DevOps',
  cms: 'CMS / LMS',
};

// ═══════════════════════════════════════════
// PROYECTOS PROFESIONALES (para Experience)
// ═══════════════════════════════════════════

export const professionalProjects: ProfessionalProject[] = [
  {
    id: 'gestor-proyectos-fab',
    title: 'Gestor de Proyectos',
    company: 'Fundación Alberto Merani',
    period: 'Ago 2024 — Dic 2025',
    type: 'fullstack',
    shortDescription: 'Plataforma integral que centralizó Excel en sistema web con trazabilidad documental y seguimiento de tareas/fases.',
    fullDescription:
      'Construí un gestor de proyectos que revolucionó la gestión dispersa en Excel y comunicación verbal. Implementé:\n\n• Módulos de usuarios, roles/permisos (RBAC), historial de cambios\n• Indicadores de rendimiento (KPIs) en tiempo real\n• Integración con Google Drive API para gestión documental automatizada\n• Trazabilidad segura y seguimiento por tareas/fases/subtareas\n• Eliminó retrabajo y dispersión de información',
    metrics: [
      { label: 'Adopción', value: '100% equipo' },
      { label: 'Retrabajo reducido', value: '60%' },
      { label: 'Tiempo búsqueda docs', value: '-80%' },
    ],
    technologies: ['Laravel', 'React', 'Docker', 'Redis', 'Google APIs', 'MySQL'],
    color: 'from-blue-600 to-blue-400',
  },
  {
    id: 'correccion-ia-fab',
    title: 'Corrección de Documentos con IA',
    company: 'Fundación Alberto Merani',
    period: 'Ago 2024 — Dic 2025',
    type: 'automation',
    shortDescription: 'Automatización inteligente de corrección y estandarización de estilos en documentos de +150 páginas con IA.',
    fullDescription:
      'Implementé sistema que transformó 2-3 semanas de trabajo manual en días:\n\n• n8n + OpenAI API para corrección automática de estilos\n• Procesamiento de documentos de +150 páginas\n• Validaciones avanzadas y rutas de excepción\n• Logs y trazabilidad completa de operaciones\n• Eliminó necesidad de contratación externa para esta tarea',
    metrics: [
      { label: 'Reducción de tiempo', value: '80%' },
      { label: 'antes', value: '2-3 semanas' },
      { label: 'ahora', value: 'pocos días' },
    ],
    technologies: ['n8n', 'OpenAI API', 'Webhooks', 'Apps Script', 'NLP'],
    color: 'from-green-600 to-green-400',
  },
  {
    id: 'cecos-fab',
    title: 'Sistema de CECOs',
    company: 'Fundación Alberto Merani',
    period: 'Oct 2024 — Dic 2025',
    type: 'wordpress',
    shortDescription: 'Automatización para creación de centros de costo (CECOs) con registro en BD, reemplazando proceso manual.',
    fullDescription:
      'Desarrollo de sistema PHP que automatizó completamente la creación de centros de costo:\n\n• Integración con WordPress para gestión de contenidos\n• Registro automático en base de datos\n• Validaciones de datos y duplicados\n• Notificaciones automáticas\n• Reportes de centros creados',
    metrics: [
      { label: 'Automatización', value: '70%' },
      { label: 'Tiempo por ejecución', value: '-70%' },
      { label: 'Errores manuales', value: '0' },
    ],
    technologies: ['PHP', 'MySQL', 'WordPress', 'Automatización'],
    color: 'from-amber-600 to-amber-400',
  },
  {
    id: 'lulopy-cg',
    title: 'Plataforma LMS Lulopy',
    company: 'Campbell Group',
    period: 'Jun 2023 — Jun 2024',
    type: 'fullstack',
    shortDescription: 'Plataforma educativa completa en PHP nativo con usuarios, cursos, evaluaciones, progreso e integración WooCommerce.',
    fullDescription:
      'Construí desde cero una plataforma LMS robusta y escalable:\n\n• Arquitectura multi-módulo: usuarios, cursos, matrículas, evaluaciones\n• Sistema de roles y permisos multi-nivel\n• Módulos de evaluación: quizzes, tareas con seguimiento de avance\n• Pasarela de pagos WooCommerce integrada\n• Reportes y seguimiento de progreso\n• Diseño enfocado en seguridad y rendimiento',
    metrics: [
      { label: 'Módulos', value: '8+' },
      { label: 'Usuarios soportados', value: '5K+' },
      { label: 'Cursos', value: 'Ilimitados' },
    ],
    technologies: ['PHP', 'MySQL', 'WooCommerce', 'JavaScript', 'MVC'],
    color: 'from-indigo-600 to-indigo-400',
  },
  {
    id: 'sistemas-cg',
    title: 'Mantenimiento de Sistemas Empresariales',
    company: 'Campbell Group',
    period: 'Jun 2023 — Jun 2024',
    type: 'backend',
    shortDescription: 'Desarrollo y mantenimiento de sistemas empresariales en PHP/Laravel con integraciones y flujos de cobro.',
    fullDescription:
      'Responsable del desarrollo, mantenimiento y mejora continua de plataformas empresariales:\n\n• Implementación de módulos nuevos según requerimientos\n• Correcciones de bugs y optimización de rendimiento\n• Integración con pasarelas de pago\n• Configuración de flujos de cobro\n• Soporte a integraciones externas\n• Resolución de incidencias en producción\n• Mejora de arquitectura y código legacy',
    metrics: [
      { label: 'Proyectos', value: '50+' },
      { label: 'Uptime', value: '99.5%' },
      { label: 'Tiempo respuesta', value: '<4h' },
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'APIs REST', 'Git'],
    color: 'from-purple-600 to-purple-400',
  },
];
