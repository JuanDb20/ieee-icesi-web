// ============================================
// DATOS DE NAVEGACIÓN — IEEE ICESI
// Los links del navbar viven aquí, separados del markup.
// Cambiar un link = editar solo este archivo.
// ============================================

// Tipamos la forma de cada link para tener autocompletado y evitar errores.
export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "La rama", href: "/estructura" },
  { label: "Comunidad", href: "/community" },
  { label: "Talento", href: "/talento" },
  { label: "Eventos", href: "/events" },
  { label: "Capítulos & Grupos", href: "/chapters" },
  { label: "Premios", href: "/awards" },
  { label: "Contacto", href: "/contact" },
];

// ============================================
// MENÚ PRINCIPAL CON DESPLEGABLES
// ============================================
// Cada grupo es un link directo (href) o un menú con accesos (items).
// Para agregar un acceso directo a cualquier parte del sitio, súmalo a
// `items` del grupo que corresponda (puede ser una página o un #ancla).
// ============================================
export interface NavItem {
  label: string;
  href: string;
  /** Una línea que explica a dónde lleva */
  desc?: string;
  /** Resalta el acceso (punto cian) */
  highlight?: boolean;
}
export interface NavGroup {
  label: string;
  href?: string;
  items?: NavItem[];
  /** Columnas del panel en computador (por defecto 1) */
  cols?: number;
}

export const navGroups: NavGroup[] = [
  { label: "Inicio", href: "/" },
  {
    label: "La rama",
    cols: 2,
    items: [
      { label: "Sobre la rama", href: "/rama", desc: "Qué es IEEE Icesi y quién la dirige" },
      { label: "Estructura", href: "/estructura", desc: "El organigrama completo" },
      { label: "Grupo General", href: "/grupo-general", desc: "La puerta de entrada y sus comités" },
      { label: "Junta directiva", href: "/comites/junta-directiva", desc: "Presidencia, comités y Event Owner" },
      { label: "Salón de Recuerdos", href: "/salon-de-recuerdos", desc: "Todas las juntas desde 2009" },
      { label: "Hall of Fame", href: "/hall-of-fame", desc: "Fundadores y referentes" },
    ],
  },
  {
    label: "Comunidad",
    items: [
      { label: "Miembros", href: "/community", desc: "Busca a cualquier persona de la rama" },
      { label: "Talento IEEE ICESI", href: "/talento", desc: "Hojas de vida para reclutadores", highlight: true },
      { label: "Comunidad y Alianzas", href: "/comites/comunidad-alianzas", desc: "Comité" },
      { label: "Innovación y Desarrollo", href: "/comites/innovacion-desarrollo", desc: "Comité" },
      { label: "Marketing e Identidad", href: "/comites/marketing-identidad", desc: "Comité" },
    ],
  },
  { label: "Talento", href: "/talento" },
  {
    label: "Capítulos",
    cols: 2,
    items: [
      { label: "Todos los capítulos", href: "/chapters", desc: "Capítulos técnicos y grupos de afinidad" },
      { label: "Computer Society", href: "/chapters/cs", desc: "CS" },
      { label: "Communications Society", href: "/chapters/comsoc", desc: "ComSoc" },
      { label: "Computational Intelligence Society", href: "/chapters/cis", desc: "CIS" },
      { label: "Women in Engineering", href: "/chapters/wie", desc: "WIE" },
      { label: "Power & Energy Society", href: "/chapters/pes", desc: "PES · en apertura" },
      { label: "Aerospace and Electronic Systems Society", href: "/chapters/aes", desc: "AESS · en apertura" },
    ],
  },
  {
    label: "Actividad",
    items: [
      { label: "Eventos", href: "/events", desc: "Próximos y pasados" },
      { label: "Premios", href: "/awards", desc: "Reconocimientos de la rama" },
    ],
  },
  { label: "Contacto", href: "/contact" },
];
