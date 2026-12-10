-- Kloster-Adventure „Die verlorene Regel“ (religion/kloster/) – Projekt pags-lernplaner, eingerichtet am 07.12.2026
-- Schüler: frei gewählter Benutzername + Kennwort (nur als bcrypt-Hash), Klasse optional.
-- "data" = { auto:{ts,label,state}, slots:{1..3:{ts,label,state}}, fortschritt:{kapitel,seiten,punkte,max,spielzeit,uhr,fertig,ort,reflexion,werte,zuletzt},
--            teil2: { gleiche Struktur für Teil 2 „Der Abt“ (religion/kloster/abt/), seit 10.12.2026 } }
-- Tabelle per RLS komplett gesperrt; Zugriff nur über die Funktionen (Migration „kloster_adventure“).
create table public.kloster_spieler (
  id uuid primary key default gen_random_uuid(),
  benutzer text not null check (char_length(benutzer) between 3 and 30),
  benutzer_key text generated always as (lower(benutzer)) stored unique,
  klasse text check (klasse is null or char_length(klasse) <= 10),
  pin_hash text not null,
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 300000),
  fehlversuche smallint not null default 0,
  gesperrt_bis timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.kloster_spieler enable row level security;
revoke all on public.kloster_spieler from anon, authenticated;

-- kloster_pin_check(p_id, p_pin)                              intern; 8 Fehlversuche = 10 Minuten Sperre (nicht für anon)
-- kloster_anmelden(p_benutzer, p_pin, p_neu, p_klasse)        -> {ok, id, benutzer, klasse, data, updated_at} | {ok:false, grund}
-- kloster_speichern(p_id, p_pin, p_data)                      -> {ok, updated_at}
-- kloster_liste(schluessel)                                   Lehrer (Hauptschlüssel, umfrage_lehrer_ok): alle Zugänge mit Fortschritt
-- kloster_pin_neu(schluessel, eintrag, neue_pin)              Lehrer: Kennwort zurücksetzen
-- kloster_loeschen(schluessel, eintrag)                       Lehrer: Zugang löschen
