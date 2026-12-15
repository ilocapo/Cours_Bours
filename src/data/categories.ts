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
    intro: "Spécialistes des cheveux crépus, frisés et défrisés. Nous prenons soin de vos cheveux naturels avec douceur (soins profonds, tresses sans douleur, coupes) et posons vos tissages et perruques avec des finitions nettes. Apportez vos mèches ou choisissez parmi notre sélection sur place.",
    image: "/img/photos/retouches/s4-fulani-motif-etoile.jpg",
    imagePosition: "50% 25%",
    picto: "tresse",
  },
  {
    id: "cat-spa",
    slug: "spa",
    name: "Spa",
    tagline: "Massage · soins du corps",
    intro: "Offrez-vous une vraie pause au calme. Nos soins corps et massages se déroulent en cabine privée pour relâcher toutes les tensions, hydrater votre peau en profondeur et repartir légères.",
    image: "/img/photos/retouches/spa-massage-pieds.jpg",
    imagePosition: "50% 50%",
    picto: "galets",
  },
  {
    id: "cat-ongles",
    slug: "ongles",
    name: "Ongles",
    tagline: "Manucure · pédicure · gel",
    intro: "Des mains et des pieds impeccables jusqu'au bout des ongles. Soins complets des cuticules, pose de gel solide, semi-permanent longue tenue et créations nail art sur mesure.",
    image: "/img/photos/retouches/ongles-amande-noir-or.jpg",
    imagePosition: "50% 50%",
    picto: "vernis",
  },
  {
    id: "cat-esthetique",
    slug: "esthetique",
    name: "Esthétique",
    tagline: "Visage · épilation · maquillage",
    intro: "Des soins du visage ciblés pour raviver l'éclat des peaux noires et métissées, des épilations tout en douceur et des mises en beauté lumineuses pour votre quotidien ou vos grands événements.",
    image: "/img/photos/salon-cabine-blanche.jpg",
    imagePosition: "30% 50%",
    picto: "miroir",
  },
];
