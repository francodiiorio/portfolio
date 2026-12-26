export const profile = {
  name: "Franco Di Iorio",
  role: "Desarrollador Full Stack",
  location: "Buenos Aires, Argentina",
  email: "nfdiiorio@gmail.com",
  cv: "/diioriocv.pdf",
  siteUrl: "https://portfolio-ashy-seven-km0xhsvalc.vercel.app",
  socials: {
    github: "https://github.com/francodiiorio",
    linkedin: "https://www.linkedin.com/in/franco-di-iorio/",
  },
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** Capturas propias en public/projects. */
  screens?: { desktop: string; mobile?: string };
  repository: string;
  demo?: string;
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "moneta",
    screens: { desktop: "/projects/moneta.webp", mobile: "/projects/moneta-celular.webp" },
    title: "Moneta",
    tagline: "Finanzas personales local-first",
    description:
      "App de finanzas personales donde tus datos nunca salen del dispositivo. Movimientos, presupuestos, planes, ahorro e inversiones y reportes, con backups versionados en un archivo propio. Instalable como PWA.",
    repository: "https://github.com/francodiiorio/moneta",
    demo: "https://moneta-chi.vercel.app",
    tags: ["React", "TypeScript", "Tailwind", "IndexedDB", "Zod", "Vitest", "Playwright"],
    featured: true,
  },
  {
    slug: "forta",
    screens: { desktop: "/projects/forta.webp", mobile: "/projects/forta-celular.webp" },
    title: "Forta",
    tagline: "Tracker de entrenamiento de fuerza",
    description:
      "Registro de entrenamientos sin backend: sesiones, series, historial y progreso por volumen semanal y peso corporal. Todo persiste en IndexedDB y el dominio está cubierto con tests.",
    repository: "https://github.com/francodiiorio/forta",
    demo: "https://forta-ten.vercel.app",
    tags: ["React", "TypeScript", "Vite", "IndexedDB", "Vitest"],
    featured: true,
  },
  {
    slug: "last-terminal",
    screens: { desktop: "/projects/last-terminal.webp" },
    title: "Last Terminal",
    tagline: "Juego narrativo en una terminal",
    description:
      "Juego que simula el sistema operativo de una estación espacial: comandos de shell reales, gestión de energía, cámaras y comunicaciones, con partidas que se guardan y exportan.",
    repository: "https://github.com/francodiiorio/last-terminal",
    demo: "https://last-terminal.vercel.app",
    tags: ["React", "TypeScript", "Zustand", "Framer Motion", "Vitest"],
    featured: true,
  },
  {
    slug: "fitapp",
    title: "FitApp",
    tagline: "Seguimiento deportivo mobile",
    description:
      "App mobile para trackear el rendimiento deportivo en distintas disciplinas. Usuarios con Firebase, datos en Firestore y gráficos de progreso.",
    repository: "https://github.com/francodiiorio/fitapp-react-native",
    tags: ["React Native", "JavaScript", "Firebase"],
  },
  {
    slug: "tasks-mvc",
    title: "Tasks MVC",
    tagline: "Gestión de tareas en .NET",
    description:
      "Aplicación web para administrar tareas, con usuarios vía Entity Framework y SQL Server e inicio de sesión con cuenta Microsoft a través de Azure.",
    repository: "https://github.com/francodiiorio/TasksMVC",
    tags: [".NET", "C#", "SQL Server", "Azure", "Bootstrap"],
  },
  {
    slug: "cine-mvc",
    title: "CineXperience",
    tagline: "Cartelera y venta de entradas",
    description:
      "Simulación de la cartelera de un cine donde los usuarios se registran y compran sus entradas.",
    repository: "https://github.com/francodiiorio/CineMVC",
    tags: [".NET", "C#", "MySQL", "Bootstrap"],
  },
  {
    slug: "ecommerce-react",
    title: "E-commerce",
    tagline: "Tienda de tecnología",
    description:
      "E-commerce de productos tecnológicos con catálogo y carrito de compras, sobre una API propia en Node y Express.",
    repository: "https://github.com/francodiiorio/ecommerce-react",
    tags: ["React", "JavaScript", "Node", "Express"],
  },
  {
    slug: "retina-diagnosis-ai",
    title: "Retina Diagnosis AI",
    tagline: "Análisis de retinas con IA",
    description:
      "Interfaz web para subir imágenes de retina, enviarlas a modelos de IA y consultar el historial de diagnósticos de cada usuario.",
    repository: "https://github.com/francodiiorio/Retina-Diagnosis-AI",
    tags: ["React", "JavaScript", "Vite"],
  },
];

