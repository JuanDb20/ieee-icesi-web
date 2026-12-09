// src/data/careers.ts
// La diversidad de la rama: carreras agrupadas por facultad de Icesi.
// Se muestra en "Una rama, muchas carreras" (inicio y /rama).
// La lista NO es cerrada: si llega alguien de otra carrera, agrégala en su
// facultad (y la facultad, si es nueva). Nombres como los usa Icesi.
// Si en team.ts una persona tiene `career`, se cuenta en su carrera
// (se compara por las palabras de `match`).
import { team } from "./team";

export interface Career {
  name: string;
  match: string[];
}
export interface Faculty {
  name: string;
  /** Qué aporta esta facultad a la rama, en una línea */
  note: string;
  careers: Career[];
}

export const faculties: Faculty[] = [
  {
    name: "Facultad Barberi de Ingeniería, Diseño y Ciencias Aplicadas",
    note: "La base técnica y científica: software, redes, procesos, energía y las ciencias de la vida.",
    careers: [
      { name: "Ingeniería de Sistemas", match: ["sistemas", "software"] },
      { name: "Ingeniería Industrial", match: ["industrial"] },
      { name: "Ingeniería Telemática", match: ["telemat"] },
      { name: "Ingeniería en Energía Inteligente", match: ["energ"] },
      { name: "Ingeniería Bioquímica", match: ["bioquim"] },
      { name: "Química Farmacéutica", match: ["farmac"] },
      { name: "Biología", match: ["biolog"] },
    ],
  },
  {
    name: "Facultad de Negocios y Economía Isaac Gilinski",
    note: "La marca, la difusión y las alianzas que nos acercan a más gente.",
    careers: [{ name: "Mercadeo", match: ["mercadeo", "marketing"] }],
  },
  {
    name: "Facultad de Ciencias Humanas",
    note: "Las historias, los contenidos y la voz de la rama.",
    careers: [{ name: "Comunicación", match: ["comunicaci"] }],
  },
];

/** Todas las carreras, sin importar la facultad. */
export const careers: Career[] = faculties.flatMap((f) => f.careers);

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Personas de cada carrera según el campo `career` de team.ts. */
export function peopleIn(c: Career) {
  return team.filter((p) => p.career && c.match.some((m) => norm(p.career!).includes(norm(m))));
}
