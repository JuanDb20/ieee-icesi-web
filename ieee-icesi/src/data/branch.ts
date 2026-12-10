// ============================================
// CIFRAS DE LA RAMA — IEEE ICESI
// ============================================
// Una sola fuente para los números que salen en el inicio, en
// /chapters y en cada capítulo. Si cambian, se editan AQUÍ.
//
// De dónde salen:
//   - Miembros IEEE y membresías por sociedad: IEEE OU Analytics
//     (tblanalytics.ieee.org), Región 9 · Sección Colombia · Icesi,
//     estado "Active". Es información confidencial de IEEE: aquí solo
//     van TOTALES, nunca nombres, correos ni números de membresía.
//   - Voluntarios: miembros IEEE + estudiantes sin membresía (junta).
//   - Crecimiento en redes: métricas de Instagram/LinkedIn de la rama.
//
// "Miembros IEEE" y "voluntarios" NO son lo mismo:
//   miembro IEEE = paga la membresía internacional;
//   voluntario  = participa en la rama, tenga o no membresía.
// ============================================

export const BRANCH = {
  /** Fecha del último corte de las cifras (AAAA-MM-DD). */
  asOf: "2026-12-08",

  /** Miembros IEEE activos de la rama (49 Student + 1 Graduate Student). */
  ieeeMembers: 50,

  /** Voluntarios en total, con y sin membresía IEEE. */
  volunteers: 80,

  /**
   * Miembros de la rama que pertenecen a cada sociedad IEEE.
   * Clave = slug del capítulo en chapters.ts.
   */
  societyMembers: {
    cis: 18,
    wie: 17,
    cs: 13,
    comsoc: 12,
    pes: 12,
    aes: 2,
  } as Record<string, number>,

  /**
   * Ciudades fuera de Cali donde la rama ha estado representada (congresos,
   * reuniones nacionales, premiaciones). Se suman a las que salen de events.ts.
   */
  citiesRepresented: ["Rionegro", "Guadalajara", "Bogotá", "Medellín", "Barranquilla", "Bucaramanga"],

  /** Crecimiento en redes (un año, mismo periodo). */
  social: {
    followersBefore: 700,
    followersNow: 1200,
    monthlyViewsBefore: 14000,
    monthlyViewsNow: 66000,
  },
} as const;