export const skillGroups = [
  {
    title: "Backend",
    items: ["C#", ".NET 8–10", "ASP.NET Core", "Entity Framework Core", "Minimal APIs", "Node.js"],
  },
  {
    title: "Frontend y mobile",
    items: ["Angular", "React", "TypeScript", "Blazor", "Tailwind CSS", ".NET MAUI", "React Native"],
  },
  {
    title: "Cloud e IA",
    items: ["Azure", "AI Foundry", "Azure OpenAI", "Document Intelligence", "Entra ID", "AD B2C", "Container Apps", "Blob Storage", "MCP"],
  },
  {
    title: "Datos y herramientas",
    items: ["SQL Server", "Azure SQL", "MongoDB", "Power BI", "Docker", "Azure DevOps", "Git", "Vitest", "Veracode"],
  },
];

export type WorkHighlight = {
  title: string;
  area: string;
  description: string;
  tags: string[];
};

export const experience = {
  company: "BeON Consulting",
  role: "Consultor · Desarrollador Full Stack",
  period: "Ago 2024 – Actualidad",
  start: new Date(2024, 7, 1),
  location: "Buenos Aires, Argentina",
  summary:
    "Hago consultoría de software para clientes de salud y finanzas, con varios proyectos en paralelo. Trabajo directamente con las áreas usuarias y llevo cada proyecto desde el relevamiento y el diseño de arquitectura hasta la implementación de APIs en .NET, frontends en Angular o React y apps móviles en .NET MAUI.",
  stack: [
    "C#",
    ".NET 8–10",
    "ASP.NET Core",
    "EF Core",
    "Angular",
    "React",
    "TypeScript",
    ".NET MAUI",
    "Blazor",
    "SQL Server",
    "Azure",
    "Docker",
    "Power BI",
  ],
  highlights: [
    {
      title: "Plataforma de salud para pacientes",
      area: "Salud",
      description:
        "API en ASP.NET Core, app móvil en .NET MAUI para Android e iOS, web del paciente y un portal público en React con buscador de centros de salud y medicamentos. Implementé la carga de recetas y estudios con extracción automática de datos, el acceso con Azure AD B2C y enlaces protegidos para compartir información médica.",
      tags: ["ASP.NET Core", ".NET MAUI", "React", "Document Intelligence", "Azure OpenAI", "AD B2C"],
    },
    {
      title: "Asistente corporativo con IA generativa",
      area: "IA",
      description:
        "Chat interno sobre agentes de Azure AI Foundry, con login por Entra ID, historial, carga de archivos y datos de negocio integrados desde varios sistemas. Expone una API para otras aplicaciones y un servidor MCP.",
      tags: ["AI Foundry", "Agentes", "MCP", "Entra ID", ".NET", "React"],
    },
    {
      title: "Portal de datos para el sector financiero",
      area: "Finanzas",
      description:
        "Soy el desarrollador principal de un portal, hoy en desarrollo, que recopila datos de unas 15 empresas mediante plantillas Excel versionadas. Diseñé las validaciones en el servidor, que distinguen errores de advertencias y reemplazan las macros.",
      tags: ["Angular", ".NET 10", "Minimal APIs", "Azure SQL", "Blob Storage"],
    },
    {
      title: "Servicio centralizado de notificaciones",
      area: "Plataforma",
      description:
        "Diseñé y desarrollé un servicio de notificaciones programadas por email y webhook, ya en producción e integrado con dos sistemas.",
      tags: [".NET", "Scheduler", "Webhooks", "Email"],
    },
    {
      title: "Matriz de aprobaciones",
      area: "Procesos",
      description:
        "Desarrollé desde cero una aplicación que clasifica proyectos y determina qué aprobaciones necesita cada uno según reglas de negocio configurables.",
      tags: ["Angular", ".NET 10", "Reglas de negocio"],
    },
    {
      title: "Modernización de un sistema de gestión",
      area: "Migración",
      description:
        "Migré un sistema de gestión de proyectos y horas de Angular 16 a 21, actualicé el backend a .NET 10 y adecué el código a los controles de seguridad de Veracode.",
      tags: ["Angular 21", ".NET 10", "Veracode"],
    },
  ] satisfies WorkHighlight[],
  more: [
    "Documentación técnica, funcional y de usuario, y coordinación de entregas",
    "Tableros de Power BI con Power Query y DAX",
    "Mantenimiento de una plataforma legal multiempresa en Blazor",
    "Taller de adopción de IA para equipos de negocio",
  ],
};

export const education = [
  {
    title: "Ingeniería en Informática",
    place: "UCEMA · CABA",
    status: "Egreso previsto 2027",
    current: true,
  },
  {
    title: "Analista de Sistemas",
    place: "ORT Argentina · CABA",
    status: "Recibido 2024",
    current: false,
  },
];

export const languages = ["Español nativo", "Inglés intermedio"];

export const navLinks = [
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "perfil", label: "Perfil" },
  { id: "contacto", label: "Contacto" },
];
