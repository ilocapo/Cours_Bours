// Questions fréquentes. `ok: false` : réponse à confirmer avec le salon, donc non affichée. Pour la publier, retirer `ok: false`.
export type Qa = { q: string; a: string; ok?: boolean };
export const faq: Qa[] = [
  { q: "Comment réserver ?", a: "Par message privé Instagram, par WhatsApp ou par téléphone au +229 (01) 67 70 35 35. Dites-nous la prestation et le jour qui vous convient." },
  { q: "Faut-il un rendez-vous ?", a: "Nous recevons sur rendez-vous, et selon nos disponibilités si vous passez directement au salon. Écrivez-nous pour réserver votre créneau." },
  { q: "Quels sont vos horaires ?", a: "Fermé le lundi. Du mardi au samedi de 9 h à 20 h, le dimanche à partir de 12 h." },
  { q: "Où se trouve le salon ?", a: "À Fidjrossè, Cotonou, 4e rue, en face de l'église Saint François d'Assise." },
  { q: "Comment puis-je payer ?", a: "Par espèces ou par MTN Mobile Money. Le salon ne prend pas la carte bancaire." },
  { q: "Combien de temps dure une coiffure ?", a: "Cela dépend de la coiffure. On vous donne la durée avant de commencer." },
  { q: "Puis-je apporter mes mèches ?", a: "Oui. Le salon peut aussi les fournir." },
  { q: "Accueillez-vous les enfants ?", a: "Oui, la coiffure est proposée aux femmes, aux hommes et aux enfants." },
  { q: "Quelles prestations proposez-vous ?", a: "Coiffure et tresses, spa et massages, ongles (manucure, pédicure, gel, french), esthétique (soins du visage, épilation, maquillage, mise en beauté)." },
  { q: "Faut-il venir avec les cheveux lavés et démêlés ?", a: "Non, ce n'est pas obligatoire. Si vous n'avez pas eu le temps, nous nous occupons du shampoing, du démêlage et du soin hydratant sur place avant de commencer. Précisez-le à la réservation pour que nous prévoyions le temps nécessaire.", ok: false },
  { q: "Faut-il verser un acompte pour bloquer un rendez-vous ?", a: "Pour les prestations longues (tresses, pose de perruque, mise en beauté mariée), un acompte peut être demandé par Mobile Money pour confirmer votre créneau. Le reste se règle au salon, une fois la prestation terminée.", ok: false },
  { q: "Faites-vous la dépose des anciennes coiffures ou du gel ?", a: "Oui, nous déposons vos anciennes tresses, tissages et perruques, ainsi que le gel et le semi-permanent. Merci de le signaler à la réservation pour ajuster la durée.", ok: false },
];
