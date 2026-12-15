# ZST Beauty Center — état d'avancement

Dernière mise à jour : 1er décembre 2026. Légende : ✅ fait · 🟡 fait, action de Baruch requise · ⏳ à faire · ❓ à confirmer.

## 1. Site vitrine (v1)
- ✅ Accueil immersif, animations, pages Coiffure / Spa / Ongles / La carte, mentions légales, confidentialité
- ✅ Mobile d'abord, menu mobile, barre « Réserver »
- ✅ Photos retouchées intégrées (accueil, coiffure, spa, ongles, galerie) et image de partage
- ✅ Textes réécrits (accueil, à propos, univers, FAQ) : concrets, sans formules toutes faites
- ✅ Horaires : fermé le lundi, mardi au samedi 9 h à 20 h, dimanche dès 12 h ; reçoit généralement sur rendez-vous ; paiement espèces ou MTN Mobile Money (pas de carte)
- ✅ Adresse du site : cours-bours.vercel.app (le nom zst-beauty-center-cotonou n'a jamais été attribué par Vercel)
- ⏳ Logo HD, vraie carte des soins (prix, durées), vidéos
- ❓ E-mail public à afficher (aujourd'hui contact@zstbeautycenter.com, domaine pas à Baruch)
- ✅ Adresse, horaires, téléphone : déjà sur le site (confirmé par Baruch)

## 2. Réservation en ligne (v2)
- ✅ Parcours client : rituel, date, créneau, personne
- ✅ Validation nom / téléphone / e-mail
- ✅ Confirmation et rappels par e-mail (veille, 2 h avant), annulation par lien
- 🟡 Envoi réel aux clientes : domaine à vérifier chez Resend
- 🟡 Déclencheur externe toutes les 15 min (cron-job.org) vers `/api/cron/reminders`
- ⏳ Rappels SMS / WhatsApp (compte Brevo ou WhatsApp Business)
- ⏳ Acompte en ligne (MTN, Moov ou Stripe)

## 3. Espace admin (v3)
- ✅ Comptes et rôles (gérante, employée, comptable…)
- ✅ Agenda refait (jour, semaine, panneau de rendez-vous)
- ✅ Clients, factures (format temporaire), statistiques, exports
- ✅ Modèles d'e-mails modifiables, demande d'avis Google
- ✅ Pointage par code, congés, paie, Mon espace, fermetures exceptionnelles (pointage testé en ligne par Baruch)
- ✅ Admin pensé pour le téléphone (onglets en bas, menu en tiroir), validé par Baruch
- ✅ Migration `0003_pointage_absences.sql` lancée dans Supabase
- 🟡 Horaires dans la base : lancer `0004_horaires.sql` dans Supabase (ou modifier dans Réglages) pour fermer le lundi et ouvrir le dimanche à 12 h
- 🟡 Lien d'avis Google à saisir dans Réglages
- 🟡 E-mail du salon dans Réglages
- 🟡 Code de pointage de chaque employée (Équipe)
- 🟡 Compte employée lié à sa fiche (Comptes)
- ⏳ Vrai format de facture, IFU, PDF
- ⏳ Fidélité, liste d'attente, caisse du jour, français/anglais, application installable

## 4. Instagram
- ✅ 10 posts prêts (2 séries de 5, images 1080 × 1350 et légendes), dans `instagram/` sur la branche de développement
- ⏳ Les publier, épingler le carrousel FAQ
- ✅ Lien message privé `ig.me/m/zst_beauty_center`, raccourcis `/instagram` et `/whatsapp`
- 🟡 Mettre le lien de réservation par message privé dans la bio

## 5. Sécurité et mise en ligne
- ✅ Code sur `main`, déploiement Vercel
- 🟡 Changer les clés exposées (Supabase, Resend, mot de passe base) et les mots de passe de test
- ⏳ Nom de domaine branché
- ⏳ Tests e2e à refaire après validation de l'aperçu

## 6. Comptes à créer (coût et priorité)
| Compte | Pour quoi | Coût | Quand |
|---|---|---|---|
| Supabase | base de données, comptes admin | gratuit (offre gratuite suffisante pour un salon) | ✅ déjà créé |
| Hébergement (Vercel aujourd'hui) | le site | gratuit, voir note ci-dessous | ✅ déjà en place |
| Resend | e-mails aux clientes | gratuit jusqu'à 3 000 e-mails/mois | ✅ créé, en mode test |
| Nom de domaine (OVH, Gandi…) | adresse du site et e-mails d'envoi | environ 10 à 15 € par an, seul coût incompressible | avant l'ouverture au public |
| cron-job.org | déclenche les rappels toutes les 15 min | gratuit | à faire, 5 minutes |
| Gmail dédié au salon | e-mail du salon en attendant | gratuit | provisoire : `emefa.capo@gmail.com`, à changer plus tard dans Réglages |
| MTN MoMo / Moov Money | acompte en ligne | à vérifier (compte marchand ou agrégateur local) | plus tard |
| Brevo ou WhatsApp Business | rappels SMS / WhatsApp | SMS payants à l'unité | plus tard |

Notes
- Paiement mobile : en attendant, le numéro MTN / Moov du salon déjà sur le site sert pour un paiement manuel. L'acompte en ligne viendra quand le compte marchand existera.
- Hébergement : Vercel Hobby est gratuit mais réservé à un usage non commercial dans ses conditions. Pour un salon, prévoir Cloudflare Pages (gratuit, usage commercial permis) ou Vercel Pro (environ 20 $ par mois).
- E-mail du salon : provisoire (`emefa.capo@gmail.com`), à remplacer plus tard dans Réglages.

## 7. Sécurité (audit du 30 novembre 2026, d'après les 14 tests d'un pirate)
- ✅ Comptes de démonstration : plus jamais créés en production, et refusés à la connexion tant que leur mot de passe public n'est pas changé
- ✅ Connexion : 6 essais ratés par identifiant (25 par adresse) bloquent 15 minutes, chaque échec est ralenti
- ✅ Session : secret de signature dérivé de plusieurs secrets du serveur, jamais une valeur par défaut en production
- ✅ Factures : une employée ne peut encaisser ou envoyer que ses propres factures ; modes de paiement et canaux vérifiés
- ✅ Réservations en ligne : date, heure et personne vérifiées, taille limitée, 8 demandes par adresse et par 10 minutes, 3 rendez-vous à venir par numéro
- ✅ Exports CSV : un nom commençant par = + - @ ne peut plus exécuter de formule dans Excel
- ✅ Adresse du salon et lien d'avis vérifiés dans Réglages ; mot de passe de 10 caractères minimum
- ✅ `/api/status` réservé aux personnes connectées ; secret du cron comparé en temps constant
- ✅ En-têtes de sécurité (pas d'affichage dans un cadre étranger, pas de devinette de type de fichier, HSTS)
- 🟡 À faire par Baruch : supprimer ou changer les comptes `@zst.test` dans la base, changer les clés collées dans la conversation, dépôt GitHub en privé
- ⏳ Plus tard : mise à jour de Next.js 16 (alerte « moyenne » sur un outil de CSS utilisé à la construction, sans effet sur le site en ligne)

## 8. Améliorations du site (décembre 2026)
- ✅ Bulle WhatsApp fixe, avec un message déjà rédigé selon la page (accueil, coiffure, spa, ongles, esthétique)
- ✅ Accueil réordonné : le salon, la galerie, les avis, les univers, les questions, nous trouver
- ✅ Bloc « Au salon » (cabine pour le spa, mèches, rendez-vous, adresse, paiement) et FAQ courte sur l'accueil
- ✅ Mentions légales et confidentialité mises à jour (réservation en ligne, Supabase, Resend, Code du numérique du Bénin)
- 🟡 À renseigner dans les mentions légales : forme juridique, RCCM, IFU, responsable de la publication
- 🟡 À confirmer avec le salon avant d'afficher (déjà écrits, masqués par `ok: false`) : salon climatisé, Wi-Fi et boisson, stationnement (`src/data/confort.ts`) ; formules duo (`src/data/formules.ts`) ; FAQ cheveux lavés, acompte, dépose (`src/data/faq.ts`)
- ⏳ Moov Money / Celtiis Cash : à ajouter si le salon les accepte ; photo de l'équipe
