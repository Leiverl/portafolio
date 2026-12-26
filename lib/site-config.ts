export type Project = {
  id: string;
  name: string;
  repo: string | null;
  demo: string | null;
  accent: string;
  stack: string[];
  fact: { es: string; en: string };
  img: string;
  gallery?: { src: string; alt: { es: string; en: string } }[];
  sector: { es: string; en: string };
  tagline: { es: string; en: string };
  description: { es: string; en: string };
  featured?: boolean;
};

export const siteConfig = {
  name: "Leiver Lazo",
  handle: "Leiverl",
  github: "https://github.com/Leiverl",
  linkedin: "https://www.linkedin.com/in/leiver-lazo-989493412",
  email: "leiverlazo94@gmail.com",
  emailCompose:
    "https://mail.google.com/mail/?view=cm&fs=1&to=leiverlazo94@gmail.com",
  phone: "+593961395568",
  phoneDisplay: "+593 96 139 5568",
  whatsapp: "593961395568",
  location: "El Oro · Ecuador",
  timezone: "UTC-5",
  publicRepos: 10,
};

export const projects: Project[] = [
  {
    id: "dentixsafe",
    name: "DentixSafe",
    repo: null,
    demo: "https://dentixsafe.com",
    accent: "#0f766e",
    stack: [
      "React 19",
      "Vite 6",
      "Tailwind CSS 4",
      "NestJS 10",
      "PostgreSQL 16",
      "Electron 33",
      "AWS Amplify",
    ],
    fact: {
      es: "Multi-tenant · Odontograma FDI · Facturación SRI",
      en: "Multi-tenant · FDI odontogram · SRI billing",
    },
    img: "/projects/dentixsafe.webp",
    gallery: [
      {
        src: "/projects/dentixsafe-ficha.webp",
        alt: { es: "Ficha clínica del paciente en DentixSafe", en: "Patient clinical record in DentixSafe" },
      },
      {
        src: "/projects/dentixsafe-odontograma.webp",
        alt: { es: "Odontograma interactivo FDI en DentixSafe", en: "Interactive FDI odontogram in DentixSafe" },
      },
      {
        src: "/projects/dentixsafe-facturas.webp",
        alt: { es: "Facturación y caja con SRI en DentixSafe", en: "SRI billing and cash desk in DentixSafe" },
      },
    ],
    featured: true,
    sector: { es: "Salud dental · SaaS", en: "Dental care · SaaS" },
    tagline: {
      es: "Historia clínica, agenda y facturación SRI",
      en: "Clinical records, scheduling and SRI billing",
    },
    description: {
      es: "SaaS multi-tenant white-label para clínicas y consultorios dentales: odontograma FDI, Formulario 033 MSP, recetas ACESS, facturación electrónica SRI, caja, inventario, Google Calendar por usuario y WhatsApp con chatbot.",
      en: "Multi-tenant white-label SaaS for dental clinics and practices: FDI odontogram, MSP Form 033, ACESS prescriptions, SRI e-invoicing, cash desk, inventory, per-user Google Calendar and WhatsApp chatbot.",
    },
  },
  {
    id: "pristino",
    name: "Pristino",
    repo: "https://github.com/Leiverl/pristino",
    demo: "https://pristino-dashboard.amplify.app",
    accent: "#34d399",
    stack: [
      "NestJS 11",
      "Next.js 16",
      "Prisma",
      "PostgreSQL",
      "Expo 57",
      "TFLite",
      "AWS Amplify",
    ],
    fact: {
      es: "AWS Amplify Gen 3 · Bedrock · ML WSSV on-device",
      en: "AWS Amplify Gen 3 · Bedrock · on-device WSSV ML",
    },
    img: "/projects/pristino.png",
    sector: { es: "Agroexportación · Trazabilidad", en: "Agri-export · Traceability" },
    tagline: {
      es: "Trazabilidad sanitaria del camarón",
      en: "Shrimp lot pre-export control",
    },
    description: {
      es: "Plataforma de control preexportación y trazabilidad sanitaria de lotes de camarón: cribado WSSV on-device, evidencia de laboratorio, reportes inmutables y visor público en ES/EN/JA/ZH.",
      en: "Pre-export control and sanitary traceability platform for shrimp lots: on-device WSSV screening, lab evidence, immutable reports and a public viewer in ES/EN/JA/ZH.",
    },
  },
  {
    id: "unifix",
    name: "UniFix TI",
    repo: "https://github.com/Leiverl/unifix",
    demo: "https://unifix-ti.amplify.app",
    accent: "#fbbf24",
    stack: [
      "NestJS 10",
      "Next.js 15",
      "PostgreSQL",
      "Expo SDK 51",
      "Tailwind CSS",
      "AWS Amplify",
    ],
    fact: {
      es: "Mapa de aulas por activo · QR · clasificador NLP",
      en: "Classroom asset map · QR · NLP classifier",
    },
    img: "/projects/unifix.webp",
    sector: { es: "Educación · Soporte TI", en: "Education · IT support" },
    tagline: {
      es: "Gestión de incidentes y activos de la FIC",
      en: "IT incident and asset management for FIC",
    },
    description: {
      es: "Sistema para la Facultad de Ingeniería Civil de la UTMACH: mapa de cada aula por activos, tickets con tablero kanban, QR por aula, clasificador NLP y analítica.",
      en: "System for UTMACH's Civil Engineering Faculty: per-classroom asset maps, kanban ticket board, QR per classroom, NLP classifier and analytics.",
    },
  },
  {
    id: "petcare",
    name: "PetCare",
    repo: "https://github.com/Leiverl/adopcion_mascotas",
    demo: "https://petcare-web.amplify.app",
    accent: "#38bdf8",
    stack: [
      "NestJS 11",
      "Angular 20",
      "Ionic 8",
      "Flutter",
      "PostgreSQL",
      "AWS Amplify",
    ],
    fact: {
      es: "PWA + panel Angular + app Flutter · AWS Amplify",
      en: "PWA + Angular panel + Flutter app · AWS Amplify",
    },
    img: "/projects/petcare.webp",
    sector: { es: "Refugios · Adopción", en: "Shelters · Adoption" },
    tagline: {
      es: "Adopción de mascotas en tres clientes",
      en: "Pet adoption across three clients",
    },
    description: {
      es: "Ecosistema de adopción con API NestJS, PWA en Ionic y Angular para adoptantes, panel Angular para refugios y app Flutter, con chat, notificaciones y eventos.",
      en: "Adoption ecosystem with a NestJS API, Ionic and Angular PWA for adopters, Angular shelter panel and Flutter app, with chat, notifications and events.",
    },
  },
];

