-- Tagesinfo für den Beamer (tagesinfo/) – Projekt pags-lernplaner, eingerichtet am 18.12.2026
-- public.tafel_eintraege: Infos je Tafel (z. B. "standard", "9a") und Datum; datum = null heißt "jeden Tag".
-- public.tafel_geheim: Hash des Zugangsschlüssels für den Lehrerbereich (bcrypt), Sperre nach 8 Fehlversuchen für 10 Minuten.
-- Beide Tabellen per RLS gesperrt; Zugriff nur über die Funktionen.
--   tafel_lesen(p_tafel)                       – anon, für den Beamer: Serverzeit, heutiges Datum (Europe/Berlin), Infos von heute + jeden Tag
--   tafel_pruefen(schluessel)                  – Schlüssel prüfen
--   tafel_liste(schluessel, p_tafel)           – alle Einträge einer Tafel ab vor 14 Tagen, dazu Liste der Tafeln
--   tafel_speichern(schluessel, p_id, p_tafel, p_datum, p_text, p_wichtig, p_pos) – anlegen (p_id null) oder ändern
--   tafel_loeschen(schluessel, p_id)
--   tafel_kopieren(schluessel, p_tafel, p_von, p_nach) – alle Einträge eines Tages auf einen anderen Tag kopieren
--   tafel_schluessel_aendern(schluessel, p_neu)
create extension if not exists pgcrypto with schema extensions;

