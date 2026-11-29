// Même forme que la future table `categories`. Quatre catégories pour tout le site.
export type Category = {
  id: string;
  slug: "coiffure" | "spa" | "ongles" | "esthetique";
  name: string;
  /** Légende courte (cartes, pages). */
  tagline: string;
  intro: string;
  image: string;
  imagePosition: string;
  picto: string;
};

export const categories: Category[] = [
  {
    id: "cat-coiffure",
    slug: "coiffure",
    name: "Coiffure",
    tagline: "Femme, homme, enfant",
    intro: "Tresses, nattes, tissages, perruques, coupes, soins. La durée dépend de la coiffure : on vous l'annonce avant de commencer. Les mèches peuvent être fournies par le salon, ou vous pouvez apporter les vôtres.",
    image: "/img/photos/retouches/s4-fulani-motif-etoile.jpg",
    imagePosition: "50% 25%",
    picto: "tresse",
  },
  {
    id: "cat-spa",
    slug: "spa",
    name: "Spa",
    tagline: "Massage · soins du corps",
    intro: "Massages, gommages, soins des pieds. Dans une cabine à part.",
    image: "/img/photos/retouches/spa-massage-pieds.jpg",
    imagePosition: "50% 50%",
    picto: "galets",
  },
  {
    id: "cat-ongles",
    slug: "ongles",
    name: "Ongles",
    tagline: "Manucure · pédicure · gel",
    intro: "Manucure, pédicure, gel, french, nail art.",
    image: "/img/photos/retouches/ongles-amande-noir-or.jpg",
    imagePosition: "50% 50%",
    picto: "vernis",
  },
  {
    id: "cat-esthetique",
    slug: "esthetique",
    name: "Esthétique",
    tagline: "Visage · épilation · maquillage",
    intro: "Soins du visage, épilation, sourcils, cils, maquillage. Mise en beauté pour les mariées.",
    image: "/img/photos/salon-cabine-blanche.jpg",
    imagePosition: "30% 50%",
    picto: "miroir",
  },
];
