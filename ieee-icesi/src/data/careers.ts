// src/data/careers.ts
// Carreras que conviven en la rama. Se muestran en la sección
// "Una rama, muchas carreras" de la página de inicio.
// Si en team.ts una persona tiene `career`, se cuenta en su carrera
// (se compara por las palabras de `match`).
import { team } from "./team";

export interface Career {
  name: string;
  /** Qué aporta a la rama, en una línea */
  note: string;
  match: string[];
}

export const careers: Career[] = [
  { name: "Ingeniería de Sistemas", note: "Software, datos y la tecnología detrás de cada proyecto.", match: ["sistemas", "software"] },
  { name: "Ingeniería Industrial", note: "Procesos, logística y la gestión que hace que todo salga a tiempo.", match: ["industrial"] },
  { name: "Ingeniería Telemática", note: "Redes, telecomunicaciones y la conectividad que une todo.", match: ["telemat"] },
  { name: "Energías Inteligentes", note: "Energía, sostenibilidad y las redes del futuro.", match: ["energ"] },
  { name: "Biología", note: "La ciencia de la vida: bioingeniería, ambiente y tecnología con propósito.", match: ["biolog"] },
  { name: "Comunicación", note: "Las historias, los contenidos y la voz de la rama.", match: ["comunicaci"] },
  { name: "Mercadeo", note: "La marca, la difusión y las alianzas que nos acercan a más gente.", match: ["mercadeo", "marketing"] },
];

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Personas de cada carrera según el campo `career` de team.ts. */
export function peopleIn(c: Career) {
  return team.filter((p) => p.career && c.match.some((m) => norm(p.career!).includes(norm(m))));
}
