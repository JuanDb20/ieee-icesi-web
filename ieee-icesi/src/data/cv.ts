// src/data/cv.ts
// ============================================
// HOJA DE VIDA DE CADA MIEMBRO — IEEE ICESI
// ============================================
// Se muestra en el perfil (/community/<slug>) en la sección "Hoja de vida".
// Cada bloque aparece solo si tiene datos; si la persona no tiene entrada
// aquí, la sección no se muestra.
//
// ⚠️ Ley 1581 de 2012: publica solo lo que la persona llenó en el
// formulario Y con la casilla de autorización marcada. Nunca correos,
// teléfonos, documentos ni números de membresía IEEE.
//
// CÓMO AGREGAR UNA:
//   1. La clave es el slug del perfil (la parte final de la URL),
//      ej. "juan-diego-balanta-molina".
//   2. Copia el ejemplo de abajo y llena lo que haya; borra lo que no.
//   3. PDF opcional: guarda el archivo como public/cv/<slug>.pdf y pon pdf: true.
// ============================================

/** Áreas del directorio de talento (/talento). */
export const AREAS = [
  "Desarrollo de software",
  "Datos e IA",
  "Nube y DevOps",
  "Redes y telecomunicaciones",
  "Diseño UX/UI",
  "Operaciones y procesos",
  "Ciencias de la vida",
  "Legal Tech",
  "Marketing y comunicación",
  "Energía y sostenibilidad",
  "Arte digital y multimedia",
  "Ciberseguridad",
] as const;

export interface CV {
  /** 2–3 líneas: perfil profesional */
  resumen?: string;
  formacion?: { titulo: string; lugar: string; periodo?: string }[];
  experiencia?: { cargo: string; lugar: string; periodo?: string; detalle?: string }[];
  proyectos?: { nombre: string; detalle?: string; url?: string }[];
  certificaciones?: { nombre: string; emisor?: string; anio?: string }[];
  habilidades?: string[];
  idiomas?: { idioma: string; nivel: string }[];
  reconocimientos?: string[];
  /** Áreas de interés para el directorio de talento (ver AREAS) */
  areas?: string[];
  /** true si existe public/cv/<slug>.pdf */
  pdf?: boolean;
  /** Fecha de la última actualización, ej. "2026-12" */
  actualizado?: string;
}

/*
EJEMPLO (copiar dentro de `cvs`):
  "nombre-del-miembro": {
    resumen: "Estudiante de Ingeniería de Sistemas interesada en datos y desarrollo web.",
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2023 – hoy" }],
    experiencia: [{ cargo: "Monitora académica", lugar: "Universidad Icesi", periodo: "2025 – hoy", detalle: "Cálculo I" }],
    proyectos: [{ nombre: "App de eventos", detalle: "Next.js + Supabase", url: "https://github.com/…" }],
    certificaciones: [{ nombre: "AWS Cloud Practitioner", emisor: "AWS", anio: "2026" }],
    habilidades: ["Python", "SQL", "React"],
    idiomas: [{ idioma: "Inglés", nivel: "B2" }],
    pdf: false,
    actualizado: "2026-12",
  },
*/

