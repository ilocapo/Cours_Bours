// Formules à plusieurs prestations, sans prix. `ok: false` : à confirmer avec le salon avant de les afficher.
export type Formule = { t: string; d: string; ok: boolean };
export const formules: Formule[] = [
  { t: "Coiffure et ongles", d: "Profitez du temps de pause d'un soin profond des cheveux pour faire votre manucure ou votre vernis semi-permanent.", ok: false },
  { t: "Spa et beauté des pieds", d: "Un gommage du corps, un massage relaxant en cabine, puis une pédicure.", ok: false },
  { t: "Visage et regard", d: "Un soin du visage, la restructuration des sourcils et un rehaussement de cils.", ok: false },
  { t: "Mariée et événements", d: "Soin des cheveux, coiffure de cérémonie, manucure, pédicure et maquillage, sur mesure.", ok: false },
];
