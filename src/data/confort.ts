import { site } from "./site";

// Ce que la cliente trouve au salon. `ok: false` : pas encore confirmé par le salon, donc pas affiché.
// Pour publier une ligne, mettre `ok: true` (aucune autre modification).
export type Confort = { t: string; d: string; ok: boolean };
export const confort: Confort[] = [
  { t: "Une cabine pour le spa", d: "Vos massages et soins du corps se font dans une cabine à part.", ok: true },
  { t: "Les mèches, au choix", d: "Le salon peut les fournir. Vous pouvez aussi apporter les vôtres.", ok: true },
  { t: "Avec ou sans rendez-vous", d: "Nous recevons sur rendez-vous, et selon nos disponibilités si vous passez directement.", ok: true },
  { t: "Facile à trouver", d: "4e rue, en face de l'église Saint François d'Assise, à Fidjrossè.", ok: true },
  { t: "Paiement sur place", d: `${site.payments.join(" ou ")}.`, ok: true },
  { t: "Un salon climatisé", d: "Installez-vous au frais, même pour les coiffures de plusieurs heures.", ok: false },
  { t: "Wi-Fi et boisson", d: "Wi-Fi gratuit, et un café, un thé ou de l'eau à votre arrivée.", ok: false },
  { t: "Stationnement", d: "Possibilité de se garer devant le salon.", ok: false },
];
