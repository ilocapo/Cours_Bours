-- ZST Beauty Center : toute la base en un seul script (migrations 0001 à 0004, dans l'ordre).
-- À coller dans Supabase > SQL Editor > Run. Relançable sans danger : rien n'est effacé ni écrasé.

-- ================= 0001_init.sql =================
-- ZST Beauty Center : réservation et gestion (v2, v3).
-- À exécuter dans Supabase (SQL editor) sur un projet en région UE (Francfort ou Paris).
-- Le site lit et écrit avec la clé « service_role » côté serveur uniquement : aucune politique publique.
-- La sécurité au niveau des lignes (RLS) est activée partout : sans politique, la clé publique n'accède à rien.

create table if not exists categories (
  id text primary key, slug text unique not null, name text not null, tagline text, position int default 0
);

create table if not exists services (
  id text primary key,
  category_id text,
  name text not null,
  description text,
  duration_min int not null check (duration_min > 0),
  price_xof int,                 -- francs CFA (XOF) ; null = prix non affiché
  active boolean not null default true
);

create table if not exists staff (
  id text primary key, name text not null, category_ids text[] not null default '{}', active boolean not null default true
);

create table if not exists opening_hours (
  weekday int primary key check (weekday between 1 and 7),  -- 1 = lundi
  label text not null, opens text, closes text               -- « 09:00 », null = fermé
);

create table if not exists settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb
);

