// ============================================
// EXDIRECTIVOS Y EXCONSEJEROS — perfiles en /salon-de-recuerdos/[slug]
// ============================================
// Quienes ya no están en la rama pero aparecen en el Salón de Recuerdos o en
// el Hall of Fame tienen aquí su perfil, con la hoja de vida tomada de su
// LinkedIn (información pública). Los cargos en IEEE Icesi salen solos de
// history.ts, buscando el mismo nombre.
//
// FOTO: src/assets/history/<slug>.jpg (cuadrada).
// El nombre debe escribirse igual que en history.ts.
// ============================================
import type { ImageMetadata } from "astro";
import type { CV } from "./cv";

export interface Alumnus {
  slug: string;
  name: string;
  /** Cargo o profesión actual, una línea */
  headline: string;
  linkedin?: string;
  cv: CV;
}

const photos = import.meta.glob<{ default: ImageMetadata }>("../assets/history/*.jpg", { eager: true });
export const alumnusPhoto = (slug: string): ImageMetadata | undefined => photos[`../assets/history/${slug}.jpg`]?.default;

const ES = { idioma: "Español", nivel: "Nativo" };

export const alumni: Alumnus[] = [
  {
    slug: "juan-sebastian-diaz-sanchez",
    name: "Juan Sebastián Díaz Sánchez",
    headline: "AI Engineer en Vaas · Ingeniero de software",
    linkedin: "https://www.linkedin.com/in/sebastiandiaz-sanchez/",
    cv: {
      resumen:
        "Ingeniero de sistemas de IA enfocado en construir sistemas inteligentes que funcionan en producción: agentes conversacionales de voz, arquitecturas orientadas a eventos, sistemas distribuidos e infraestructura en AWS.",
      experiencia: [
        { cargo: "AI Engineer", lugar: "Vaas", periodo: "2026 – hoy", detalle: "Infraestructura de IA y sistemas multiagente que conectan modelos de lenguaje con herramientas, datos y procesos internos." },
        { cargo: "Cofundador y CTO", lugar: "Stealth Startup (Dubái)", periodo: "2025 – 2026" },
        { cargo: "Principal AI Engineer", lugar: "Konfíe", periodo: "2025 – 2026", detalle: "Lideró el backend de Andrea, un agente de IA que atiende llamadas telefónicas para operaciones logísticas." },
        { cargo: "Mentor de Pylatino", lugar: "Stanford University · Code in Place", periodo: "2025" },
        { cargo: "Software Engineer", lugar: "UBITS", periodo: "2025" },
        { cargo: "Software Engineer", lugar: "Vozy (Miami)", periodo: "2024 – 2025" },
        { cargo: "Tech Fellow", lugar: "VélezReyes+", periodo: "2024" },
        { cargo: "Monitor e investigador asistente", lugar: "Universidad Icesi", periodo: "2023 – 2025", detalle: "Proyectos con el Ministerio de Relaciones Exteriores, la Defensoría del Pueblo y el SENA." },
      ],
      formacion: [{ titulo: "Ingeniería de Software", lugar: "Universidad Icesi", periodo: "2022 – 2026" }],
      reconocimientos: ["Primer lugar en la Datatón de Structum S.A.", "Matrícula de honor en cuatro semestres"],
      certificaciones: [{ nombre: "Techcamp: Java, DevOps, Frontend y QA" }, { nombre: "SQL" }, { nombre: "Fundamentos de Python" }],
      habilidades: ["Inteligencia artificial", "Agentes inteligentes", "Sistemas distribuidos", "Go", "Node.js", "AWS"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Profesional" }],
    },
  },
  {
    slug: "geoffrey-pasaje-vidal",
    name: "Geoffrey Pasaje Vidal",
    headline: "Data Platform Engineer Intern en Alliance Bioversity–CIAT · Data & AI Engineer en Mi Plante",
    linkedin: "https://www.linkedin.com/in/geoffreypasaje-data-engineersoftware-engineer/",
    cv: {
      resumen: "Ingeniero de sistemas e ingeniero industrial apasionado por la tecnología, los datos y la inteligencia artificial aplicada a problemas reales.",
      experiencia: [
        { cargo: "Data Platform Engineer Intern", lugar: "Alliance of Bioversity International and CIAT", periodo: "2026 – hoy" },
        { cargo: "Data & AI Engineer", lugar: "Mi Plante", periodo: "2026 – hoy" },
        { cargo: "Full-stack Developer", lugar: "TRUST SAS", periodo: "2025 – hoy", detalle: "Plataforma SaaS en la nube para el cumplimiento normativo de centros de diagnóstico automotor (Spring Boot, React, AWS)." },
        { cargo: "Data Science Consultant", lugar: "ACH Colombia", periodo: "2026", detalle: "Siete modelos de machine learning en producción sobre 2,8 millones de registros transaccionales." },
        { cargo: "AI Consultant", lugar: "Grupo de Investigación en IA · Universidad Icesi", periodo: "2026", detalle: "Lideró equipos de consultoría en datos e IA para Vatia, Coomeva Medicina Prepagada y ACH Colombia." },
        { cargo: "Monitor académico", lugar: "Universidad Icesi", periodo: "2024 – 2025", detalle: "Pensamiento computacional, analítica de datos y matemáticas aplicadas." },
      ],
      formacion: [
        { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2022 – 2026" },
        { titulo: "Ingeniería Industrial", lugar: "Universidad Icesi", periodo: "2021 – 2026" },
      ],
      reconocimientos: ["Mejor prueba Saber 11 (ICFES)", "Beca Generación E"],
      certificaciones: [{ nombre: "Scrum Fundamentals Certified (SFC)" }, { nombre: "Java SE orientado a objetos" }],
      habilidades: ["RAG", "Machine learning", "Visualización de datos", "Python", "Java", "AWS"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Profesional" }],
    },
  },
  {
    slug: "rony-ordonez",
    name: "Rony Ordoñez",
    headline: "AI Fullstack Engineer en Supplai Tech · Fullstack Developer en Procytec",
    linkedin: "https://www.linkedin.com/in/ronyoz/",
    cv: {
      resumen:
        "Ingeniero de software que empieza por la persona que va a usar lo que construye y trabaja hacia atrás, hasta la arquitectura y el código. Prefiere soluciones auditables y migraciones progresivas que se puedan sostener.",
      experiencia: [
        { cargo: "AI Fullstack Engineer", lugar: "Supplai Tech", periodo: "2026 – hoy", detalle: "Construyó de punta a punta un servicio de cashback auditable, con más de 280 pruebas automatizadas." },
        { cargo: "Fullstack Developer", lugar: "Procytec", periodo: "2025 – hoy", detalle: "Llevó una plataforma acoplada a un API heredado hacia una arquitectura orientada a dominio." },
        { cargo: "Monitor académico, Departamento de Computación y Sistemas Inteligentes", lugar: "Universidad Icesi", periodo: "2024 – 2026" },
      ],
      formacion: [{ titulo: "Ingeniería de Software", lugar: "Universidad Icesi", periodo: "2022 – 2027" }],
      proyectos: [{ nombre: "viCVersa", detalle: "Genera hojas de vida desde un catálogo versionado con ayuda de IA.", url: "https://ronyoz.github.io/" }],
      reconocimientos: ["Beca de Lista de Honor 2025-2 y 2026-1"],
      certificaciones: [{ nombre: "Scrum Foundation Professional Certification" }, { nombre: "AWS Academy Cloud Architecting" }, { nombre: "Introduction to MongoDB" }],
      habilidades: ["LangGraph", "IA conversacional", "Domain-Driven Design", "PostgreSQL"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Profesional completo" }],
    },
  },
  {
    slug: "juan-jose-diaz-parra",
    name: "Juan José Díaz Parra",
    headline: "Software Engineer · Full-stack e IA aplicada",
    linkedin: "https://www.linkedin.com/in/juan-josediaz-parra/",
    cv: {
      resumen:
        "Ingeniero de software que construye soluciones de punta a punta, desde la conversación con el cliente hasta producción, con la inteligencia artificial en el centro: modelos ajustados, GraphRAG, pipelines con LLM y servidores MCP.",
      experiencia: [
        { cargo: "Software Engineer", lugar: "Stealth Startup (Berlín)", periodo: "2026 – hoy", detalle: "Plataforma de comercio electrónico regulada en Alemania con más de 100.000 usuarios." },
        { cargo: "Data Scientist", lugar: "Atinna", periodo: "2026", detalle: "Pipelines con LLM, ajuste fino de modelos abiertos y un sistema RAG y GraphRAG." },
        { cargo: "Backend Developer", lugar: "Enube", periodo: "2025 – 2026" },
        { cargo: "Full-stack Developer (freelance)", lugar: "Calipso Comunicaciones", periodo: "2024 – 2025" },
        { cargo: "Monitor académico", lugar: "Universidad Icesi", periodo: "2022 – 2024", detalle: "Computación en Internet II, Sistemas Intensivos en Datos I, Estructuras Discretas I y el club de programación competitiva." },
      ],
      formacion: [
        { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2021 – 2026" },
        { titulo: "Semestre de intercambio en Ingeniería de Software", lugar: "Université Grenoble Alpes (Francia)", periodo: "2025 – 2026" },
      ],
      reconocimientos: ["Puesto 31 en la final ICPC South America-North"],
      certificaciones: [{ nombre: "Tech Camp Perficient" }],
      habilidades: ["Ciencia de datos", "Inteligencia artificial", "LangChain", "TypeScript", "Next.js", "AWS"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Bilingüe" }, { idioma: "Francés", nivel: "Profesional" }],
    },
  },
  {
    slug: "vanessa-sanchez-morales",
    name: "Vanessa Sánchez Morales",
    headline: "Pasante de Automatización en Comfandi",
    linkedin: "https://www.linkedin.com/in/vanessa-s%C3%A1nchez-morales/",
    cv: {
      resumen:
        "Estudiante de doble programa en Ingeniería de Sistemas e Ingeniería Industrial, apasionada por el machine learning, la ciencia de datos y la optimización de procesos. Lideró iniciativas premiadas para la inclusión en STEM.",
      experiencia: [
        { cargo: "Pasante de Automatización", lugar: "Comfandi", periodo: "2026", detalle: "Documentación de procesos y un agente de IA en Copilot Studio y Power Automate." },
        { cargo: "Jr. Full-Stack Developer", lugar: "Swiset", periodo: "2025 – 2026", detalle: "Módulo de detección de fraude y endpoints en Go para plataformas de trading." },
        { cargo: "Monitora de matemáticas (CAMBAS) y de Matemáticas Aplicadas IV", lugar: "Universidad Icesi", periodo: "2023 – 2025" },
        { cargo: "Practicante en la Oficina de Apoyo Financiero", lugar: "Universidad Icesi", periodo: "2022 – hoy" },
      ],
      formacion: [
        { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2022 – 2027" },
        { titulo: "Ingeniería Industrial", lugar: "Universidad Icesi", periodo: "2023 – 2027" },
      ],
      certificaciones: [{ nombre: "Junior Software Developer" }, { nombre: "Scrum Foundation Professional Certification" }, { nombre: "The Ultimate MySQL Bootcamp" }],
      habilidades: ["Proactividad", "Liderazgo", "Adaptabilidad", "Go", "Machine learning"],
    },
  },
  {
    slug: "mariana-agudelo-salazar",
    name: "Mariana Agudelo Salazar",
    headline: "Estudiante de Ingeniería de Sistemas y Diseño de Medios Interactivos · Desarrolladora de software",
    linkedin: "https://www.linkedin.com/in/marianaagudelos/",
    cv: {
      resumen:
        "Estudiante de Ingeniería de Software y Diseño de Medios Interactivos que une creatividad y tecnología. Se desenvuelve en roles de liderazgo y en el trabajo con la comunidad.",
      experiencia: [
        { cargo: "Desarrolladora de software (freelance)", lugar: "Calipso Comunicaciones", periodo: "2025 – hoy", detalle: "Componentes UI/UX para un panel de administración y un API escalable en NestJS." },
        { cargo: "Machine Vision Developer (pasantía)", lugar: "Vista Solutions Inc. (Querétaro, México)", periodo: "2024 – 2026", detalle: "Plataforma de visualización de datos con React, Redux y PostgreSQL para inspección industrial." },
        { cargo: "Desarrolladora de software (freelance)", lugar: "Fulgor Consulting", periodo: "2025" },
        { cargo: "Practicante en la Oficina de Apoyo Financiero", lugar: "Universidad Icesi", periodo: "2022 – 2024" },
      ],
      formacion: [
        { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2022 – 2028" },
        { titulo: "Diseño de Medios Interactivos", lugar: "Universidad Icesi", periodo: "2023 – 2028" },
      ],
      certificaciones: [{ nombre: "Scrum Foundation Professional Certification" }],
      habilidades: ["React", "NestJS", "UI/UX", "Aprendizaje rápido"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Bilingüe" }, { idioma: "Japonés", nivel: "Básico" }],
    },
  },
  {
    slug: "sergio-florez-sanabria",
    name: "Sergio Flórez Sanabria",
    headline: "IT Product Owner Intern en Procter & Gamble (Panamá)",
    linkedin: "https://www.linkedin.com/in/sergioflorez-3aa627321/",
    cv: {
      resumen: "Ingeniero telemático con interés en gestión de producto de TI y DevOps.",
      experiencia: [
        { cargo: "IT Product Owner Intern", lugar: "Procter & Gamble, sede de Panamá", periodo: "2026 – hoy", detalle: "Apoya iniciativas de TI para los equipos de marca en Latinoamérica." },
        { cargo: "Presidente de IEEE ComSoc Icesi", lugar: "IEEE", periodo: "2024 – 2025" },
        { cargo: "Investigador junior", lugar: "Grupo i2t · Universidad Icesi", periodo: "2025", detalle: "Monitoreo de la polinización en cultivos de tomate con tecnologías inalámbricas." },
      ],
      formacion: [{ titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2021 – 2026" }],
      certificaciones: [{ nombre: "Google AI Essentials" }, { nombre: "Scrum Foundation 2025" }, { nombre: "Fundamentos de la ciberseguridad" }],
      habilidades: ["Trabajo en equipo", "Comunicación oral", "Resolución de problemas"],
    },
  },
  {
    slug: "isabella-ocampo-soto",
    name: "Isabella Ocampo Soto",
    headline: "Student Intern en SLB",
    linkedin: "https://www.linkedin.com/in/isabellaocampo-soto-63841229b/",
    cv: {
      resumen:
        "Estudiante de Ingeniería de Software interesada en el desarrollo frontend y la inteligencia artificial aplicada, con proyectos que combinan interfaces centradas en el usuario con datos e IA.",
      experiencia: [
        { cargo: "Student Intern", lugar: "SLB (Bogotá)", periodo: "2026 – hoy" },
        { cargo: "Secretaria de IEEE ComSoc Icesi", lugar: "IEEE", periodo: "2025", detalle: "Coordinó reuniones, comunicaciones internas y documentación del capítulo." },
      ],
      formacion: [{ titulo: "Ingeniería de Software", lugar: "Universidad Icesi", periodo: "2022 – 2028" }],
      certificaciones: [{ nombre: "EF SET (C1 Avanzado)" }, { nombre: "Certified Scrum Professional (CSP)" }, { nombre: "AWS Academy Cloud Architecting" }],
      habilidades: ["Machine learning aplicado", "Desarrollo frontend", "Resolución de problemas"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Profesional" }],
    },
  },
  {
    slug: "alexander-sanchez",
    name: "Alexander Sánchez",
    headline: "Backend Software & Cloud Engineer",
    linkedin: "https://www.linkedin.com/in/alexandersanchezjr/",
    cv: {
      resumen:
        "Ingeniero de software especializado en backend, ingeniería en la nube y DevOps: microservicios, infraestructura como código con Terraform, Kubernetes y monitoreo para sistemas escalables y seguros.",
      experiencia: [
        { cargo: "Site Reliability Engineer & Cloud Engineer", lugar: "Enube", periodo: "2024", detalle: "Unificó clústeres de bases de datos y automatizó cuentas de AWS con Terraform." },
        { cargo: "Full Stack Developer", lugar: "Blaucastmedia", periodo: "2022 – 2024" },
        { cargo: "Monitor de Computación y Estructuras Discretas", lugar: "Universidad Icesi", periodo: "2022" },
      ],
      formacion: [{ titulo: "Ingeniería de Software", lugar: "Universidad Icesi", periodo: "2020 – 2025" }],
      certificaciones: [{ nombre: "EF SET (C2)" }, { nombre: "Tech Camp: Java, DevOps, Frontend y QA" }, { nombre: "Scrum Foundation Professional Certification" }],
      habilidades: ["Python", "Django", "AWS", "Terraform", "Kubernetes", "DataDog"],
      proyectos: [{ nombre: "Portafolio en GitHub", url: "https://github.com/ALEXJR2002" }],
    },
  },
  {
    slug: "camilo-campaz-jimenez",
    name: "Camilo Campaz Jiménez",
    headline: "Sr Software Engineer en Mercado Libre",
    linkedin: "https://www.linkedin.com/in/camilocampaz-jimenez/",
    cv: {
      resumen:
        "Ingeniero de software especializado en backend y arquitectura de software, con más de cuatro años desarrollando aplicaciones y participando en todo el ciclo: diseño, pruebas y despliegue en AWS y Azure con contenedores.",
      experiencia: [
        { cargo: "Sr Software Engineer", lugar: "Mercado Libre", periodo: "2024 – hoy" },
        { cargo: "Tech Fellow y mentor", lugar: "VélezReyes+", periodo: "2023 – hoy" },
        { cargo: "Consultor y desarrollador externo", lugar: "Mentu", periodo: "2024 – 2025" },
        { cargo: "Software Engineer I", lugar: "TipHaus (Seattle)", periodo: "2023 – 2024" },
        { cargo: "Fullstack Systems Engineer", lugar: "Major League Insurance (Florida)", periodo: "2023" },
        { cargo: "Profesor asistente", lugar: "Universidad Icesi", periodo: "2021 – 2024", detalle: "Algoritmos y Programación, Estructuras Discretas, Analítica de Datos y Álgebra Lineal." },
      ],
      formacion: [{ titulo: "Ingeniería de Software", lugar: "Universidad Icesi", periodo: "2020 – 2025" }],
      reconocimientos: ["Beca ICA de la Alcaldía de Cali", "Matrícula de honor en cuatro semestres"],
      certificaciones: [{ nombre: "OpenTelemetry Foundations" }, { nombre: "Diseño de Sistemas a Gran Escala y Arquitectura de Software" }],
      habilidades: ["Go", "Python", "Java", "Arquitectura de software", "Observabilidad", "AWS y Azure"],
    },
  },
  {
    slug: "natalia-isabel-gonzalez-murillo",
    name: "Natalia Isabel González Murillo",
    headline: "Software Engineer · Backend, full-stack y Salesforce",
    linkedin: "https://www.linkedin.com/in/natalia-isagonzalez/",
    cv: {
      resumen:
        "Ingeniera de sistemas con más de tres años construyendo y manteniendo software para plataformas SaaS y aplicaciones empresariales: APIs REST, integraciones de pagos, webhooks y automatización en Salesforce.",
      experiencia: [
        { cargo: "Salesforce Developer", lugar: "Oktana", periodo: "2026" },
        { cargo: "Software Engineer II", lugar: "Veevart", periodo: "2025 – 2026", detalle: "Integraciones de pago que habilitaron ingresos por más de 500.000 dólares." },
        { cargo: "Software Engineer I", lugar: "Veevart", periodo: "2023 – 2025" },
        { cargo: "Aprendiz universitaria", lugar: "TQ Confiable", periodo: "2022 – 2023" },
        { cargo: "Monitora de matemáticas y de modelado de sistemas de información", lugar: "Universidad Icesi", periodo: "2018 – 2022" },
      ],
      formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2018 – 2022" }],
      certificaciones: [{ nombre: "McKinsey.org Forward Program" }],
      habilidades: ["Salesforce", "Apex", "Java", "TypeScript", "NestJS", "React"],
    },
  },
  {
    slug: "christian-felipe-lopez-cleves",
    name: "Christian Felipe López Cleves",
    headline: "Arquitecto desarrollador en Ceiba Software",
    linkedin: "https://www.linkedin.com/in/christianfelipe-lopez-cleves/",
    cv: {
      resumen:
        "Ingeniero de sistemas con más de cuatro años en desarrollo de software de alta criticidad y arquitectura escalable, especializado en arquitectura hexagonal y calidad de software con pruebas de mutación.",
      experiencia: [
        { cargo: "Arquitecto desarrollador – Seus", lugar: "Ceiba Software", periodo: "2026 – hoy" },
        { cargo: "Arquitecto desarrollador – XM Simplex Operativo", lugar: "Ceiba Software", periodo: "2022 – 2026", detalle: "Plataforma crítica para la planeación energética nacional: despacho, redespacho y despacho ideal." },
        { cargo: "Arquitecto desarrollador en prácticas", lugar: "Ceiba Software", periodo: "2021" },
        { cargo: "Monitor del Centro de Apoyo para el Aprendizaje de las Matemáticas y Estadística", lugar: "Universidad Icesi", periodo: "2018 – 2021" },
      ],
      formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2016 – 2021" }],
      certificaciones: [{ nombre: "PostgreSQL" }, { nombre: "Node.js" }, { nombre: "Testing en Java" }],
      habilidades: ["Java", "Spring Boot", "Node.js", "Scala", "Angular", "SQL Server"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Fluido" }],
    },
  },
  {
    slug: "ana-maria-munoz",
    name: "Ana María Muñoz",
    headline: "Solutions Architect en Amazon Web Services",
    linkedin: "https://www.linkedin.com/in/anamvgd/",
    cv: {
      resumen:
        "Arquitecta de soluciones e ingeniera de software con experiencia en la nube, machine learning y analítica de datos. Diseña soluciones de IA generativa en AWS para clientes de Argentina, Paraguay y Uruguay.",
      experiencia: [
        { cargo: "Solutions Architect", lugar: "Amazon Web Services", periodo: "2024 – hoy", detalle: "Arquitecturas agénticas en Amazon Bedrock. Conferencista en el AWS Summit Bogotá 2025 y 2026 y AWS Senior Certified Speaker." },
        { cargo: "Software Developer", lugar: "Quantil", periodo: "2023 – 2024" },
        { cargo: "Solutions Architect Intern", lugar: "Amazon Web Services", periodo: "2022 – 2023" },
        { cargo: "Monitora, asistente de investigación y asistente administrativa", lugar: "Universidad Icesi", periodo: "2019 – 2021" },
      ],
      formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2018 – 2022" }],
      certificaciones: [
        { nombre: "AWS Certified Developer – Associate", emisor: "AWS" },
        { nombre: "AWS Certified AI Practitioner", emisor: "AWS" },
        { nombre: "EF SET (C2)" },
      ],
      habilidades: ["AWS", "IA generativa", "Python", "Java", "Programación orientada a objetos"],
    },
  },
  {
    slug: "alberto-alvarez-herrera",
    name: "Alberto Álvarez Herrera",
    headline: "Desarrollador de software en Seguros SURA",
    linkedin: "https://www.linkedin.com/in/albertoalvarez-herrera/",
    cv: {
      resumen:
        "Ingeniero de software con más de cuatro años de experiencia en equipos ágiles, desarrollando software centrado en el cliente tanto en grandes empresas como en startups en crecimiento.",
      experiencia: [
        { cargo: "Desarrollador de software", lugar: "Seguros SURA", periodo: "2022 – hoy", detalle: "Desarrollo en Gosu sobre la plataforma Guidewire." },
        { cargo: "Desarrollador Java", lugar: "Ceiba Software", periodo: "2021 – 2022" },
        { cargo: "Monitor de Matemáticas Discretas, Algoritmos y Syri Operaciones", lugar: "Universidad Icesi", periodo: "2019 – 2021" },
      ],
      formacion: [
        { titulo: "Maestría en Ingeniería de Software", lugar: "Universidad de los Andes", periodo: "2022 – 2025" },
        { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2017 – 2021" },
      ],
      reconocimientos: ["Grado con honores Cum Laude", "Proyecto de grado meritorio"],
      habilidades: ["Java", "Gosu", "REST", "Microservicios", "Principios SOLID"],
    },
  },
  {
    slug: "jessica-alejandra-sanchez-melo",
    name: "Jessica Alejandra Sánchez Melo",
    headline: "Site Reliability Engineer en Wizeline",
    linkedin: "https://www.linkedin.com/in/alejandrasanchz/",
    cv: {
      resumen: "Ingeniera DevOps apasionada por los microservicios, la automatización de procesos y la computación en la nube. Hoy trabaja con AWS.",
      experiencia: [
        { cargo: "Site Reliability Engineer", lugar: "Wizeline", periodo: "2024 – hoy" },
        { cargo: "DevOps Engineer", lugar: "Globant", periodo: "2021 – 2024" },
        { cargo: "Software Intern", lugar: "Accenture", periodo: "2021" },
      ],
      formacion: [{ titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2015 – 2021" }],
      habilidades: ["Telecomunicaciones", "Desarrollo de software", "AWS", "Trabajo en equipo"],
    },
  },
  {
    slug: "alejandra-ramos-velez",
    name: "Alejandra Ramos Vélez",
    headline: "SRE Engineer en Wenia",
    linkedin: "https://www.linkedin.com/in/alejandraramos-velez/",
    cv: {
      resumen:
        "Ingeniera telemática especializada en DevOps: infraestructura como código, gestión de la nube, CI/CD, GitOps, pruebas de seguridad automatizadas y monitoreo para alta disponibilidad.",
      experiencia: [
        { cargo: "SRE Engineer", lugar: "Wenia", periodo: "2025 – hoy" },
        { cargo: "DevOps Engineer", lugar: "Boletia", periodo: "2024 – 2025" },
        { cargo: "DevOps Platform Engineer", lugar: "La Haus", periodo: "2021 – 2024" },
        { cargo: "Analista de TI", lugar: "Clarios", periodo: "2020 – 2021" },
        { cargo: "Monitora de la Oficina de Apoyo Financiero y embajadora Icesi", lugar: "Universidad Icesi", periodo: "2016 – 2021" },
      ],
      formacion: [{ titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2016 – 2020" }],
      certificaciones: [{ nombre: "Certified Kubernetes Administrator (CKA)" }, { nombre: "GitOps at Scale" }, { nombre: "Infraestructura como código con Terraform" }],
      habilidades: ["ArgoCD", "Flux", "Kubernetes", "Terraform", "Python"],
    },
  },
  {
    slug: "jorge-andres-moreno-mera",
    name: "Jorge Andrés Moreno Mera",
    headline: "Senior DevOps Engineer en Mercado Libre",
    linkedin: "https://www.linkedin.com/in/jorgeandres-moreno-mera-86b074161/",
    cv: {
      resumen:
        "Ingeniero telemático con experiencia en DevOps, operaciones e infraestructura en la nube y desarrollo de software a la medida. Diseña soluciones en AWS alineadas con las buenas prácticas de integración y entrega continua.",
      experiencia: [
        { cargo: "Senior DevOps Engineer", lugar: "Mercado Libre", periodo: "2023 – hoy" },
        { cargo: "Systems Engineer", lugar: "EPAM Anywhere", periodo: "2022 – 2023" },
        { cargo: "DevOps Engineer", lugar: "PRAGMA", periodo: "2021 – 2022" },
        { cargo: "DevOps Engineer", lugar: "AppLivio", periodo: "2021" },
        { cargo: "Arquitecto técnico", lugar: "Corporación Talentum", periodo: "2021" },
        { cargo: "Desarrollador de aplicaciones Android", lugar: "Groupe ZC", periodo: "2017 – 2018" },
      ],
      formacion: [{ titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2015 – 2021" }],
      certificaciones: [{ nombre: "AWS Academy Cloud Foundations" }, { nombre: "Introduction to FinOps" }, { nombre: "Curso Profesional de DevOps" }],
      habilidades: ["AWS", "Jenkins", "Ansible", "Docker", "OpenShift", "Node.js"],
    },
  },
  {
    slug: "juliana-zuniga-osorio",
    name: "Juliana Zúñiga Osorio",
    headline: "Field Application Engineer – IIoT en Telit Cinterion",
    linkedin: "https://www.linkedin.com/in/julianazuniga/",
    cv: {
      resumen:
        "Ingeniera de telecomunicaciones con experiencia en soluciones tecnológicas, desde el análisis del negocio hasta la implementación, en Internet Industrial de las Cosas e Industria 4.0.",
      experiencia: [
        { cargo: "Field Application Engineer", lugar: "Telit Cinterion", periodo: "2022 – hoy" },
        { cargo: "Asistente de investigación", lugar: "Universidad Icesi", periodo: "2020 – 2021", detalle: "Modelo práctico para la integración IT-OT de una empresa manufacturera." },
        { cargo: "Ingeniera de soluciones", lugar: "Smart Commerce Inc", periodo: "2018 – 2020" },
      ],
      formacion: [
        { titulo: "Maestría en Telecomunicaciones e Informática", lugar: "Universidad Icesi", periodo: "2020 – 2021" },
        { titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2013 – 2018" },
      ],
      proyectos: [{ nombre: "Holistic vision of tools for transformation towards Industry 4.0", detalle: "Publicación" }],
      habilidades: ["Internet de las cosas", "Industria 4.0", "Diseño de soluciones técnicas"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Profesional completo" }, { idioma: "Portugués", nivel: "Profesional" }],
    },
  },
  {
    slug: "william-nauffal-vargas",
    name: "William Nauffal Vargas",
    headline: "Senior Technical Project Manager en FullStack Labs",
    linkedin: "https://www.linkedin.com/in/nauffalwilliam/",
    cv: {
      resumen:
        "Project Manager y Scrum Master con siete años de experiencia en gestión de productos digitales con metodologías ágiles como Scrum, SAFe y Scrumban.",
      experiencia: [
        { cargo: "Senior Technical Project Manager", lugar: "FullStack Labs", periodo: "2024 – hoy" },
        { cargo: "Profesor de Infraestructura y Gestión de Servicios (proyecto final)", lugar: "Universidad Icesi", periodo: "2023 – 2024" },
        { cargo: "IT Project Manager y Senior Business Analyst", lugar: "Zemoga", periodo: "2020 – 2024" },
        { cargo: "Business Analyst y Product Owner", lugar: "Globant", periodo: "2017 – 2020" },
        { cargo: "Analista funcional", lugar: "Banco de Occidente", periodo: "2016 – 2017" },
        { cargo: "Monitor de investigación del grupo i2t", lugar: "Universidad Icesi", periodo: "2015 – 2016" },
      ],
      formacion: [
        { titulo: "Master in Project Management", lugar: "Instituto Europeo de Posgrado", periodo: "2019 – 2021" },
        { titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2012 – 2017" },
      ],
      proyectos: [{ nombre: "Subspace invariant approaches for non-authorized emitter identification based on evaluation of signal information content", detalle: "Publicación" }],
      reconocimientos: ["Cuadro de honor"],
      certificaciones: [{ nombre: "ICAgile Certified Professional – Agile Team Facilitation" }, { nombre: "Procore Certified: Project Manager" }],
      habilidades: ["Gestión de proyectos", "Metodologías ágiles", "Resolución de problemas"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Profesional completo" }],
    },
  },
  {
    slug: "jesus-antonio-molina-romero",
    name: "Jesús Antonio Molina Romero",
    headline: "Gestor II en la DIAN",
    linkedin: "https://www.linkedin.com/in/jesusantoniomolina/",
    cv: {
      resumen:
        "Ingeniero telemático con interés en la administración de sitios web y la integración de soluciones TIC, con experiencia en soporte técnico y en programación con Java, PHP y bases de datos SQL.",
      experiencia: [
        { cargo: "Gestor II", lugar: "DIAN – Dirección de Impuestos y Aduanas Nacionales", periodo: "2024 – hoy" },
        { cargo: "Profesional universitario, Secretaría de Educación", lugar: "Alcaldía de Cali", periodo: "2020 – 2024" },
        { cargo: "Docente de medio tiempo", lugar: "Fundación Universitaria San Martín", periodo: "2021" },
        { cargo: "Ingeniero telemático, Sistema de Indicadores Sociales", lugar: "Alcaldía de Cali", periodo: "2017 – 2019" },
        { cargo: "Webmaster de la Dirección de Investigaciones y monitor del Laboratorio de Redes", lugar: "Universidad Icesi", periodo: "2015 – 2016" },
      ],
      formacion: [
        { titulo: "Maestría en Gerencia de Sistemas de Información y Proyectos Tecnológicos", lugar: "Universidad EAN", periodo: "2022 – 2024" },
        { titulo: "Especialización en Gerencia de Proyectos", lugar: "Universidad EAN", periodo: "2024" },
        { titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2012 – 2016" },
      ],
      habilidades: ["PHP", "MySQL", "Administración de sitios web", "Java"],
    },
  },
  {
    slug: "luisa-maria-vivas",
    name: "Luisa María Vivas",
    headline: "IT Platform Engineer Business Systems Europe en Smurfit Westrock",
    linkedin: "https://www.linkedin.com/in/luisavivasmayor/",
    cv: {
      resumen:
        "Ingeniera telemática apasionada por la transformación tecnológica, con nueve años de experiencia en implementación de proyectos de TI y sistemas de cadena de suministro en la industria del cartón corrugado.",
      experiencia: [
        { cargo: "IT Platform Engineer Business Systems Europe", lugar: "Smurfit Westrock", periodo: "2022 – hoy" },
        { cargo: "IT Leader – Proyecto GICO / OMP", lugar: "Smurfit Kappa", periodo: "2018 – 2022" },
        { cargo: "Analista de infraestructura e IT intern", lugar: "Smurfit Kappa", periodo: "2017 – 2018" },
        { cargo: "Desarrolladora de software", lugar: "Universidad Icesi", periodo: "2017" },
      ],
      formacion: [{ titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2012 – 2016" }],
      certificaciones: [{ nombre: "Microsoft Certified: Azure Fundamentals" }, { nombre: "Foundations of Project Management" }],
      habilidades: ["Plataformas empresariales", "SQL Server", "Gestión de proyectos de TI"],
      idiomas: [ES, { idioma: "Inglés", nivel: "Profesional" }, { idioma: "Italiano", nivel: "Básico" }],
    },
  },
  {
    slug: "diego-londono-delgado",
    name: "Diego Londoño Delgado",
    headline: "Lead Architect en NTT DATA (Madrid)",
    linkedin: "https://www.linkedin.com/in/diegolondel/",
    cv: {
      resumen: "Ingeniero telemático y magíster en Ingeniería Eléctrica, especializado en protocolos de comunicación, IoT, virtualización de funciones de red (NFV) y comunicaciones móviles.",
      experiencia: [
        { cargo: "Lead Architect", lugar: "NTT DATA (Madrid)", periodo: "2025 – hoy" },
        { cargo: "Telecom specialist consultant y telecom consultant", lugar: "NTT DATA (Bogotá)", periodo: "2019 – 2025" },
        { cargo: "Ingeniero I+D (pasantía)", lugar: "Inria Chile", periodo: "2018" },
        { cargo: "Investigador estudiante", lugar: "NIC Chile Research Labs", periodo: "2016 – 2017", detalle: "Adaptación de HTTP/2 para el Internet de las Cosas." },
        { cargo: "Analista de redes", lugar: "Carvajal Tecnología y Servicios", periodo: "2015 – 2016" },
        { cargo: "Monitor de desarrollo web", lugar: "Universidad Icesi", periodo: "2012 – 2014" },
      ],
      formacion: [
        { titulo: "Magíster en Ciencias de la Ingeniería, mención eléctrica", lugar: "Universidad de Chile", periodo: "2016 – 2020" },
        { titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2010 – 2015" },
      ],
      reconocimientos: ["Primer lugar en la IEEE Students Ethics Competition"],
      habilidades: ["Internet de las cosas", "NFV", "Telecomunicaciones", "OpenStack"],
    },
  },
  {
    slug: "julian-alvarez",
    name: "Julián Álvarez",
    headline: "Solutions Architect en Send (Londres)",
    linkedin: "https://www.linkedin.com/in/julian-alvarez/",
    cv: {
      resumen:
        "Ingeniero telemático con más de siete años de experiencia en TI, la mayoría en servicios financieros en Latinoamérica y el Reino Unido: implementación de CRM, reingeniería de procesos, arquitectura digital y empresarial.",
      experiencia: [
        { cargo: "Solutions Architect", lugar: "Send (Londres)", periodo: "2026 – hoy" },
        { cargo: "Manager y Senior", lugar: "EY (Londres y Bogotá)", periodo: "2019 – 2026" },
        { cargo: "Consultor funcional", lugar: "Avanxo", periodo: "2016 – 2019" },
        { cargo: "Technology Consulting Analyst", lugar: "Accenture", periodo: "2014 – 2016" },
        { cargo: "Analista funcional", lugar: "Banco de Occidente", periodo: "2013 – 2014" },
        { cargo: "Asistente de investigación", lugar: "Universidad Icesi", periodo: "2010 – 2013" },
      ],
      formacion: [{ titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2006 – 2013" }],
      certificaciones: [{ nombre: "Salesforce Certified Administrator" }, { nombre: "TOGAF 9 Foundation" }, { nombre: "Scrum Master" }],
      habilidades: ["Arquitectura de soluciones", "Arquitectura empresarial", "CRM", "Salesforce"],
    },
  },
  {
    slug: "juan-carlos-cuellar-quinonez",
    name: "Juan Carlos Cuéllar Quiñónez",
    headline: "Profesor de tiempo completo · Universidad Icesi",
    linkedin: "https://www.linkedin.com/in/juan-carloscuellar-qui%C3%B1onez-2551911a6/",
    cv: {
      resumen:
        "Profesor de tiempo completo de la Universidad Icesi desde 1996. Fue jefe del Departamento de Ciencias Físicas y director del programa de Ingeniería Telemática, al que llevó a la acreditación nacional del CNA y a la acreditación internacional de ABET.",
      experiencia: [
        { cargo: "Profesor de tiempo completo", lugar: "Universidad Icesi", periodo: "1996 – hoy" },
        { cargo: "Director del programa de Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2014 – 2016 y 2020 – 2023", detalle: "Acreditación CNA en 2017 por ocho años, acreditación ABET en 2016 y reacreditación en 2022." },
        { cargo: "Jefe del Departamento de Ciencias Físicas", lugar: "Universidad Icesi", periodo: "2008 – 2014" },
        { cargo: "Coordinador del Laboratorio de Redes y Comunicaciones", lugar: "Universidad Icesi", periodo: "1996 – 2015" },
      ],
      formacion: [
        { titulo: "Doctorado en Ingeniería Telemática", lugar: "Universidad del Cauca", periodo: "2012 – 2018" },
        { titulo: "Maestría en Ingeniería", lugar: "Universidad Pontificia Bolivariana", periodo: "2011" },
      ],
      certificaciones: [
        { nombre: "Gestión de la ciberseguridad basada en ISO 27032:2023" },
        { nombre: "Gestión profesional de riesgos bajo ISO 31000:2018" },
        { nombre: "Ethical Hacking con inteligencia artificial" },
      ],
    },
  },
  {
    slug: "alvaro-pachon",
    name: "Álvaro Pachón",
    headline: "Jefe del Departamento de TIC · Universidad Icesi",
    linkedin: "https://www.linkedin.com/in/%C3%A1lvaropach%C3%B3n-9a14b248/",
    cv: {
      experiencia: [{ cargo: "Jefe del Departamento de TIC", lugar: "Universidad Icesi", periodo: "1992 – hoy" }],
    },
  },
];

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
/** Perfil de exdirectivo por nombre (igual que en history.ts), si existe. */
export const alumnusByName = (name: string) => alumni.find((a) => norm(a.name) === norm(name));
export const alumnusHref = (name: string) => {
  const a = alumnusByName(name);
  return a ? `/salon-de-recuerdos/${a.slug}` : undefined;
};