export const cvs: Record<string, CV> = {
  "sara-lucia-diaz-puerta": {
    areas: ["Desarrollo de software"],
    resumen:
      "Ingeniera de software con habilidades técnicas y blandas sólidas. Se adapta a distintos entornos de trabajo y se enfoca en entregar proyectos a tiempo y de forma organizada; como líder distribuye las tareas según las fortalezas de cada persona del equipo.",
    experiencia: [
      { cargo: "Software Engineer", lugar: "Truora Inc.", periodo: "2026 – hoy" },
      {
        cargo: "Monitora académica del Departamento de TIC y de Ingeniería de Software I",
        lugar: "Universidad Icesi",
        periodo: "2024 – 2026",
        detalle: "Estrategias de estudio personalizadas, tutorías y retroalimentación de las actividades del curso.",
      },
      { cargo: "Monitora de Algoritmos y Programación I", lugar: "Universidad Icesi", periodo: "2023" },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2022 – 2027" }],
    certificaciones: [{ nombre: "Scrum Foundation Professional Certification (SFPC)" }, { nombre: "10x Builders: Code" }],
    habilidades: ["Scala", "Resolución de problemas", "Aprendizaje activo", "Liderazgo", "Scrum"],
    actualizado: "2026-12",
  },
  "miguel-correa": {
    areas: ["Energía y sostenibilidad"],
    resumen: "Estudiante de Ingeniería en Energía Inteligente y líder del Comité de Innovación y Desarrollo del Grupo General de la rama.",
    experiencia: [{ cargo: "Líder del Comité de Innovación y Desarrollo", lugar: "Rama Estudiantil IEEE Icesi", periodo: "2026 – hoy" }],
    formacion: [{ titulo: "Ingeniería en Energía Inteligente", lugar: "Universidad Icesi", periodo: "2024 – 2029" }],
    certificaciones: [{ nombre: "Introduction to Model Context Protocol", emisor: "Anthropic (Claude Academy)" }],
    habilidades: ["Microsoft Office"],
    actualizado: "2026-12",
  },
  "oscar-stiven-munoz-ramirez": {
    areas: ["Datos e IA", "Desarrollo de software", "Nube y DevOps"],
    resumen:
      "Estudiante de Ingeniería de Sistemas que convierte datos complejos en software útil. Arquitectura cloud-native (GCP y AWS), ingeniería de datos e IA agéntica y desarrollo full-stack con Java, Python y SQL.",
    experiencia: [
      {
        cargo: "Consultor de Inteligencia Artificial, Grupo de Investigación en IA",
        lugar: "Universidad Icesi",
        periodo: "2026",
        detalle: "Lideró equipos estudiantiles en proyectos de datos e IA para Vatia, Grupo Coomeva y ACH Colombia.",
      },
      {
        cargo: "Ingeniero de Inteligencia Artificial",
        lugar: "Vatia y Coomeva",
        periodo: "2026",
        detalle:
          "Modelo predictivo de retorno de afiliados (0,86 ROC-AUC) y MVP con FastAPI, React y un chatbot en n8n sobre WhatsApp y Telegram.",
      },
      { cargo: "Desarrollador freelance de datos y web", lugar: "Independiente", periodo: "2025 – 2026" },
      { cargo: "Tutor de cálculo, estadística y programación", lugar: "Independiente", periodo: "2023 – 2026" },
      { cargo: "Monitor de Matemáticas Aplicadas I y II", lugar: "Universidad Icesi", periodo: "2024" },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi" }],
    proyectos: [{ nombre: "Repositorios", url: "https://github.com/OscarMURA" }],
    certificaciones: [
      { nombre: "Google Cloud Data Analytics Certificate", emisor: "Google" },
      { nombre: "Scrum Foundation Professional Certification (SFPC)" },
      { nombre: "Tech Camp", emisor: "Perficient" },
      { nombre: "Taller de Scrum", emisor: "Encora" },
      { nombre: "Introduction to MongoDB" },
    ],
    habilidades: ["Java", "Python", "SQL", "FastAPI", "React", "Docker", "GCP", "AWS", "n8n", "Machine learning"],
    actualizado: "2026-12",
  },
  "sara-castrillon-roldan": {
    areas: ["Energía y sostenibilidad"],
    resumen:
      "Estudiante de quinto semestre de Ingeniería en Energía Inteligente con experiencia en análisis de problemas, simulación de sistemas de potencia (MATLAB/Simulink) y administración de plataformas de aprendizaje. Le interesan la física, la electrónica y la robótica aplicadas a los sistemas de energía. En WIE apoya el comité académico CREA y en PES el diseño visual y el merchandising.",
    experiencia: [
      { cargo: "Monitora de soporte LMS y maquetación web", lugar: "Universidad Icesi", periodo: "2026 – hoy", detalle: "Contenidos y maquetación en Moodle con HTML." },
      {
        cargo: "Monitora de apoyo institucional y académico",
        lugar: "Universidad Icesi",
        periodo: "2024 – hoy",
        detalle: "Open House, Icesi Interactiva y representante del programa en las semanas de inducción.",
      },
      { cargo: "Monitora de apoyo operativo (SYRI)", lugar: "Universidad Icesi", periodo: "2025" },
    ],
    formacion: [{ titulo: "Ingeniería en Energía Inteligente", lugar: "Universidad Icesi", periodo: "2024 – 2029" }],
    reconocimientos: [
      "Distinción Andrés Bello a la excelencia académica (categoría departamental)",
      "Mención de honor: mejor puntaje ICFES 2023 en Santiago de Cali",
      "Beca Empresarial Ernesto de Lima Le Franc",
    ],
    certificaciones: [
      { nombre: "Aplicaciones de nanociencia y nanotecnología en proyectos de CTI (144 h)" },
      { nombre: "Aplicación de electrónica y robótica en proyectos de CTI (144 h)" },
      { nombre: "I Simposio de Innovación e Investigación en Ciencias Básicas y Aplicadas" },
    ],
    habilidades: ["MATLAB/Simulink", "Python", "Modelos matemáticos", "HTML", "Moodle", "Trabajo en equipo"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "Profesional completo" },
    ],
    actualizado: "2026-12",
  },
  "juan-manuel-casanova": {
    areas: ["Datos e IA", "Desarrollo de software", "Energía y sostenibilidad"],
    resumen:
      "Estudiante de Ingeniería de Sistemas enfocado en AI Engineering: pipelines de datos (Python, Apache Airflow, Databricks, SQL), MLOps y automatización con LLMs. En su proyecto de grado entrena y despliega modelos predictivos para el mercado mayorista de energía colombiano (XM). Nadador universitario (ASCUN).",
    experiencia: [
      { cargo: "Monitor del Centro de Talento", lugar: "Universidad Icesi", periodo: "2026" },
      { cargo: "Monitor de Pensamiento Computacional", lugar: "Universidad Icesi", periodo: "2026" },
      {
        cargo: "Monitor de Ingeniería de Sistemas",
        lugar: "Universidad Icesi",
        periodo: "2024 – 2026",
        detalle: "Algoritmos, programación en Java, bases de datos y estructuras de datos.",
      },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2022 – 2027" }],
    proyectos: [{ nombre: "Modelos predictivos para el mercado eléctrico mayorista (XM)", detalle: "Proyecto de grado" }],
    certificaciones: [
      { nombre: "Google Cloud Data Analytics Certificate", emisor: "Google" },
      { nombre: "SQL sobre Databricks" },
      { nombre: "Introduction to MongoDB" },
      { nombre: "Qversity 2026" },
      { nombre: "EF SET English Certificate (C1)", emisor: "EF" },
    ],
    habilidades: ["Python", "Apache Airflow", "dbt", "Databricks", "SQL", "MLOps", "LLMs", "Scrum"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "C1" },
      { idioma: "Portugués", nivel: "Básico" },
      { idioma: "Alemán", nivel: "Básico" },
    ],
    actualizado: "2026-12",
  },
  "krystal-angely-giraldo": {
    areas: ["Desarrollo de software", "Diseño UX/UI", "Marketing y comunicación"],
    resumen:
      "Estudiante de Ingeniería de Sistemas que une desarrollo de software, diseño UX/UI y estrategia digital, con más de 5 años manejando la presencia digital de una boutique de alta costura.",
    experiencia: [
      {
        cargo: "Asistente de gestión de bases de datos",
        lugar: "Universidad Icesi",
        periodo: "2026 – hoy",
        detalle: "Limpieza y estructura de bases de mercadeo y cargue en Salesforce Marketing Cloud; aumentó un 75 % la eficiencia del procesamiento.",
      },
      { cargo: "Community Manager", lugar: "Jazmín Ramírez Alta Costura", periodo: "2020 – hoy" },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2024 – hoy" }],
    certificaciones: [
      { nombre: "Speed Up Data Analytics with GPUs" },
      { nombre: "Learn HTML, CSS, JavaScript y Responsive Design" },
    ],
    habilidades: ["Python", "Análisis de datos", "UX/UI", "Salesforce Marketing Cloud", "Estrategia digital"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "Profesional completo" },
      { idioma: "Francés", nivel: "Básico" },
    ],
    actualizado: "2026-12",
  },
  "luis-zambrano": {
    areas: ["Energía y sostenibilidad"],
    resumen: "Estudiante de Ingeniería en Energía Inteligente interesado en infraestructura de medición avanzada (AMI) y mercados energéticos.",
    experiencia: [{ cargo: "Monitor de Energía Global", lugar: "Universidad Icesi", periodo: "2026 – hoy" }],
    formacion: [{ titulo: "Ingeniería en Energía Inteligente", lugar: "Universidad Icesi", periodo: "2024 – hoy" }],
    habilidades: ["Smart grid", "Respuesta a la demanda", "AMI"],
    actualizado: "2026-12",
  },
  "melissa-dayana-mora-ballesteros": {
    areas: ["Desarrollo de software"],
    resumen: "Estudiante de Ingeniería de Sistemas con bases en SQL, Python, Java y Git/GitHub.",
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2021 – 2027" }],
    certificaciones: [{ nombre: "Curso profesional de Git y GitHub" }],
    habilidades: ["SQL", "Python", "Java", "Git", "GitHub"],
    actualizado: "2026-12",
  },
  "jose-david-rodriguez-pinilla": {
    areas: ["Desarrollo de software", "Redes y telecomunicaciones"],
    resumen:
      "Estudiante de doble titulación en Ingeniería de Sistemas e Ingeniería Telemática, apasionado por el desarrollo de software, la arquitectura de sistemas y el Internet de las Cosas: de interfaces web y aplicaciones en Java y Spring Boot a sistemas IoT con ESP32, telemetría por MQTT y backends en Python y FastAPI. Hace parte del semillero de Astrobiología.",
    experiencia: [
      { cargo: "Cofundador y Lead Full Stack Developer", lugar: "Fuzyum Studios", periodo: "2026 – hoy" },
      {
        cargo: "Pasante de desarrollo front-end y web",
        lugar: "Fundación Algo en Común",
        periodo: "2026",
        detalle: "Lideró el rediseño y desarrollo de la plataforma web institucional, con interfaces adaptables y soporte de los sitios.",
      },
    ],
    formacion: [
      { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2024 – 2029" },
      { titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2024 – 2029" },
      { titulo: "Fundamentos de Programación", lugar: "Universidad Tecnológica de Pereira", periodo: "2021" },
      { titulo: "Biotecnología", lugar: "SENA", periodo: "2020" },
    ],
    proyectos: [{ nombre: "Blog", url: "https://josed235.github.io/" }],
    reconocimientos: [
      "1.er puesto – Hackatón WIE × Loka «Innovando contra el dengue»",
      "2.º puesto – Databridge Hack, edición GEO",
    ],
    certificaciones: [
      { nombre: "SQL (Intermediate)" },
      { nombre: "Telecomunicaciones Onramp" },
      { nombre: "Reunión Nacional de Ramas IEEE 2026" },
    ],
    habilidades: ["React", "Next.js", "NestJS", "Node.js", "PostgreSQL", "Java", "Python", "IoT (ESP32, MQTT)", "Docker"],
    actualizado: "2026-12",
  },
  "juan-david-maldonado": {
    areas: ["Energía y sostenibilidad"],
    resumen:
      "Estudiante de Ingeniería en Energía Inteligente interesado en la transición energética y la infraestructura de medición avanzada (AMI).",
    experiencia: [{ cargo: "Monitor de Diseño de Sistemas Energéticos", lugar: "Universidad Icesi", periodo: "2026 – hoy" }],
    formacion: [{ titulo: "Ingeniería en Energía Inteligente", lugar: "Universidad Icesi", periodo: "2024 – hoy" }],
    reconocimientos: ["Cuadro de Honor de Icesi en 2024-1, 2025-1, 2025-2 y 2026-1"],
    habilidades: ["Infraestructura de medición avanzada (AMI)", "Sector energético", "Comunicación"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "Intermedio" },
    ],
    actualizado: "2026-12",
  },
  "jennifer-castro": {
    areas: ["Desarrollo de software"],
    resumen:
      "Estudiante de octavo semestre de Ingeniería de Sistemas en la Universidad Icesi, interesada en la divulgación científica y la exploración espacial. Hace parte de los capítulos AESS, CIS y WIE.",
    experiencia: [
      {
        cargo: "Conferencista",
        lugar: "IEEE AESS Icesi × Programa de Biología",
        detalle: "Charla \"Lugares de estacionamiento en el sistema solar: Puntos de Lagrange\".",
      },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "8.º semestre" }],
    actualizado: "2026-12",
  },
  "esteban-gaviria-zambrano": {
    areas: ["Datos e IA", "Desarrollo de software", "Nube y DevOps"],
    resumen:
      "Ingeniero de IA: construye agentes conversacionales que hablan en tiempo real con voz clonada y avatar, los pipelines de RAG que los anclan a los documentos de cada usuario y la infraestructura que los lleva a producción en Kubernetes y AWS. Termina la doble titulación en Ingeniería de Sistemas y Telemática, prepara las certificaciones Kubestronaut de la CNCF y compite en judo.",
    experiencia: [
      {
        cargo: "AI Software Developer",
        lugar: "Brain AIX (Vancouver, remoto)",
        periodo: "2025 – hoy",
        detalle:
          "Orquestación de LLMs, pipeline de RAG con embeddings afinados (40 % menos respuestas sin sustento), voz en tiempo real en más de 10 idiomas y 9+ microservicios en FastAPI y NestJS desplegados en AWS.",
      },
      { cargo: "Monitor de Pensamiento Computacional", lugar: "Universidad Icesi", periodo: "2025 – 2026" },
      {
        cargo: "Monitor de matemáticas",
        lugar: "Universidad Icesi",
        periodo: "2023 – 2026",
        detalle: "Matemáticas Aplicadas I, II y III, Pensamiento Matemático, Matemáticas Básicas y Cálculo.",
      },
    ],
    formacion: [
      { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2022 – 2027" },
      { titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2022 – 2027" },
    ],
    proyectos: [
      { nombre: "MicroTodoSuite", detalle: "Plataforma de microservicios en Kubernetes sobre AWS con Terraform, GitOps y respaldo en Azure" },
      { nombre: "Portafolio", url: "https://estebangzam.github.io/ai" },
    ],
    certificaciones: [
      { nombre: "CCNA: Switching, Routing, and Wireless Essentials", emisor: "Cisco" },
      { nombre: "Scrum Foundation Professional Certificate (SFPC)" },
      { nombre: "EF SET English Certificate (C1)", emisor: "EF" },
      { nombre: "Wireless Communications Onramp" },
      { nombre: "Certification in Software Development" },
    ],
    habilidades: ["LLMs", "RAG", "LangChain", "Python (FastAPI)", "TypeScript (NestJS)", "Docker", "Kubernetes", "AWS", "Terraform"],
    idiomas: [{ idioma: "Inglés", nivel: "C1" }],
    actualizado: "2026-12",
  },
  "fredy-alejandro-cifuentes-perez": {
    areas: ["Desarrollo de software"],
    resumen:
      "Estudiante de sexto semestre de Ingeniería de Sistemas interesado en el desarrollo de software. Disfruta aprender nuevas tecnologías con proyectos que resuelven problemas reales y está construyendo su portafolio.",
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2023 – hoy" }],
    habilidades: ["JavaScript", "Java", "Git", "Scrum"],
    actualizado: "2026-12",
  },
  "isabella-cuervo-vargas": {
    areas: ["Desarrollo de software", "Ciberseguridad"],
    resumen:
      "Estudiante de Ingeniería de Sistemas enfocada en desarrollo full-stack y ciberseguridad: aplicaciones completas, de la interfaz a las APIs y las bases de datos, con buenas prácticas de calidad, rendimiento y seguridad desde el diseño. También es nadadora.",
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2023 – 2027" }],
    proyectos: [{ nombre: "Perfil profesional", url: "https://himalayas.app/@isabellacuervovargas" }],
    certificaciones: [{ nombre: "Agile methodology – Scrum" }],
    habilidades: ["React", "TypeScript", "Node.js", "Python", "Java", "SQL", "Ciberseguridad"],
    actualizado: "2026-12",
  },
  "david-esteban-dulce": {
    areas: ["Desarrollo de software", "Datos e IA", "Nube y DevOps"],
    resumen:
      "Ingeniero de software con 4 años de experiencia llevando sistemas de la idea a los ingresos. Especializado en backend con Go y Java, ingeniería de IA e infraestructura en la nube. Hoy construye sistemas agénticos en Mercado Libre.",
    experiencia: [
      { cargo: "Software Engineer", lugar: "Mercado Libre", periodo: "2026 – hoy", detalle: "Reconstruyendo la búsqueda para la era de la IA." },
      {
        cargo: "Software Engineer",
        lugar: "BIODITAL SAS",
        periodo: "2024 – 2026",
        detalle:
          "ERP con IA y RAG; redujo un 86 % los costos de hosting y correo migrando a Cloudflare y Zoho Mail; infraestructura on-premise segura.",
      },
      {
        cargo: "Software Engineer y cofundador",
        lugar: "Startup pre-seed",
        periodo: "2023 – 2024",
        detalle: "Plataforma de alertas de emergencia: arquitectura móvil, APIs, tiempo real y CI/CD.",
      },
      {
        cargo: "Desarrollador web y de software",
        lugar: "Freelance",
        periodo: "2023",
        detalle: "Herramienta de gestión (inventario, ventas, logística y nómina) que redujo un 73 % los gastos anuales de TI de un cliente.",
      },
    ],
    formacion: [{ titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2022 – 2027" }],
    proyectos: [{ nombre: "Sitio personal", url: "https://ddulce.app" }],
    habilidades: ["Go", "Java", "Next.js", "Amazon ECS", "IA agéntica", "RAG", "Cloudflare", "CI/CD"],
    actualizado: "2026-12",
  },
  "andres-felipe-rivas-ospina": {
    areas: ["Desarrollo de software", "Datos e IA", "Energía y sostenibilidad"],
    resumen:
      "Estudiante de Ingeniería de Sistemas e Ingeniería en Energía Inteligente que trabaja donde se cruzan el software, los datos y el sector energético: aplicaciones full-stack, automatización con IA, medición inteligente y proyectos solares.",
    experiencia: [
      {
        cargo: "Asistente de migración y optimización de reportes, Área de Calidad",
        lugar: "Universidad Icesi",
        periodo: "2026 – hoy",
        detalle: "Migración de reportes institucionales de Argos a Jaspersoft y validación de consultas SQL sobre Banner.",
      },
      { cargo: "Asistente de multimedios, soporte técnico", lugar: "Universidad Icesi", periodo: "2026 – hoy" },
      { cargo: "Monitor de Ingeniería de Software I y Lenguajes de Programación", lugar: "Universidad Icesi", periodo: "2025 – 2026" },
      {
        cargo: "Desarrollador de automatización de inventario y ventas",
        lugar: "Sweet Vanessa",
        periodo: "2025 – 2026",
        detalle: "Sistema que detecta diferencias entre inventario esperado y contado, y redujo pérdidas.",
      },
    ],
    formacion: [
      { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2024 – 2030" },
      { titulo: "Ingeniería en Energía Inteligente", lugar: "Universidad Icesi", periodo: "2024 – 2030" },
    ],
    proyectos: [
      { nombre: "PRACE", detalle: "Protocolo andino de resiliencia ante crisis energéticas (interconexión Colombia–Ecuador)" },
      { nombre: "Gateway Modbus RTU a UDP/IP", detalle: "Red RS-485 con varios medidores de energía y medidores AMI por DLMS/COSEM" },
      { nombre: "Biblioteca comunitaria solar en Bahía Málaga", detalle: "Diseño fotovoltaico con PV*SOL, HOMER y PowerFactory" },
      { nombre: "Repositorios", url: "https://github.com/MekiahxAndres" },
    ],
    habilidades: ["React", "TypeScript", "Node.js", "Spring Boot", "PostgreSQL", "Python", "MATLAB", "PowerFactory", "Scrum (Product Owner)"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "C1" },
      { idioma: "Francés", nivel: "B1" },
    ],
    actualizado: "2026-12",
  },
  "andres-felipe-valencia": {
    areas: ["Arte digital y multimedia", "Desarrollo de software"],
    resumen:
      "Creador multifacético: le apasiona explorar y conectar el arte digital, la música, la animación y el desarrollo web interactivo. Publica su trabajo como Vulpium (TWFoxcrack).",
    proyectos: [{ nombre: "Vulpium: arte, código y música", detalle: "Su portafolio y hub de proyectos", url: "https://twfoxcrack.com" }],
    habilidades: ["Dibujo digital", "Producción musical", "Animación y video", "Programación web", "Redes sociales"],
    actualizado: "2026-12",
  },
  "luis-felipe-cadena-cortes": {
    areas: ["Desarrollo de software", "Datos e IA", "Marketing y comunicación"],
    resumen:
      "Estudiante de Ingeniería de Sistemas que apunta al diseño y la arquitectura de soluciones de software potenciadas por IA. Construye esa base con desarrollo full-stack (Next.js, TypeScript, Python y Java), bases de datos relacionales, Docker, CI/CD e integración de APIs de modelos de lenguaje.",
    experiencia: [
      {
        cargo: "Líder de Marketing e Identidad",
        lugar: "Rama Estudiantil IEEE Icesi",
        periodo: "2026 – hoy",
        detalle:
          "Dirige la estrategia de contenidos, la identidad visual de la rama y las campañas de difusión de sus eventos, y coordina al comité de Marketing e Identidad.",
      },
      {
        cargo: "Delegado del Consejo Estudiantil, Comité de Comunicaciones y Mercadeo",
        lugar: "Universidad Icesi",
        periodo: "2025 – hoy",
      },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2023 – hoy" }],
    certificaciones: [
      { nombre: "Scrum Fundamentals Certified" },
      { nombre: "Soft Skills Certification", emisor: "Franco Pisso" },
      { nombre: "English Proficiency Accreditation (Level 3 & 4)", emisor: "CLLC" },
      { nombre: "Miembro de IEEE Technology and Engineering Management Society" },
    ],
    habilidades: ["Next.js", "TypeScript", "Python", "Java", "Docker", "CI/CD", "Community management", "Gestión de proyectos"],
    idiomas: [{ idioma: "Inglés", nivel: "Profesional" }],
    actualizado: "2026-12",
  },
  "faiber-stiven-piedrahita": {
    areas: ["Desarrollo de software", "Datos e IA"],
    resumen:
      "Estudiante de Ingeniería de Sistemas con ganas de aprender y crecer en el mundo de la tecnología. Con una base sólida en programación, busca desarrollar soluciones innovadoras y seguir avanzando en desarrollo de software y resolución de problemas.",
    experiencia: [
      { cargo: "Event Owner, Comité de Comunidad y Alianzas", lugar: "Rama Estudiantil IEEE Icesi", periodo: "2026 – hoy" },
      {
        cargo: "Estudiante voluntario",
        lugar: "World Athletics",
        periodo: "2022",
        detalle: "Logística del evento, horarios de voluntarios, montaje de escenarios y protocolos de seguridad.",
      },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2023 – 2028" }],
    habilidades: ["Scrum", "Metodologías ágiles", "Deep learning"],
    actualizado: "2026-12",
  },
  "natalia-delgado": {
    areas: ["Datos e IA", "Diseño UX/UI"],
    resumen:
      "Estudiante de Ingeniería de Sistemas apasionada por la innovación tecnológica, con ganas de explorar la industria tech, movida por la curiosidad y el aprendizaje activo.",
    experiencia: [
      { cargo: "Tesorera", lugar: "IEEE WIE Icesi", periodo: "Actual" },
      { cargo: "Líder del comité de comunicaciones", lugar: "IEEE WIE Icesi", periodo: "Desde 2025" },
      { cargo: "Practicante de finanzas", lugar: "Universidad Icesi", periodo: "2023 – 2024" },
      { cargo: "Agente de servicio al cliente", lugar: "Alorica", periodo: "2023" },
    ],
    formacion: [
      { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2023 – 2028" },
      { titulo: "Data Analytics", lugar: "Coderhouse", periodo: "2022" },
      { titulo: "UX & UI Design", lugar: "Coderhouse", periodo: "2022" },
    ],
    certificaciones: [{ nombre: "Forward Program", emisor: "McKinsey.org" }],
    habilidades: ["Microsoft Excel", "UX/UI", "Análisis de datos", "Servicio al cliente"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "Profesional completo" },
    ],
    actualizado: "2026-12",
  },
  "juan-diego-balanta-molina": {
    areas: ["Desarrollo de software", "Legal Tech", "Datos e IA"],
    resumen:
      "Desarrollador de software enfocado en Legal Tech: tecnología que acerca la justicia y los servicios legales a las personas. Cree que el mayor potencial del derecho y la ingeniería de sistemas aparece cuando trabajan juntos al servicio de la sociedad. Investiga cómo la IA generativa afecta la forma en que los estudiantes aprenden a programar.",
    experiencia: [
      {
        cargo: "Presidente",
        lugar: "Rama Estudiantil IEEE Icesi",
        periodo: "2026 – hoy",
        detalle: "Lidera la junta directiva, la visión estratégica de la rama y su representación ante IEEE y la universidad. También preside el capítulo IEEE Computer Society.",
      },
      {
        cargo: "IEEE Computer Society SYP TechX Ambassador",
        lugar: "IEEE Computer Society · Students and Young Professionals",
        periodo: "jun. 2026 – hoy",
        detalle: "Seleccionado como embajador de TechX 2026 para representar y promover el programa en Colombia.",
      },
      { cargo: "Líder del AWS Student Builder Group Icesi", lugar: "Amazon Web Services", periodo: "2026 – hoy" },
      {
        cargo: "Software Developer Intern – Quality and Support",
        lugar: "Seed Program, Universidad Icesi",
        periodo: "2026 – hoy",
        detalle: "Equipos Scrum: análisis de requerimientos, pruebas funcionales, corrección de errores, tickets y documentación.",
      },
      {
        cargo: "Monitor académico",
        lugar: "Universidad Icesi",
        periodo: "2024 – 2026",
        detalle: "Algoritmos y Programación I y II, Lógica y Argumentación, Matemáticas Aplicadas I y Álgebra y Funciones.",
      },
      { cargo: "Soporte de sistemas de información – Pruebas Saber 11", lugar: "Icfes (TK Logística)", periodo: "2025" },
      { cargo: "Evaluador de datos para IA (UHRS)", lugar: "Microsoft", periodo: "2022 – 2024" },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2024 – 2028" }],
    proyectos: [
      { nombre: "MiDerecho", detalle: "Herramienta con IA que acerca el acceso a la justicia a comunidades rurales" },
      { nombre: "VIGÍA", detalle: "Plataforma de auditoría adversarial de sistemas de IA con trazabilidad jurídica" },
    ],
    reconocimientos: [
      "1.er lugar – Premio Voluntario Estudiantil Ejemplar 2026, IEEE Sección Colombia",
      "1.er lugar – Hackathon de Innovación Legal LINXCO 2026 (Asociación Cavelier del Derecho)",
      "2.º lugar – Concurso Nacional de Legal Tech \"Germán Cavelier\" 2026",
      "4.º lugar – Hackathon Legal Hurtado Gandini × Universidad Icesi 2026",
      "Matrícula de honor en todos sus semestres en Icesi y beca de honor",
    ],
    certificaciones: [
      { nombre: "Google Analytics Individual Qualification", emisor: "Google" },
      { nombre: "Desarrollo Web: HTML y CSS" },
      { nombre: "JavaScript Interactivo" },
      { nombre: "Fundamentos de Python" },
      { nombre: "Ciberseguridad en el Teletrabajo" },
    ],
    habilidades: ["Legal Tech", "Desarrollo de software", "Java", "Python", "QA y pruebas", "Scrum", "Liderazgo", "Planificación estratégica"],
    actualizado: "2026-12",
  },
  "laura-fernandez-arango": {
    areas: ["Operaciones y procesos", "Datos e IA"],
    resumen:
      "Estudiante de Ingeniería Industrial con formación en optimización de procesos, modelado cuantitativo y gestión de operaciones. Hace parte de un semillero de investigación en astrobiología y modelado computacional. Le interesan la cadena de suministro, la investigación de operaciones y el modelado de datos.",
    experiencia: [
      { cargo: "Vicepresidenta", lugar: "Rama Estudiantil IEEE Icesi", periodo: "2026 – hoy" },
      {
        cargo: "Monitora de Estadística Aplicada I y II, Optimización y Gestión Humana",
        lugar: "Universidad Icesi",
        periodo: "2026 – hoy",
        detalle: "Monitorías académicas y de atracción y selección en gestión humana.",
      },
    ],
    formacion: [{ titulo: "Ingeniería Industrial", lugar: "Universidad Icesi", periodo: "2024 – hoy" }],
    proyectos: [
      { nombre: "Optimización de inventarios", detalle: "Modelos EOQ" },
      { nombre: "Programación de distribución", detalle: "Métodos de Vogel y MODI" },
      { nombre: "Modelado estadístico y visualización de datos", detalle: "Regresión múltiple con Python" },
    ],
    habilidades: ["Optimización", "Investigación de operaciones", "Bases de datos", "Python", "Gestión del talento"],
    actualizado: "2026-12",
  },
  "alejandro-osejo-ochoa": {
    areas: ["Desarrollo de software", "Datos e IA", "Nube y DevOps"],
    resumen:
      "Estudiante de Ingeniería de Sistemas interesado en desarrollo de software, ciencia de datos, inteligencia artificial y arquitectura de sistemas. Le apasiona crear soluciones eficientes, seguras y escalables y aplicar metodologías ágiles. Ha recibido reconocimientos por excelencia académica en varios semestres.",
    experiencia: [
      { cargo: "Secretario", lugar: "Rama Estudiantil IEEE Icesi", periodo: "2026 – hoy" },
      { cargo: "Monitor académico de multimedios", lugar: "Universidad Icesi" },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2022 – 2027" }],
    certificaciones: [{ nombre: "Scrum Foundation" }, { nombre: "Introduction to MongoDB" }, { nombre: "Participación en ORALIA VIII" }],
    habilidades: ["Java", "Python", "Spring Boot", "SQL", "PostgreSQL", "MongoDB", "Google Cloud", "Machine learning"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "Profesional" },
      { idioma: "Portugués", nivel: "Básico" },
    ],
    reconocimientos: ["Reconocimientos por excelencia académica en varios semestres"],
    actualizado: "2026-12",
  },
  "alejandro-londono": {
    areas: ["Desarrollo de software", "Nube y DevOps"],
    resumen:
      "Estudiante de Ingeniería de Sistemas con experiencia diseñando y construyendo aplicaciones web y móviles a la medida, automatización de procesos y prácticas DevOps con tecnologías modernas y escalables.",
    experiencia: [
      { cargo: "Tesorero", lugar: "Rama Estudiantil IEEE Icesi", periodo: "2026 – hoy" },
      { cargo: "DevOps Engineer", lugar: "Enube", periodo: "2026 – hoy" },
      { cargo: "Fundador", lugar: "Armonika", periodo: "2026 – hoy" },
      { cargo: "Software Engineer", lugar: "Mercado y Pagos", periodo: "2024 – hoy" },
      {
        cargo: "Monitor de cursos",
        lugar: "Universidad Icesi",
        periodo: "2022 – 2026",
        detalle:
          "Computación en Internet III, Computación y Estructuras Discretas II, Algoritmos y Programación I, Matemáticas para ingeniería e Introducción a la Ingeniería de Sistemas.",
      },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2022 – 2026" }],
    certificaciones: [{ nombre: "Asistente KCD Colombia", anio: "2025" }],
    habilidades: ["Django", "Express.js", "NestJS", "Next.js", "GraphQL", "Automatización", "DevOps"],
    reconocimientos: ["Cuadro de honor de Icesi en todos los semestres de la carrera"],
    actualizado: "2026-12",
  },
  "valentina-quintero-morales": {
    areas: ["Diseño UX/UI", "Marketing y comunicación"],
    resumen:
      "Estudiante de Diseño Industrial interesada en innovación, mercadeo y desarrollo estratégico de proyectos. Une el pensamiento creativo con la visión estratégica: investiga necesidades, conceptualiza y convierte ideas en soluciones de valor.",
    experiencia: [
      {
        cargo: "Diseñadora UX/UI · Proyecto de grado",
        lugar: "ACH",
        periodo: "2026 – hoy",
        detalle: "Design System AI-ready: diagnóstico, estructuración, estandarización, documentación y validación.",
      },
      {
        cargo: "Monitora académica de maestrías",
        lugar: "Universidad Icesi",
        periodo: "2025 – hoy",
        detalle: "Apoyo a clases híbridas: conexión de estudiantes virtuales, equipos y transmisión de las sesiones.",
      },
      {
        cargo: "Diseñadora de proyecto",
        lugar: "Bivien",
        periodo: "2025",
        detalle: "Propuesta de góndola para Intibon basada en investigación de usuario.",
      },
    ],
    formacion: [{ titulo: "Diseño Industrial", lugar: "Universidad Icesi", periodo: "Grado en 2028" }],
    proyectos: [
      {
        nombre: "Mi Derecho",
        detalle: "Solución para acercar la orientación jurídica a comunidades rurales, con un equipo de Derecho e Ingeniería de Sistemas.",
      },
    ],
    certificaciones: [{ nombre: "Pasaporte Figma Avanzado", emisor: "Universidad Icesi", anio: "2025" }],
    habilidades: ["Figma", "Canva", "Adobe Photoshop", "Adobe Illustrator", "Investigación de usuario", "Propiedad intelectual"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "C1" },
    ],
    reconocimientos: ["Primer lugar, Hackathon de Innovación Legal 2026"],
    actualizado: "2026-12",
  },
  "maria-juliana-marin-shek": {
    areas: ["Desarrollo de software", "Diseño UX/UI"],
    resumen:
      "Estudiante de Ingeniería de Sistemas enfocada en desarrollo web front-end y diseño de interfaces. Empezó su camino en ingeniería electrónica y hoy construye productos web con buenas prácticas, calidad y mantenibilidad. Le gusta liderar, enseñar y aprender en equipo.",
    experiencia: [
      {
        cargo: "WebMaster (Web & Digital Experience Lead)",
        lugar: "Rama Estudiantil IEEE Icesi",
        periodo: "2025 – hoy",
        detalle:
          "Lidera el diseño y desarrollo del sitio oficial de la rama desde cero: arquitectura de información, UX/UI, front-end, rendimiento y accesibilidad.",
      },
    ],
    formacion: [
      { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2023 – 2028" },
      { titulo: "Certified Tech Developer", lugar: "Digital House", periodo: "2021 – 2024" },
      { titulo: "Ingeniería Eléctrica y Electrónica", lugar: "Universidad del Valle", periodo: "2020 – 2023" },
    ],
    proyectos: [{ nombre: "Portafolio de diseño", url: "https://www.behance.net/mariajmarins" }],
    certificaciones: [
      { nombre: "IEEE Computer Society 80th Anniversary – Member" },
      { nombre: "CRUD Operations in MongoDB" },
      { nombre: "Python Essentials 1" },
      { nombre: "Principiante en Programación y Business Agility", emisor: "Oracle Next Education" },
      { nombre: "Inglés B1", emisor: "Michigan Master" },
    ],
    habilidades: ["Astro", "Tailwind CSS", "JavaScript", "Figma", "UI design", "Git", "Python", "Java", "Metodologías ágiles"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "Profesional" },
    ],
    reconocimientos: ["2.º lugar en TADHack Colombia 2021"],
    actualizado: "2026-12",
  },
  "samuel-barona": {
    areas: ["Redes y telecomunicaciones", "Nube y DevOps"],
    resumen:
      "Estudiante de Ingeniería Telemática interesado en telecomunicaciones, redes, nube y DevOps: GPON, FTTH, Ansible, infraestructura como código, Kubernetes, AWS, Azure y GCP.",
    experiencia: [
      { cargo: "Presidente", lugar: "IEEE ComSoc Icesi", periodo: "2026 – hoy" },
      { cargo: "Embajador IEEE Day", lugar: "IEEE", periodo: "2026 – hoy" },
      { cargo: "Estudiante en prácticas", lugar: "Vortexbird", periodo: "2026 – hoy" },
      { cargo: "Estudiante voluntario", lugar: "IEEE", periodo: "2024 – hoy" },
    ],
    formacion: [{ titulo: "Ingeniería Telemática", lugar: "Universidad Icesi", periodo: "2022 – 2027" }],
    certificaciones: [
      { nombre: "AWS Academy Graduate – Cloud Foundations", emisor: "AWS" },
      { nombre: "AWS Academy Graduate – Cloud Architecting", emisor: "AWS" },
      { nombre: "CCNA: Switching, Routing, and Wireless Essentials", emisor: "Cisco" },
      { nombre: "Humanitarian Technology and Technology for Impact", emisor: "IEEE" },
    ],
    habilidades: ["Redes", "Telecomunicaciones", "Ansible", "Kubernetes", "AWS", "Azure", "GCP", "DevOps"],
    actualizado: "2026-12",
  },
  "catalina-aguirre-arroyo": {
    areas: ["Ciencias de la vida", "Datos e IA", "Operaciones y procesos"],
    resumen:
      "Estudiante de Biología que aplica métodos cuantitativos y computacionales para entender sistemas biológicos e industriales, desde la transmisión de enfermedades hasta procesos agrícolas y líneas de producción. Trabaja en la intersección entre biología, ciencia de datos y mejora de procesos.",
    experiencia: [
      { cargo: "Chairperson", lugar: "IEEE WIE Icesi", periodo: "2026 – hoy" },
      { cargo: "Asistente de investigación de pregrado", lugar: "Universidad Icesi", periodo: "2025 – hoy" },
      {
        cargo: "Monitora de Microbiología Industrial y de Biología Celular y Molecular",
        lugar: "Universidad Icesi",
        periodo: "2025 – 2026",
      },
      {
        cargo: "Pasante",
        lugar: "Instituto de Investigación de Recursos Biológicos Alexander von Humboldt",
        periodo: "2026",
        detalle: "Estrategia de los canales de comunicación digital del SiB Colombia.",
      },
      { cargo: "Asistente de investigación de pregrado", lugar: "CIDEIM", periodo: "2025 – 2026" },
    ],
    formacion: [
      {
        titulo: "Biología (concentraciones en Conservación y Biología molecular / Biotecnología)",
        lugar: "Universidad Icesi",
        periodo: "2022 – 2027",
      },
    ],
    certificaciones: [
      { nombre: "Infectious Disease Transmission Models for Decision-Makers" },
      { nombre: "Diagnóstico y manejo clínico del dengue" },
      { nombre: "Foundations of GMP: Data Integrity and Computer System Validation" },
      { nombre: "Tropical Parasitology: Protozoans, Worms, Vectors and Human Diseases" },
      { nombre: "Code in Place", emisor: "PyLatino" },
    ],
    habilidades: ["Bioinformática", "Ciencia de datos", "R", "Python", "SQL", "Machine learning", "Lean Six Sigma", "Metodologías ágiles"],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "Nativo o bilingüe" },
      { idioma: "Francés", nivel: "Básico" },
    ],
    actualizado: "2026-12",
  },
  "manuela-marin-millan": {
    areas: ["Desarrollo de software", "Datos e IA"],
    resumen:
      "Estudiante de sexto semestre de Ingeniería de Sistemas interesada en desarrollo de software, automatización de procesos, inteligencia artificial y transformación digital. Ha desarrollado proyectos de software, bases de datos, desarrollo web y automatización.",
    experiencia: [
      { cargo: "Presidenta", lugar: "IEEE CIS Icesi", periodo: "2026 – hoy" },
      { cargo: "Monitora personalizada de Ingeniería de Sistemas y monitora de Mercadeo", lugar: "Universidad Icesi", periodo: "2025 – hoy" },
    ],
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2024 – 2028" }],
    habilidades: ["Desarrollo de software", "Bases de datos", "Desarrollo web", "Automatización de procesos"],
    reconocimientos: ["Tres veces en el Cuadro de Honor de Icesi", "Beca Empresarial Tatiana María Mejía"],
    actualizado: "2026-12",
  },
};

export function cvOf(slug: string): CV | undefined {
  const cv = cvs[slug];
  if (!cv) return undefined;
  const has =
    cv.resumen ||
    cv.pdf ||
    [cv.formacion, cv.experiencia, cv.proyectos, cv.certificaciones, cv.habilidades, cv.idiomas, cv.reconocimientos].some((l) => l?.length);
  return has ? cv : undefined;
}
