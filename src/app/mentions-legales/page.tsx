import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Mentions légales" };

// Les champs « à renseigner » attendent les informations administratives du salon (voir AVANCEMENT.md).
const TODO = <span className="dim">à renseigner</span>;

export default function Mentions() {
  return (
    <>
      <section className="sec sec--prune legal">
        <div className="wrap">
          <h1 className="bod">Mentions légales</h1>
          <h2>1. Éditeur du site</h2>
          <p>
            Ce site est édité par {site.name}.<br />
            Forme juridique : {TODO}<br />
            Numéro RCCM : {TODO}<br />
            Numéro IFU : {TODO}<br />
            Adresse : {site.address}, {site.addressNote}<br />
            Téléphone et WhatsApp : {site.phone}<br />
            {site.email && <>Adresse e-mail : {site.email}<br /></>}
            Responsable de la publication : {TODO}
          </p>
          <h2>2. Hébergement</h2>
          <p>
            Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).
            Les données de réservation sont conservées dans une base de données hébergée par Supabase, et les e-mails du site sont envoyés par Resend (voir la politique de confidentialité).
          </p>
          <h2>3. Propriété intellectuelle</h2>
          <p>
            Les textes, les photographies des réalisations, le logo {site.name}, les pictogrammes, les graphismes et la mise en page de ce site sont protégés.
            Toute reproduction, modification ou utilisation, même partielle, sans l&apos;accord écrit de {site.name} est interdite.
          </p>
          <h2>4. Responsabilité</h2>
          <p>
            {site.name} s&apos;efforce de donner des informations exactes sur ses prestations et ses horaires.
            Les durées indiquées, notamment en coiffure, sont des repères : elles varient selon la longueur, le volume et la nature des cheveux de chaque cliente.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
