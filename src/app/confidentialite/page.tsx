import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function Confidentialite() {
  return (
    <>
      <section className="sec sec--prune legal">
        <div className="wrap">
          <h1 className="bod">Politique de confidentialité</h1>
          <p className="lb dim">Dernière mise à jour : décembre 2026.</p>

          <h2>1. Qui est responsable de vos données</h2>
          <p>
            {site.name}, {site.address}, {site.addressNote}. Vous pouvez nous écrire par WhatsApp au {site.phone}{site.email ? <> ou par e-mail à {site.email}</> : null}.
          </p>

          <h2>2. Les données que nous recueillons</h2>
          <p>
            Quand vous réservez sur le site, nous recueillons votre nom, votre numéro de téléphone, votre adresse e-mail (facultative), la prestation, la date et l&apos;heure choisies, une note facultative et votre choix de recevoir ou non des rappels.
            Quand vous nous écrivez par WhatsApp, Instagram ou téléphone, nous pouvons noter votre rendez-vous dans l&apos;agenda du salon. Ce site n&apos;utilise ni publicité ni outil de mesure d&apos;audience.
          </p>

          <h2>3. Pourquoi, et sur quelle base</h2>
          <p>Nous utilisons ces données uniquement pour :</p>
          <ul>
            <li>enregistrer, confirmer et gérer votre rendez-vous ;</li>
            <li>vous envoyer des rappels (la veille et quelques heures avant) <strong>seulement si vous avez coché la case</strong> ; chaque message contient un lien pour ne plus en recevoir ;</li>
            <li>répondre à vos demandes et établir vos factures ;</li>
            <li>garder, pour votre confort, les préférences et notes utiles à vos prochaines prestations.</li>
          </ul>
          <p>Cela se fait conformément au Code du numérique de la République du Bénin. Vos données ne sont jamais vendues ni cédées.</p>

          <h2>4. Qui y a accès</h2>
          <p>
            L&apos;équipe du salon, avec un compte personnel protégé par mot de passe.
            Trois prestataires techniques interviennent pour faire fonctionner le site : Vercel (hébergement du site), Supabase (base de données des rendez-vous) et Resend (envoi des e-mails de confirmation et de rappel).
          </p>

          <h2>5. Combien de temps</h2>
          <p>Vos données sont conservées le temps nécessaire à la relation avec le salon. Vous pouvez demander leur suppression à tout moment.</p>

          <h2>6. Vos droits</h2>
          <p>
            Vous pouvez demander à voir, corriger ou supprimer vos données, ou refuser les rappels, en nous écrivant par WhatsApp au {site.phone}{site.email ? <> ou à {site.email}</> : null}.
            Vous pouvez aussi saisir l&apos;autorité béninoise de protection des données personnelles (APDP).
          </p>

          <h2>7. Cookies</h2>
          <p>
            Le site ne dépose aucun cookie publicitaire ni de suivi. Un cookie technique de session sert uniquement à l&apos;espace de gestion réservé à l&apos;équipe, et la mémoire de session du navigateur évite de rejouer l&apos;animation d&apos;ouverture.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
