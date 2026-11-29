-- ZST Beauty Center : nouveaux horaires. Fermé le lundi, ouvert du mardi au samedi de 9 h à 20 h, le dimanche à partir de 12 h.
-- À exécuter dans Supabase > SQL Editor > Run. Relançable sans danger.
update opening_hours set opens = null, closes = null where weekday = 1;
update opening_hours set opens = '09:00', closes = '20:00' where weekday between 2 and 6;
update opening_hours set opens = '12:00', closes = '20:00' where weekday = 7;
