// ============================================
// SALÓN DE RECUERDOS DE DIRECTIVOS — IEEE ICESI
// ============================================
// Todas las juntas directivas de la rama (presidente, vicepresidente,
// secretario, tesorero y webmaster) y los consejeros, periodo por periodo.
// Se muestra en /salon-de-recuerdos.
//
// A diferencia de team.ts (el equipo de HOY), esto es historia: cuando
// cambie la junta, NO se borra nada; se agrega un periodo nuevo arriba.
//
// CÓMO AGREGAR UN PERIODO:
//   { period: "2025", officers: [{ role: "Presidente", name: "..." }, ...],
//     counselors: [{ role: "Consejero", name: "..." }] }
//   Si la persona sigue en team.ts, escribe su nombre igual que allá:
//   así se usa su foto y se enlaza su perfil. Si ya no está, puedes poner
//   su foto en src/assets/history/ e importarla en `photo`.
//
// FUENTE DE VERDAD: el historial de vTools Officer Reporting (Officer Logs).
// Si LinkedIn u otra fuente dice otra cosa, manda vTools.
// ============================================
import type { ImageMetadata } from "astro";
import marianaPhoto from "../assets/images/hall-of-fame/mariana-agudelo-salazar.jpg";
import sebastianPhoto from "../assets/history/juan-sebastian-diaz-sanchez.jpg";
import geoffreyPhoto from "../assets/history/geoffrey-pasaje-vidal.jpg";
import ronyPhoto from "../assets/history/rony-ordonez.jpg";
import juanJosePhoto from "../assets/history/juan-jose-diaz-parra.jpg";
import christianPhoto from "../assets/history/christian-felipe-lopez-cleves.jpg";
import anaPhoto from "../assets/history/ana-maria-munoz.jpg";
import sergioPhoto from "../assets/history/sergio-florez-sanabria.jpg";
import isabellaOcampoPhoto from "../assets/history/isabella-ocampo-soto.jpg";
import alexanderPhoto from "../assets/history/alexander-sanchez.jpg";
import camiloPhoto from "../assets/history/camilo-campaz-jimenez.jpg";
import cuellarPhoto from "../assets/history/juan-carlos-cuellar-quinonez.jpg";
import nataliaGPhoto from "../assets/history/natalia-isabel-gonzalez-murillo.jpg";
import albertoPhoto from "../assets/history/alberto-alvarez-herrera.jpg";
import jessicaPhoto from "../assets/history/jessica-alejandra-sanchez-melo.jpg";
import alejandraPhoto from "../assets/history/alejandra-ramos-velez.jpg";
import jorgePhoto from "../assets/history/jorge-andres-moreno-mera.jpg";
import julianaZPhoto from "../assets/history/juliana-zuniga-osorio.jpg";
import williamPhoto from "../assets/history/william-nauffal-vargas.jpg";
import pachonPhoto from "../assets/history/alvaro-pachon.jpg";
import jesusPhoto from "../assets/history/jesus-antonio-molina-romero.jpg";
import luisaPhoto from "../assets/history/luisa-maria-vivas.jpg";
import diegoPhoto from "../assets/history/diego-londono-delgado.jpg";
import julianPhoto from "../assets/history/julian-alvarez.jpg";
import vanessaPhoto from "../assets/history/vanessa-sanchez-morales.jpg";
const JUANJO = { name: "Juan José Díaz Parra", photo: juanJosePhoto, href: "https://www.linkedin.com/in/juan-josediaz-parra/" };
const CHRISTIAN = { name: "Christian Felipe López Cleves", photo: christianPhoto, href: "https://www.linkedin.com/in/christianfelipe-lopez-cleves/" };
const ANA = { name: "Ana María Muñoz", photo: anaPhoto, href: "https://www.linkedin.com/in/anamvgd/" };
const ALEXANDER = { name: "Alexander Sánchez", photo: alexanderPhoto, href: "https://www.linkedin.com/in/alexandersanchezjr/" };
const CUELLAR = { name: "Juan Carlos Cuéllar Quiñónez", photo: cuellarPhoto, href: "https://www.linkedin.com/in/juan-carloscuellar-qui%C3%B1onez-2551911a6/" };
const VANESSA = { name: "Vanessa Sánchez Morales", photo: vanessaPhoto, href: "https://www.linkedin.com/in/vanessa-s%C3%A1nchez-morales/" };

export interface HistorySeat {
  role: string;
  name: string;
  photo?: ImageMetadata;
  /** Desde cuándo, si no fue todo el periodo (ej. "desde nov. de 2025"). */
  note?: string;
  /** Enlace externo (LinkedIn) para quien ya no está en la rama */
  href?: string;
}