create table public.tafel_eintraege (
  id uuid primary key default gen_random_uuid(),
  tafel text not null default 'standard' check (tafel ~ '^[a-z0-9-]{1,20}$'),
  datum date,
  text text not null check (char_length(text) between 1 and 600),
  wichtig boolean not null default false,
  pos integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index tafel_eintraege_tafel_datum on public.tafel_eintraege (tafel, datum);
alter table public.tafel_eintraege enable row level security;
revoke all on public.tafel_eintraege from anon, authenticated;

create table public.tafel_geheim (
  id smallint primary key default 1 check (id = 1),
  hash text not null,
  fehlversuche smallint not null default 0,
  gesperrt_bis timestamptz
);
alter table public.tafel_geheim enable row level security;
revoke all on public.tafel_geheim from anon, authenticated;
-- Startschlüssel wird separat gesetzt (nicht im Repo):
-- insert into public.tafel_geheim (hash) values (extensions.crypt('SCHLUESSEL', extensions.gen_salt('bf', 8)));

create or replace function public.tafel_ok(schluessel text) returns boolean language plpgsql security definer set search_path to '' as $f$
declare r public.tafel_geheim;
begin
  select * into r from public.tafel_geheim where id = 1 for update;
  if not found then return false; end if;
  if r.gesperrt_bis is not null and r.gesperrt_bis > now() then return false; end if;
  if r.hash = extensions.crypt(coalesce(schluessel, ''), r.hash) then
    if r.fehlversuche <> 0 then update public.tafel_geheim set fehlversuche = 0, gesperrt_bis = null where id = 1; end if;
    return true;
  end if;
  update public.tafel_geheim set fehlversuche = case when r.fehlversuche >= 7 then 0 else r.fehlversuche + 1 end,
         gesperrt_bis = case when r.fehlversuche >= 7 then now() + interval '10 minutes' else null end where id = 1;
  return false;
end $f$;
revoke all on function public.tafel_ok(text) from public, anon, authenticated;

create or replace function public.tafel_lesen(p_tafel text default 'standard') returns jsonb language sql stable security definer set search_path to '' as $f$
  select jsonb_build_object(
    'jetzt', now(),
    'heute', (now() at time zone 'Europe/Berlin')::date,
    'eintraege', coalesce((select jsonb_agg(jsonb_build_object('id', e.id, 'text', e.text, 'wichtig', e.wichtig, 'jeden_tag', e.datum is null) order by (e.datum is null), e.pos, e.created_at)
       from public.tafel_eintraege e
      where e.tafel = coalesce(nullif(p_tafel, ''), 'standard')
        and (e.datum is null or e.datum = (now() at time zone 'Europe/Berlin')::date)), '[]'::jsonb));
$f$;

create or replace function public.tafel_pruefen(schluessel text) returns boolean language sql security definer set search_path to '' as $f$
  select public.tafel_ok(schluessel);
$f$;

create or replace function public.tafel_liste(schluessel text, p_tafel text default 'standard') returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  if not public.tafel_ok(schluessel) then return jsonb_build_object('ok', false); end if;
  return jsonb_build_object('ok', true,
    'heute', (now() at time zone 'Europe/Berlin')::date,
    'tafeln', coalesce((select jsonb_agg(distinct t.tafel) from public.tafel_eintraege t), '[]'::jsonb),
    'eintraege', coalesce((select jsonb_agg(jsonb_build_object('id', e.id, 'datum', e.datum, 'text', e.text, 'wichtig', e.wichtig, 'pos', e.pos) order by e.datum nulls first, e.pos, e.created_at)
       from public.tafel_eintraege e
      where e.tafel = coalesce(nullif(p_tafel, ''), 'standard')
        and (e.datum is null or e.datum >= (now() at time zone 'Europe/Berlin')::date - 14)), '[]'::jsonb));
end $f$;

create or replace function public.tafel_speichern(schluessel text, p_id uuid, p_tafel text, p_datum date, p_text text, p_wichtig boolean default false, p_pos integer default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare v_id uuid; v_pos integer; v_tafel text := lower(coalesce(nullif(trim(p_tafel), ''), 'standard'));
begin
  if not public.tafel_ok(schluessel) then return jsonb_build_object('ok', false, 'grund', 'schluessel'); end if;
  if v_tafel !~ '^[a-z0-9-]{1,20}$' then return jsonb_build_object('ok', false, 'grund', 'tafel'); end if;
  if char_length(trim(coalesce(p_text, ''))) = 0 or char_length(p_text) > 600 then return jsonb_build_object('ok', false, 'grund', 'text'); end if;
  if p_id is null then
    if (select count(*) from public.tafel_eintraege) >= 5000 then return jsonb_build_object('ok', false, 'grund', 'voll'); end if;
    select coalesce(max(pos), 0) + 1 into v_pos from public.tafel_eintraege where tafel = v_tafel and datum is not distinct from p_datum;
    insert into public.tafel_eintraege (tafel, datum, text, wichtig, pos) values (v_tafel, p_datum, trim(p_text), coalesce(p_wichtig, false), coalesce(p_pos, v_pos)) returning id into v_id;
  else
    update public.tafel_eintraege set datum = p_datum, text = trim(p_text), wichtig = coalesce(p_wichtig, false), pos = coalesce(p_pos, pos), updated_at = now()
     where id = p_id returning id into v_id;
    if v_id is null then return jsonb_build_object('ok', false, 'grund', 'unbekannt'); end if;
  end if;
  return jsonb_build_object('ok', true, 'id', v_id);
end $f$;

create or replace function public.tafel_loeschen(schluessel text, p_id uuid) returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  if not public.tafel_ok(schluessel) then return jsonb_build_object('ok', false, 'grund', 'schluessel'); end if;
  delete from public.tafel_eintraege where id = p_id;
  return jsonb_build_object('ok', true);
end $f$;

create or replace function public.tafel_kopieren(schluessel text, p_tafel text, p_von date, p_nach date) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare n integer; v_max integer;
begin
  if not public.tafel_ok(schluessel) then return jsonb_build_object('ok', false, 'grund', 'schluessel'); end if;
  if p_von is null or p_nach is null or p_von = p_nach then return jsonb_build_object('ok', false, 'grund', 'datum'); end if;
  select coalesce(max(pos), 0) into v_max from public.tafel_eintraege where tafel = p_tafel and datum = p_nach;
  insert into public.tafel_eintraege (tafel, datum, text, wichtig, pos)
    select tafel, p_nach, text, wichtig, v_max + pos from public.tafel_eintraege where tafel = p_tafel and datum = p_von;
  get diagnostics n = row_count;
  return jsonb_build_object('ok', true, 'anzahl', n);
end $f$;

create or replace function public.tafel_schluessel_aendern(schluessel text, p_neu text) returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  if not public.tafel_ok(schluessel) then return jsonb_build_object('ok', false, 'grund', 'schluessel'); end if;
  if char_length(coalesce(p_neu, '')) < 6 or char_length(p_neu) > 60 then return jsonb_build_object('ok', false, 'grund', 'kurz'); end if;
  update public.tafel_geheim set hash = extensions.crypt(p_neu, extensions.gen_salt('bf', 8)) where id = 1;
  return jsonb_build_object('ok', true);
end $f$;

revoke all on function public.tafel_lesen(text), public.tafel_pruefen(text), public.tafel_liste(text, text),
  public.tafel_speichern(text, uuid, text, date, text, boolean, integer), public.tafel_loeschen(text, uuid),
  public.tafel_kopieren(text, text, date, date), public.tafel_schluessel_aendern(text, text) from public;
grant execute on function public.tafel_lesen(text), public.tafel_pruefen(text), public.tafel_liste(text, text),
  public.tafel_speichern(text, uuid, text, date, text, boolean, integer), public.tafel_loeschen(text, uuid),
  public.tafel_kopieren(text, text, date, date), public.tafel_schluessel_aendern(text, text) to anon, authenticated;
