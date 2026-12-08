// src/data/chapterInstagram.ts
// Instagram de cada capítulo / grupo de afinidad: cuenta, últimos 3 posts
// y un video (reel) destacado. Se muestran con el embed oficial de Instagram
// en la página del capítulo (/chapters/<slug>).
//
// Para actualizar: abre el perfil, copia el enlace de cada post
// (… → Copiar enlace) y pégalo aquí, el más reciente primero.
// Si un capítulo no tiene cuenta, no lo agregues: la sección no aparece.

export interface ChapterInstagram {
  handle: string; // sin @
  posts: string[]; // hasta 3 enlaces de posts
  video?: string; // enlace de un reel
}

const ig = (path: string) => `https://www.instagram.com/${path}/`;

export const chapterInstagram: Record<string, ChapterInstagram> = {
  wie: {
    handle: "wie.icesi",
    posts: [ig("p/Dgk_0Fzmg15"), ig("p/Dgkyh37mkBG"), ig("p/Df2xT_hGoim")],
    video: ig("reel/DggE9IqS9kF"),
  },
};