export interface TermUnit {
  /** Nombre que se muestra (ej. "Computer Society") */
  name: string;
  /** slug del capítulo (chapters.ts) o del comité, para enlazar su página */
  href?: string;
  officers: HistorySeat[];
  counselors?: HistorySeat[];
}

export interface Term {
  period: string;
  officers: HistorySeat[];
  counselors: HistorySeat[];
  /** Juntas del Grupo General, capítulos y grupos de afinidad en ese periodo */
  units?: TermUnit[];
}

export const terms: Term[] = [
  {
    period: "2026",
    officers: [
      { role: "Presidente", name: "Juan Diego Balanta Molina" },
      { role: "Vicepresidenta", name: "Laura Fernández Arango" },
      { role: "Secretario", name: "Alejandro Osejo Ochoa" },
      { role: "Tesorero", name: "Alejandro Londoño" },
      { role: "WebMaster", name: "Maria Juliana Marin Shek" },
    ],
    counselors: [{ role: "Consejero", name: "José Luis Jurado Muñoz" }],
    units: [
      {
        name: "Computer Society",
        href: "/chapters/cs",
        officers: [
          { role: "Presidente", name: "Juan Diego Balanta Molina" },
          { role: "WebMaster", name: "Maria Juliana Marin Shek" },
        ],
        counselors: [{ role: "Asesor", name: "Juan Felipe Aranguren" }],
      },
      {
        name: "Communications Society",
        href: "/chapters/comsoc",
        officers: [
          { role: "Presidente", name: "Samuel Barona" },
          { role: "Vicepresidenta", name: "Maria Juliana Marin Shek" },
        ],
        counselors: [{ role: "Asesor", name: "Andrés Navarro Cadavid" }],
      },
      {
        name: "Computational Intelligence Society",
        href: "/chapters/cis",
        officers: [
          { role: "Presidenta", name: "Manuela Marín Millán" },
          { role: "Vicepresidente", name: "Juan Manuel Casanova", note: "desde mar. 2026" },
          { role: "Secretario", name: "Andrés Felipe Rivas Ospina", note: "desde mar. 2026" },
          { role: "Tesorero", name: "Fredy Alejandro Cifuentes Pérez", note: "desde abr. 2026" },
        ],
        counselors: [{ role: "Asesor", name: "Milton Orlando Sarria-Paja" }],
      },
      {
        name: "Power & Energy Society",
        href: "/chapters/pes",
        officers: [{ role: "Presidenta", name: "Sara Sofía Bedoya" }],
      },
      {
        name: "Women in Engineering",
        href: "/chapters/wie",
        officers: [
          { role: "Presidenta", name: "Catalina Aguirre Arroyo" },
          { role: "Vicepresidenta", name: "Diana Isabella Ramírez Caracas", note: "desde jul. 2026" },
          { role: "Tesorera", name: "Natalia Delgado" },
          { role: "WebMaster", name: "Maria Juliana Marin Shek" },
        ],
        counselors: [{ role: "Asesora", name: "Ángela Villota Gómez" }],
      },
    ],
  },
  {
    period: "2025",
    officers: [
      {
        role: "Presidente",
        name: "Juan Sebastián Díaz Sánchez",
        photo: sebastianPhoto,
        href: "https://www.linkedin.com/in/sebastiandiaz-sanchez/",
      },
      {
        role: "Vicepresidente",
        name: "Geoffrey Pasaje Vidal",
        photo: geoffreyPhoto,
        href: "https://www.linkedin.com/in/geoffreypasaje-data-engineersoftware-engineer/",
      },
      { role: "Secretaria", ...VANESSA, note: "ene. – ago. 2025" },
      { role: "Secretario", name: "Juan Diego Balanta Molina", note: "desde nov. 2025" },
      { role: "Tesorero", ...JUANJO, note: "ene. – jul. 2025" },
      { role: "Tesorera", name: "Sara Lucía Díaz Puerta", note: "desde jun. 2025" },
      {
        role: "Webmaster",
        name: "Rony Ordoñez",
        photo: ronyPhoto,
        note: "ene. – ago. 2025",
        href: "https://www.linkedin.com/in/ronyoz/",
      },
    ],
    counselors: [
      { role: "Consejera", name: "Ángela Villota Gómez", note: "ene. – sept. 2025" },
      { role: "Consejero", name: "José Luis Jurado Muñoz", note: "desde nov. 2025" },
    ],
    units: [
      {
        name: "Communications Society",
        href: "/chapters/comsoc",
        officers: [{ role: "Presidente", name: "Sergio Flórez Sanabria", photo: sergioPhoto, href: "https://www.linkedin.com/in/sergioflorez-3aa627321/" }, { role: "Vicepresidenta", name: "Sara Lucía Díaz Puerta" }, { role: "Tesorero", name: "Felipe Rojas Prado" }, { role: "Secretaria", name: "Isabella Ocampo Soto", photo: isabellaOcampoPhoto, href: "https://www.linkedin.com/in/isabellaocampo-soto-63841229b/" }],
        counselors: [{ role: "Asesor", name: "Andrés Navarro Cadavid" }],
      },
      {
        name: "Women in Engineering",
        href: "/chapters/wie",
        officers: [
          { role: "Presidenta", name: "Mariana Agudelo Salazar", photo: marianaPhoto, href: "https://www.linkedin.com/in/marianaagudelos/" },
          { role: "Secretaria", ...VANESSA },
        ],
        counselors: [{ role: "Asesora", name: "Ángela Villota Gómez", note: "desde feb. 2025" }],
      },
    ],
  },
  {
    period: "2023–2024",
    officers: [
      {
        role: "Presidenta",
        name: "Mariana Agudelo Salazar",
        photo: marianaPhoto,
        note: "jul. 2023 – dic. 2024",
        href: "https://www.linkedin.com/in/marianaagudelos/",
      },
      { role: "Vicepresidenta", ...VANESSA },
      {
        role: "Secretario",
        name: "Juan Sebastián Díaz Sánchez",
        photo: sebastianPhoto,
        note: "desde oct. 2024",
        href: "https://www.linkedin.com/in/sebastiandiaz-sanchez/",
      },
      { role: "Tesorero", ...JUANJO, note: "desde sept. 2024" },
    ],
    counselors: [{ role: "Consejera", name: "Ángela Villota Gómez" }],
    units: [
      {
        name: "Communications Society",
        href: "/chapters/comsoc",
        officers: [],
        counselors: [{ role: "Asesor", name: "Andrés Navarro Cadavid", note: "desde oct. 2024" }],
      },
    ],
  },
  {
    period: "2022–2023",
    officers: [
      { role: "Presidente", ...ALEXANDER },
      { role: "Vicepresidente", name: "Camilo Campaz Jiménez", photo: camiloPhoto, href: "https://www.linkedin.com/in/camilocampaz-jimenez/" },
      { role: "Secretaria", name: "Keren López Córdoba", note: "desde oct. 2022" },
      { role: "Tesorero", name: "Juan García Aristizábal" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR, note: "hasta ago. 2022" },
      { role: "Consejera", name: "Ángela Villota Gómez", note: "desde ago. 2022" },
    ],
  },
  {
    period: "2021–2022",
    officers: [
      { role: "Presidenta", name: "Natalia Isabel González Murillo", photo: nataliaGPhoto, href: "https://www.linkedin.com/in/natalia-isagonzalez/" },
      { role: "Vicepresidente", ...ALEXANDER },
      { role: "Secretario", name: "Juan García Aristizábal" },
      { role: "Tesorera", ...ANA },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR },
    ],
  },
  {
    period: "2020–2021",
    officers: [
      { role: "Presidenta", ...ANA },
      { role: "Vicepresidente", ...CHRISTIAN, note: "hasta ene. 2021" },
      { role: "Secretario", name: "Alberto Álvarez Herrera", photo: albertoPhoto, href: "https://www.linkedin.com/in/albertoalvarez-herrera/" },
      { role: "Tesorera", name: "Jessica Alejandra Sánchez Melo", photo: jessicaPhoto, href: "https://www.linkedin.com/in/alejandrasanchz/" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR },
    ],
  },
  {
    period: "2019–2020",
    officers: [
      { role: "Presidenta", name: "Alejandra Ramos Vélez", photo: alejandraPhoto, href: "https://www.linkedin.com/in/alejandraramos-velez/" },
      { role: "Vicepresidente", ...CHRISTIAN, note: "desde ene. 2020" },
      { role: "Secretaria", ...ANA },
      { role: "Tesorera", name: "Jessica Alejandra Sánchez Melo", photo: jessicaPhoto, href: "https://www.linkedin.com/in/alejandrasanchz/" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR },
    ],
  },
  {
    period: "2017–2018",
    officers: [
      { role: "Presidente", name: "Jorge Andrés Moreno Mera", photo: jorgePhoto, href: "https://www.linkedin.com/in/jorgeandres-moreno-mera-86b074161/", note: "mar. 2017 – jul. 2018" },
      { role: "Tesorera", name: "Juliana Zúñiga Osorio", photo: julianaZPhoto, href: "https://www.linkedin.com/in/julianazuniga/" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR },
    ],
    units: [
      {
        name: "Communications Society",
        href: "/chapters/comsoc",
        officers: [{ role: "Presidente", name: "William Nauffal Vargas", photo: williamPhoto, href: "https://www.linkedin.com/in/nauffalwilliam/", note: "hasta jun. 2018" }],
        counselors: [{ role: "Asesor", name: "Álvaro Pachón", photo: pachonPhoto, href: "https://www.linkedin.com/in/%C3%A1lvaropach%C3%B3n-9a14b248/", note: "hasta jun. 2018" }],
      },
    ],
  },
  {
    period: "2016–2017",
    officers: [
      { role: "Presidente", name: "Jesús Antonio Molina Romero", photo: jesusPhoto, href: "https://www.linkedin.com/in/jesusantoniomolina/", note: "feb. 2016 – mar. 2017" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR },
    ],
    units: [
      {
        name: "Women in Engineering",
        href: "/chapters/wie",
        officers: [],
        counselors: [{ role: "Asesora", name: "Norha M. Villegas", note: "hasta ene. 2017" }],
      },
      {
        name: "Communications Society",
        href: "/chapters/comsoc",
        officers: [{ role: "Presidente", name: "William Nauffal Vargas", photo: williamPhoto, href: "https://www.linkedin.com/in/nauffalwilliam/", note: "desde jun. 2016" }],
        counselors: [{ role: "Asesor", name: "Álvaro Pachón", photo: pachonPhoto, href: "https://www.linkedin.com/in/%C3%A1lvaropach%C3%B3n-9a14b248/" }],
      },
    ],
  },
  {
    period: "2015–2016",
    officers: [
      { role: "Presidenta", name: "Luisa María Vivas", photo: luisaPhoto, href: "https://www.linkedin.com/in/luisavivasmayor/", note: "dic. 2015 – feb. 2016" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR },
    ],
    units: [
      {
        name: "Women in Engineering",
        href: "/chapters/wie",
        officers: [],
        counselors: [{ role: "Asesora", name: "Norha M. Villegas" }],
      },
      {
        name: "Communications Society",
        href: "/chapters/comsoc",
        officers: [{ role: "Presidente", name: "Diego Londoño Delgado", photo: diegoPhoto, href: "https://www.linkedin.com/in/diegolondel/", note: "hasta may. 2016" }],
        counselors: [{ role: "Asesor", name: "Álvaro Pachón", photo: pachonPhoto, href: "https://www.linkedin.com/in/%C3%A1lvaropach%C3%B3n-9a14b248/" }],
      },
    ],
  },
  {
    period: "2014–2015",
    officers: [
      { role: "Presidente", name: "Alejandro Mazuera", note: "ene. 2014 – nov. 2015" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR },
    ],
    units: [
      {
        name: "Women in Engineering",
        href: "/chapters/wie",
        officers: [],
        counselors: [{ role: "Asesora", name: "Norha M. Villegas", note: "desde ene. 2015" }],
      },
      {
        name: "Communications Society",
        href: "/chapters/comsoc",
        officers: [{ role: "Presidente", name: "Diego Londoño Delgado", photo: diegoPhoto, href: "https://www.linkedin.com/in/diegolondel/", note: "desde dic. 2014" }],
        counselors: [{ role: "Asesor", name: "Álvaro Pachón", photo: pachonPhoto, href: "https://www.linkedin.com/in/%C3%A1lvaropach%C3%B3n-9a14b248/", note: "desde dic. 2014" }],
      },
    ],
  },
  {
    period: "2013–2014",
    officers: [
      { role: "Presidente", name: "Andrés Ramos", note: "ene. 2013 – feb. 2014" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR },
    ],
  },
  {
    period: "2012–2013",
    officers: [
      { role: "Presidente", name: "Julián Álvarez", photo: julianPhoto, href: "https://www.linkedin.com/in/julian-alvarez/", note: "may. 2012 – ene. 2013" },
    ],
    counselors: [
      { role: "Consejero", ...CUELLAR, note: "desde may. 2012" },
    ],
  },
  {
    period: "2009–2012",
    officers: [
      { role: "Presidenta", name: "Ángela García", note: "nov. 2009 – may. 2012" },
    ],
    counselors: [
      { role: "Consejero", name: "Andrés Navarro Cadavid", note: "feb. 2009 – may. 2012" },
    ],
  },
];

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();

/** Cargos directivos que ha tenido una persona, del más reciente al más antiguo. */
export function directivesOf(name: string): { role: string; period: string }[] {
  return terms.flatMap((t) => [
    ...[...t.officers, ...t.counselors]
      .filter((s) => norm(s.name) === norm(name))
      .map((s) => ({ role: s.role, period: t.period })),
    ...(t.units ?? []).flatMap((u) =>
      [...u.officers, ...(u.counselors ?? [])]
        .filter((s) => norm(s.name) === norm(name))
        .map((s) => ({ role: `${s.role} · ${u.name}`, period: t.period })),
    ),
  ]);
}