create table if not exists clients (
  id uuid primary key,
  name text not null, phone text not null, email text,
  notes text not null default '',
  consent_reminders boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists clients_phone_idx on clients (phone);
create index if not exists clients_email_idx on clients (lower(email));

create table if not exists bookings (
  id uuid primary key,
  token text unique not null,
  service_id text not null references services(id),
  staff_id text references staff(id),
  client_id uuid not null references clients(id) on delete cascade,
  starts_at timestamptz not null, ends_at timestamptz not null,
  status text not null default 'confirmed' check (status in ('confirmed','cancelled','done','noshow')),
  source text not null default 'site' check (source in ('site','admin')),
  note text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists bookings_starts_idx on bookings (starts_at);

create table if not exists notifications (
  id uuid primary key,
  booking_id uuid not null references bookings(id) on delete cascade,
  type text not null check (type in ('confirmation','reminder_d1','reminder_h2','salon_new','salon_cancel','thanks')),
  channel text not null default 'email' check (channel in ('email','sms')),
  send_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','sent','failed','skipped')),
  sent_at timestamptz, error text
);
create index if not exists notifications_due_idx on notifications (status, send_at);

alter table categories enable row level security;
alter table services enable row level security;
alter table staff enable row level security;
alter table opening_hours enable row level security;
alter table settings enable row level security;
alter table clients enable row level security;
alter table bookings enable row level security;
alter table notifications enable row level security;
-- Lecture publique du catalogue (affichage de la carte) : seulement les prestations actives.
drop policy if exists "carte publique" on services;
drop policy if exists "catégories publiques" on categories;
drop policy if exists "horaires publics" on opening_hours;
create policy "carte publique" on services for select using (active);
create policy "catégories publiques" on categories for select using (true);
create policy "horaires publics" on opening_hours for select using (true);

-- ---------------------------------------------------------------------------
-- Données de départ (carte d'exemple, sans prix : à compléter dans /admin > Prestations).
-- Peut être relancé sans danger : les lignes existantes ne sont pas écrasées.
insert into categories (id, slug, name, tagline, position) values
  ('cat-coiffure', 'coiffure', 'Coiffure', 'Femme, homme, enfant', 1),
  ('cat-spa', 'spa', 'Spa', 'Massage · soins du corps', 2),
  ('cat-ongles', 'ongles', 'Ongles', 'Manucure · pédicure · gel', 3),
  ('cat-esthetique', 'esthetique', 'Esthétique', 'Visage · épilation · maquillage', 4)
on conflict (id) do nothing;

insert into services (id, category_id, name, duration_min, price_xof, active) values
  ('tresses-boheme', 'cat-coiffure', 'Tresses bohème', 240, null, true),
  ('knotless', 'cat-coiffure', 'Knotless braids', 300, null, true),
  ('nattes-collees', 'cat-coiffure', 'Nattes collées', 150, null, true),
  ('vanilles', 'cat-coiffure', 'Vanilles et twists', 180, null, true),
  ('tissage', 'cat-coiffure', 'Pose de tissage', 150, null, true),
  ('perruque', 'cat-coiffure', 'Pose de perruque', 60, null, true),
  ('brushing', 'cat-coiffure', 'Brushing', 45, null, true),
  ('boucles', 'cat-coiffure', 'Boucles définies', 90, null, true),
  ('soin-profond', 'cat-coiffure', 'Soin profond', 60, null, true),
  ('coupe-femme', 'cat-coiffure', 'Coupe femme', 60, null, true),
  ('coupe-homme', 'cat-coiffure', 'Coupe homme', 45, null, true),
  ('coiffure-enfant', 'cat-coiffure', 'Coiffure enfant', 90, null, true),
  ('massage-relaxant', 'cat-spa', 'Massage relaxant', 60, null, true),
  ('massage-galets', 'cat-spa', 'Massage aux galets', 75, null, true),
  ('massage-dos', 'cat-spa', 'Massage du dos', 30, null, true),
  ('gommage', 'cat-spa', 'Gommage corps', 45, null, true),
  ('enveloppement', 'cat-spa', 'Enveloppement hydratant', 60, null, true),
  ('soin-pieds', 'cat-spa', 'Soin des pieds', 45, null, true),
  ('manucure', 'cat-ongles', 'Manucure', 45, null, true),
  ('pedicure', 'cat-ongles', 'Pédicure', 60, null, true),
  ('vernis-semi', 'cat-ongles', 'Vernis semi-permanent', 60, null, true),
  ('french', 'cat-ongles', 'French', 75, null, true),
  ('pose-gel', 'cat-ongles', 'Pose gel', 90, null, true),
  ('capsules', 'cat-ongles', 'Pose de capsules', 90, null, true),
  ('nail-art', 'cat-ongles', 'Nail art', 30, null, true),
  ('depose', 'cat-ongles', 'Dépose', 30, null, true),
  ('soin-visage', 'cat-esthetique', 'Soin visage éclat', 60, null, true),
  ('nettoyage-peau', 'cat-esthetique', 'Nettoyage de peau', 75, null, true),
  ('epilation-sourcils', 'cat-esthetique', 'Épilation des sourcils', 20, null, true),
  ('epilation-corps', 'cat-esthetique', 'Épilation jambes et corps', 45, null, true),
  ('teinture-sourcils', 'cat-esthetique', 'Teinture des sourcils', 30, null, true),
  ('rehaussement-cils', 'cat-esthetique', 'Rehaussement de cils', 60, null, true),
  ('maquillage-jour', 'cat-esthetique', 'Maquillage de jour', 45, null, true),
  ('maquillage-soiree', 'cat-esthetique', 'Maquillage de soirée', 60, null, true),
  ('mise-en-beaute', 'cat-esthetique', 'Mise en beauté mariée', 120, null, true)
on conflict (id) do nothing;

insert into opening_hours (weekday, label, opens, closes) values
  (1, 'Lundi', '09:00', '20:00'),
  (2, 'Mardi', '09:00', '20:00'),
  (3, 'Mercredi', '09:00', '20:00'),
  (4, 'Jeudi', '09:00', '20:00'),
  (5, 'Vendredi', '09:00', '20:00'),
  (6, 'Samedi', '09:00', '20:00'),
  (7, 'Dimanche', '15:00', '20:00')
on conflict (weekday) do nothing;

insert into settings (id, data) values (1, '{}'::jsonb) on conflict (id) do nothing;

-- ================= 0002_gestion.sql =================
-- ZST Beauty Center : gestion complète (utilisateurs et rôles, planning d'équipe, factures, canaux de réservation).
-- À exécuter dans Supabase > SQL Editor > Run, APRÈS 0001_init.sql. Relançable sans danger.

-- Équipe : prestations assignées, planning hebdomadaire, couleur
alter table staff add column if not exists service_ids text[] not null default '{}';
alter table staff add column if not exists schedule jsonb;
alter table staff add column if not exists color text not null default '#1C1013';

-- Réservations : canal d'origine (site, Instagram, WhatsApp, téléphone, au salon)
alter table bookings drop constraint if exists bookings_source_check;
alter table bookings add constraint bookings_source_check
  check (source in ('site','admin','instagram','whatsapp','telephone','comptoir'));

-- Utilisateurs de l'espace de gestion
create table if not exists users (
  id uuid primary key,
  email text unique not null,
  name text not null,
  role text not null check (role in ('super_admin','gerant','employe','comptable')),
  password_hash text not null,
  staff_id text references staff(id) on delete set null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Factures
create table if not exists invoices (
  id uuid primary key,
  number text unique not null,
  token text unique not null,
  booking_id uuid references bookings(id) on delete set null,
  client_id uuid not null references clients(id) on delete cascade,
  staff_id text references staff(id) on delete set null,
  issued_at timestamptz not null default now(),
  lines jsonb not null default '[]'::jsonb,
  discount_xof int not null default 0,
  total_xof int not null default 0,
  paid_xof int not null default 0,
  method text check (method in ('especes','mtn_momo','moov_money','carte','virement','autre')),
  paid_at timestamptz,
  status text not null default 'due' check (status in ('due','partial','paid','void')),
  note text not null default '',
  sent_at timestamptz,
  created_by text
);
create index if not exists invoices_issued_idx on invoices (issued_at);
create index if not exists invoices_booking_idx on invoices (booking_id);

alter table users enable row level security;
alter table invoices enable row level security;

-- ================= 0003_pointage_absences.sql =================
-- ZST Beauty Center : pointage des employées, absences, nouveaux e-mails.
-- À exécuter dans Supabase > SQL Editor > Run, APRÈS 0002. Relançable sans danger.

-- Pointage : code personnel haché + protection contre les essais répétés
alter table staff add column if not exists pin_hash text;
alter table staff add column if not exists pin_fails int not null default 0;
alter table staff add column if not exists pin_locked_until timestamptz;

create table if not exists time_entries (
  id uuid primary key,
  staff_id text not null references staff(id) on delete cascade,
  in_at timestamptz not null,
  out_at timestamptz,
  method text not null default 'pin' check (method in ('pin','manual')),
  note text not null default ''
);
create index if not exists time_entries_in_idx on time_entries (in_at);

create table if not exists absences (
  id uuid primary key,
  staff_id text not null references staff(id) on delete cascade,
  from_date text not null,
  to_date text not null,
  kind text not null default 'conge' check (kind in ('conge','maladie','autre')),
  status text not null default 'demande' check (status in ('demande','approuvee','refusee')),
  note text not null default '',
  created_at timestamptz not null default now()
);

-- Nouveaux e-mails : annulation envoyée à la cliente, suivi d'absence
alter table notifications drop constraint if exists notifications_type_check;
alter table notifications add constraint notifications_type_check
  check (type in ('confirmation','reminder_d1','reminder_h2','salon_new','salon_cancel','thanks','client_cancel','noshow'));

alter table time_entries enable row level security;
alter table absences enable row level security;

-- ================= 0004_horaires.sql =================
-- ZST Beauty Center : nouveaux horaires. Fermé le lundi, ouvert du mardi au samedi de 9 h à 20 h, le dimanche à partir de 12 h.
-- À exécuter dans Supabase > SQL Editor > Run. Relançable sans danger.
update opening_hours set opens = null, closes = null where weekday = 1;
update opening_hours set opens = '09:00', closes = '20:00' where weekday between 2 and 6;
update opening_hours set opens = '12:00', closes = '20:00' where weekday = 7;

