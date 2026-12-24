export type Lang = "es" | "en";

const es = {
  nav: {
    about: "Sobre mí",
    projects: "Proyectos",
    skills: "Habilidades",
    contact: "Contacto",
    role: "Full-stack",
  },
  hero: {
    titleStart: "Software completo,",
    titleEnd: "del backend al móvil.",
    sub: "Construyo plataformas completas para negocios e instituciones: de la trazabilidad del camarón a la adopción de mascotas.",
    primary: "Ver proyectos",
    secondary: "GitHub",
  },
  manifest: {
    heading: "Registro de proyectos",
    provenance: "El Oro · Ecuador",
    coord: "03°15′ S · 079°57′ W",
    note: "4 sistemas reales",
  },
  about: {
    heading: "Sobre mí",
    role: "Full Stack Junior",
    body1: "Soy Leiver Lazo, desarrollador Full Stack Junior de El Oro, Ecuador. Me gusta construir productos completos, desde la base de datos hasta la app móvil, con código limpio, buenas decisiones de arquitectura y repositorios que cualquiera pueda abrir.",
    body2: "Trabajo con JavaScript y TypeScript de punta a punta: NestJS y Node en el backend, Next.js y Angular en la web, React Native y Flutter en el móvil, PostgreSQL y MongoDB en datos, y hago análisis de datos cuando el negocio lo necesita. Además me acoplo fácil a cualquier equipo o stack: si el proyecto requiere otra tecnología, proceso o herramienta, la aprendo y la asumo sin fricción.",
    highlights: [
      "Trazabilidad EUDR de exportación de camarón",
      "Sistemas de gestión para universidades y restaurantes",
      "Aplicaciones móviles con React Native y Flutter",
      "Me acoplo rápido a nuevos teams, stacks y procesos",
      "Curioso por aprender tecnologías nuevas",
    ],
    location: "El Oro, Ecuador",
  },
  projects: {
    heading: "Proyectos",
    intro: "Cuatro sistemas reales que construí de punta a punta.",
    flagship: "Destacado",
    demo: "Demo en vivo",
    source: "Código",
    privateSource: "Código privado",
  },
  skills: {
    heading: "Habilidades",
    intro: "El stack con el que trabajo todos los días.",
    groups: {
      frontend: "Frontend",
      backend: "Backend",
      databases: "Bases de datos",
      devops: "DevOps y cloud",
      qa: "Calidad",
    },
  },
  extra: {
    heading: "También en GitHub",
    intro: "Proyectos adicionales y versiones de escritorio.",
    source: "Código",
    demo: "Demo",
    repos: "repos públicos",
  },
  contact: {
    heading: "¿Hablamos?",
    intro: "Un proyecto entre manos, una vacante abierta o solo curiosidad por algún repo. Respondo rápido.",
    email: "Escríbeme",
    phone: "Teléfono",
    whatsapp: "WhatsApp",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  footer: {
    madeIn: "Hecho en El Oro, Ecuador",
    backToTop: "Volver arriba",
  },
  common: {
    themeLight: "Modo claro",
    themeDark: "Modo oscuro",
    langLabel: "Idioma",
    langSwitch: "Cambiar idioma a inglés",
    openInNew: "Abrir en pestaña nueva",
  },
};

const en: typeof es = {
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    role: "Full-stack",
  },
  hero: {
    titleStart: "Full-stack software,",
    titleEnd: "from backend to mobile.",
    sub: "I build complete platforms for businesses and institutions, from shrimp traceability to pet adoption.",
    primary: "View projects",
    secondary: "GitHub",
  },
  manifest: {
    heading: "Project register",
    provenance: "El Oro · Ecuador",
    coord: "03°15′ S · 079°57′ W",
    note: "4 real systems",
  },
  about: {
    heading: "About",
    role: "Junior Full-Stack Developer",
    body1: "I'm Leiver Lazo, a junior full-stack developer from El Oro, Ecuador. I enjoy building complete products, from the database to the mobile app, with clean code, sound architecture decisions and repositories anyone can open.",
    body2: "I work end-to-end with JavaScript and TypeScript: NestJS and Node on the backend, Next.js and Angular on the web, React Native and Flutter on mobile, PostgreSQL and MongoDB for data, plus data analysis when the business needs it. I also adapt easily to any team or stack: if the project needs another technology, process or tool, I learn it and take it on without friction.",
    highlights: [
      "EUDR traceability for shrimp exports",
      "Management systems for universities and restaurants",
      "Mobile apps with React Native and Flutter",
      "Quick to adapt to new teams, stacks and workflows",
      "Eager to keep learning new technologies",
    ],
    location: "El Oro, Ecuador",
  },
  projects: {
    heading: "Projects",
    intro: "Four real systems I built end-to-end.",
    flagship: "Flagship",
    demo: "Live demo",
    source: "Source",
    privateSource: "Private source",
  },
  skills: {
    heading: "Skills",
    intro: "The stack I work with every day.",
    groups: {
      frontend: "Frontend",
      backend: "Backend",
      databases: "Databases",
      devops: "DevOps & cloud",
      qa: "QA",
    },
  },
  extra: {
    heading: "Also on GitHub",
    intro: "Additional projects and desktop versions.",
    source: "Code",
    demo: "Demo",
    repos: "public repos",
  },
  contact: {
    heading: "Let's talk?",
    intro: "A project in the works, an open role, or just curious about a repo. I reply fast.",
    email: "Write to me",
    phone: "Phone",
    whatsapp: "WhatsApp",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  footer: {
    madeIn: "Made in El Oro, Ecuador",
    backToTop: "Back to top",
  },
  common: {
    themeLight: "Light mode",
    themeDark: "Dark mode",
    langLabel: "Language",
    langSwitch: "Switch language to Spanish",
    openInNew: "Open in new tab",
  },
};

export const translations = { es, en };

export type Translation = typeof es;
