import type { Metadata } from "next";
import Arch from "@/components/Arch";
import BookingButton from "@/components/BookingButton";
import Chrome from "@/components/Chrome";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Pastille from "@/components/Pastille";
import ServiceList from "@/components/ServiceList";
import Title from "@/components/Title";
import { categories } from "@/data/categories";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Nos prestations", description: "Coiffure, spa, ongles et esthétique : toutes nos prestations et leurs durées." };

export default function Carte() {
  return (
    <>
      <section className="sec sec--prune page-hero">
        <div className="wrap">
          <Chrome left="Nos prestations" right="Coiffure · Spa · Ongles" />
          <div className="page-hero__grid">
            <div>
              <Title as="h1" initial accent={1} lines={["Nos", "prestations"]} />
            </div>
            <Arch src={photos.salonPostes.src} alt={photos.salonPostes.alt} ratio="4 / 5" position="50% 40%" priority sizes="(min-width: 768px) 40vw, 88vw" />
          </div>
        </div>
      </section>
      <section className="sec sec--iv">
        <div className="wrap cards">
          {categories.map((c) => (
            <div key={c.id}>
              <div className="cards__head" data-fade>
                <Pastille name={c.picto} tone="prune" />
                <h2 className="bod cards__title">{c.name}</h2>
              </div>
              <ServiceList categoryId={c.id} showTitle={false} />
            </div>
          ))}
        </div>
        <div className="wrap more" style={{ justifyContent: "center", display: "flex" }}>
          <BookingButton variant="prune">Prendre rendez-vous</BookingButton>
        </div>
      </section>
      <Contact photo={false} tone="prune" />
      <Footer />
    </>
  );
}
