import Arch from "@/components/Arch";
import Band from "@/components/Band";
import BookingButton from "@/components/BookingButton";
import CategorySlider from "@/components/CategorySlider";
import Chrome from "@/components/Chrome";
import Contact from "@/components/Contact";
import Confort from "@/components/Confort";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Formules from "@/components/Formules";
import Link from "next/link";
import GalleryMore from "@/components/GalleryMore";
import Pastille from "@/components/Pastille";
import Quotes from "@/components/Quotes";
import Title from "@/components/Title";
import Trait from "@/components/Trait";
import { categories } from "@/data/categories";
import { retouches } from "@/data/photos";
import { salonVideo, videos } from "@/data/videos";
import { site } from "@/data/site";

const sizesGal = "(min-width: 768px) 25vw, 44vw";

export default function Home() {
  return (
    <>
      {/* 1. Ouverture : titre en haut ; photo à gauche, carte prune à droite avec le bouton dedans */}
      <section className="hero sec--iv" id="accueil">
        <div className="wrap hero__in">
          <div className="hero__head">
            <Title as="h1" className="hero__title" initial lines={["Prenez soin de vous,", "de la tête aux pieds."]} />
            <Trait name="souligne" tone="prune" className="hero__trait" />
          </div>

          <Arch className="hero__arch" priority parallax={false} ratio="3 / 4.4" src={retouches.bohoDosLogo.src} alt={retouches.bohoDosLogo.alt} position={retouches.bohoDosLogo.position} sizes="(min-width: 1024px) 42vw, 40vw" />

          <div className="hero__card" id="concept">
            <Title accent={1} className="hero__card-title" lines={["ZST Beauty", "Center."]} />
            <p data-fade>
              Votre salon de beauté complet au cœur de Fidjrossè.
            </p>
            <div className="hero__pictos" data-fade>
              {categories.map((c) => <Pastille key={c.id} name={c.picto} tone="ivoire" />)}
            </div>
            <div className="hero__cta" data-fade><BookingButton variant="ivoire" size="sm">Réserver</BookingButton></div>
          </div>
        </div>
      </section>

      {/* 2. Le salon : un plan de la vidéo, voile sur le côté gauche */}
      <section className="sec sec--prune" id="salon">
        <div className="wrap">
          <Band tone="prune" size="lg" video={salonVideo}>
            <Title lines={["Un salon,", "quatre métiers."]} />
            <p>Une équipe passionnée qui prend le temps de chouchouter vos cheveux, votre peau et vos ongles. Nous recevons sur rendez-vous (et selon nos disponibilités si vous passez directement au salon).</p>
          </Band>
          <Confort />
        </div>
      </section>

      {/* 3. Galerie : vidéo, photo, photo, vidéo */}
      <section className="sec sec--iv work" id="travail">
        <div className="wrap">
          <Title lines={["Nos réalisations", "en images."]} />
          <div className="work__grid work__grid--even">
            <Arch frame="pleine" src={retouches.nattesCourbes.src} alt={retouches.nattesCourbes.alt} position={retouches.nattesCourbes.position} ratio="3 / 4" sizes={sizesGal} />
            <Arch frame="pleine" video={videos[0]} src="" alt="" ratio="3 / 4" parallax={false} />
            <Arch frame="pleine" video={videos[1]} src="" alt="" ratio="3 / 4" parallax={false} />
            <Arch frame="pleine" src={retouches.nattesBoucles.src} alt={retouches.nattesBoucles.alt} position={retouches.nattesBoucles.position} ratio="3 / 4" sizes={sizesGal} />
          </div>
          <div className="more more--split">
            <a className="lb link-line" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">Voir sur Instagram</a>
            <GalleryMore />
          </div>
        </div>
      </section>

      {/* 4. Avis : une citation à la fois */}
      <section className="sec sec--prune" id="avis">
        <div className="wrap">
          <Chrome left="Elles en parlent" right="Avis Google" />
          <Quotes />
        </div>
      </section>

      {/* 5. Quatre univers : diapositives en mosaïque d'arches, la carte s'ouvre au clic */}
      <section className="sec sec--iv" id="rituels">
        <div className="wrap">
          <Title lines={["Tout pour votre", "mise en beauté,", "sous un même toit."]} />
          <CategorySlider tone="iv" />
        </div>
      </section>

      <Formules />

      {/* 6. Questions fréquentes : les réponses principales, sans quitter l'accueil */}
      <section className="sec sec--prune" id="questions">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <Chrome left="Questions" right="Bon à savoir" />
          <Title lines={["Vos questions,", "nos réponses."]} />
          <Faq limit={5} />
          <div className="more"><Link className="lb link-line" href="/faq">Toutes les questions</Link></div>
        </div>
      </section>

      {/* 7. Nous trouver */}
      <Contact tone="iv" />

      {/* 8. Pied de page */}
      <Footer />
    </>
  );
}