export const publication = {
  doi: "10.61616/rvdc.v7i2.1551",
  url: "https://doi.org/10.61616/rvdc.v7i2.1551",
  dashboard:
    "https://public.tableau.com/views/CacaoEcuador/DASHBOARD-PRODUCCION?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
  year: "2026",
  journal: "Revista Veritas de Difusão Científica",
  citation: "7(2), 283–307",
  authors: "Miguel Steven Vera Sinche, Leiver Anibal Lazo Chica, Bertha Eugenia Mazón Olivo",
};

export const extraProjects: {
  name: string;
  repo: string;
  demo: string | null;
  note: { es: string; en: string };
}[] = [
  {
    name: "Facturación & Co.",
    repo: "https://github.com/Leiverl/facturacion-",
    demo: "https://facturacion-frontend-azure.vercel.app",
    note: { es: "Facturación y POS para Distribuidora M&C", en: "Billing and POS for Distribuidora M&C" },
  },
  {
    name: "GourmetSync",
    repo: "https://github.com/Leiverl/restaurante",
    demo: null,
    note: { es: "Restaurantes: menú, reservas y pedidos", en: "Restaurants: menu, bookings and orders" },
  },
  {
    name: "VelmacSafe",
    repo: "https://github.com/Leiverl/aseguropro",
    demo: null,
    note: { es: "Seguros: web + móvil", en: "Insurance: web + mobile" },
  },
];

export const skillGroups = [
  {
    id: "frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Angular", "Vite", "React Native", "Ionic", "Flutter"],
  },
  {
    id: "backend",
    skills: ["NestJS", "Node.js", "Express", "Prisma", "TypeORM", "REST", "WebSockets"],
  },
  {
    id: "databases",
    skills: ["PostgreSQL", "MongoDB", "SQLite", "MySQL"],
  },
  {
    id: "devops",
    skills: ["Railway", "Vercel", "Netlify", "Docker", "GitHub Actions", "VPS Contabo", "AWS Amplify"],
  },
  {
    id: "qa",
    skills: ["Jest", "Playwright", "Vitest"],
  },
] as const;
