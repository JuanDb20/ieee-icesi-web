// src/data/icesiLogos.ts
// Logos oficiales de cada capítulo/grupo EN Icesi ("Universidad Icesi · IEEE
// Student Branch | <sociedad>"). Dos versiones: color (fondo claro) y blanco
// (modo oscuro). Originales en el OneDrive de la rama → "Logos IEEE ICESI".
import pesColor from "../assets/brand/icesi/pes-color.png";
import pesBlanco from "../assets/brand/icesi/pes-blanco.png";
import comsocColor from "../assets/brand/icesi/comsoc-color.png";
import comsocBlanco from "../assets/brand/icesi/comsoc-blanco.png";
import csColor from "../assets/brand/icesi/cs-color.png";
import csBlanco from "../assets/brand/icesi/cs-blanco.png";
import cisColor from "../assets/brand/icesi/cis-color.png";
import cisBlanco from "../assets/brand/icesi/cis-blanco.png";
import aesColor from "../assets/brand/icesi/aes-color.png";
import aesBlanco from "../assets/brand/icesi/aes-blanco.png";
import wieColor from "../assets/brand/icesi/wie-color.png";
import wieBlanco from "../assets/brand/icesi/wie-blanco.png";
import branchColor from "../assets/brand/logoColor.svg";
import branchBlanco from "../assets/brand/logoWhite.svg";
import ggBlack from "../assets/brand/grupoGeneralBlack.svg";
import ggWhite from "../assets/brand/grupoGeneralWhite.svg";

export interface ThemedLogo {
  color: ImageMetadata;
  blanco: ImageMetadata;
}

export const branchLogo: ThemedLogo = { color: branchColor, blanco: branchBlanco };
/** Logo del Grupo General: el de la rama en negro con "Grupo General" debajo. */
export const generalLogo: ThemedLogo = { color: ggBlack, blanco: ggWhite };

export const icesiLogos: Record<string, ThemedLogo> = {
  pes: { color: pesColor, blanco: pesBlanco },
  comsoc: { color: comsocColor, blanco: comsocBlanco },
  cs: { color: csColor, blanco: csBlanco },
  cis: { color: cisColor, blanco: cisBlanco },
  aes: { color: aesColor, blanco: aesBlanco },
  wie: { color: wieColor, blanco: wieBlanco },
};
