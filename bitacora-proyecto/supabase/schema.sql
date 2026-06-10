-- ============================================================================
-- BITÁCORA DE PROYECTO — Esquema completo de base de datos
-- ----------------------------------------------------------------------------
-- Pega este archivo COMPLETO en el SQL Editor de Supabase y ejecútalo.
-- Es idempotente donde es razonable: puedes volver a ejecutarlo sin romper nada.
--
-- Orden: 1) Tablas  2) Auditoría (función + triggers)  3) RLS  4) Storage
-- ============================================================================

-- gen_random_uuid() vive en pgcrypto; en Supabase normalmente ya está activa.
create extension if not exists pgcrypto;

-- ============================================================================
-- 1) TABLAS
-- ============================================================================

-- ---- profiles -------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  nombre      text not null,
  created_at  timestamptz not null default now()
);

-- Al crearse un usuario en auth.users, creamos su fila en profiles.
-- El nombre viene de raw_user_meta_data->>'nombre', con fallback al email.
create or replace function public.fn_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, nombre)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'nombre', ''), new.email)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.fn_handle_new_user();

-- ---- entradas -------------------------------------------------------------
create table if not exists public.entradas (
  id          uuid primary key default gen_random_uuid(),
  autor_id    uuid not null references public.profiles(id),
  tipo        text not null check (tipo in ('avance','hse','calidad','incidente','comentario')),
  area        text not null check (area in (
                'Movimiento de Tierras','Obras Civiles','Estructuras',
                'Piping','Eléctrico / Instrumentación','General')),
  descripcion text not null check (char_length(descripcion) between 1 and 4000),
  created_at  timestamptz not null default now()
);
create index if not exists idx_entradas_created_at on public.entradas (created_at desc);

-- ---- comentarios ----------------------------------------------------------
create table if not exists public.comentarios (
  id          uuid primary key default gen_random_uuid(),
  entrada_id  uuid not null references public.entradas(id) on delete cascade,
  autor_id    uuid not null references public.profiles(id),
  texto       text not null check (char_length(texto) between 1 and 2000),
  created_at  timestamptz not null default now()
);
create index if not exists idx_comentarios_entrada on public.comentarios (entrada_id, created_at);

-- ---- archivos (metadatos de fotos y adjuntos) -----------------------------
create table if not exists public.archivos (
  id              uuid primary key default gen_random_uuid(),
  entrada_id      uuid not null references public.entradas(id) on delete cascade,
  autor_id        uuid not null,
  storage_path    text not null,
  nombre_original text not null,
  mime_type       text not null,
  tamano_bytes    bigint not null,
  es_foto         boolean not null default false,
  created_at      timestamptz not null default now()
);
create index if not exists idx_archivos_entrada on public.archivos (entrada_id);

-- ---- audit_log (el corazón del sistema) -----------------------------------
-- Desnormalizado a propósito: se lee sin joins y sobrevive si se borra el perfil.
create table if not exists public.audit_log (
  id              bigint generated always as identity primary key,
  ocurrido_en     timestamptz not null default now(),
  usuario_id      uuid,
  usuario_nombre  text,
  accion          text not null,   -- NUEVA_ENTRADA | NUEVO_COMENTARIO | ARCHIVO_SUBIDO
  tabla           text not null,
  registro_id     text not null,
  detalle         jsonb not null default '{}'::jsonb
);
create index if not exists idx_audit_log_ocurrido on public.audit_log (ocurrido_en desc);

-- ============================================================================
-- 2) AUDITORÍA — función genérica + triggers (a nivel de base de datos)
-- ============================================================================

-- Resuelve el nombre del usuario desde profiles y arma un snapshot del registro.
create or replace function public.fn_audit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_usuario_id   uuid;
  v_nombre       text;
  v_accion       text;
  v_detalle      jsonb;
begin
  -- autor_id existe en entradas, comentarios y archivos.
  v_usuario_id := new.autor_id;

  select p.nombre into v_nombre
  from public.profiles p
  where p.id = v_usuario_id;

  if tg_table_name = 'entradas' then
    v_accion  := 'NUEVA_ENTRADA';
    v_detalle := jsonb_build_object(
      'tipo', new.tipo,
      'area', new.area,
      'descripcion', left(new.descripcion, 120)
    );
  elsif tg_table_name = 'comentarios' then
    v_accion  := 'NUEVO_COMENTARIO';
    v_detalle := jsonb_build_object(
      'entrada_id', new.entrada_id,
      'texto', left(new.texto, 120)
    );
  elsif tg_table_name = 'archivos' then
    v_accion  := 'ARCHIVO_SUBIDO';
    v_detalle := jsonb_build_object(
      'entrada_id', new.entrada_id,
      'nombre_original', new.nombre_original,
      'mime_type', new.mime_type,
      'tamano_bytes', new.tamano_bytes,
      'es_foto', new.es_foto
    );
  else
    v_accion  := tg_table_name;
    v_detalle := '{}'::jsonb;
  end if;

  insert into public.audit_log
    (usuario_id, usuario_nombre, accion, tabla, registro_id, detalle)
  values
    (v_usuario_id, v_nombre, v_accion, tg_table_name, new.id::text, v_detalle);

  return new;
end;
$$;

drop trigger if exists trg_audit_entradas on public.entradas;
create trigger trg_audit_entradas
  after insert on public.entradas
  for each row execute function public.fn_audit();

drop trigger if exists trg_audit_comentarios on public.comentarios;
create trigger trg_audit_comentarios
  after insert on public.comentarios
  for each row execute function public.fn_audit();

drop trigger if exists trg_audit_archivos on public.archivos;
create trigger trg_audit_archivos
  after insert on public.archivos
  for each row execute function public.fn_audit();

-- ---- Inmutabilidad real ---------------------------------------------------
-- Las entradas de bitácora y el audit_log no se editan ni borran nunca.
create or replace function public.fn_bloquear_modificacion()
returns trigger
language plpgsql
as $$
begin
  raise exception 'Registro inmutable: no se permite UPDATE/DELETE sobre %', tg_table_name;
end;
$$;

drop trigger if exists trg_inmutable_audit_log on public.audit_log;
create trigger trg_inmutable_audit_log
  before update or delete on public.audit_log
  for each row execute function public.fn_bloquear_modificacion();

drop trigger if exists trg_inmutable_entradas on public.entradas;
create trigger trg_inmutable_entradas
  before update or delete on public.entradas
  for each row execute function public.fn_bloquear_modificacion();

-- ============================================================================
-- 3) ROW LEVEL SECURITY
-- ============================================================================

alter table public.profiles    enable row level security;
alter table public.entradas    enable row level security;
alter table public.comentarios enable row level security;
alter table public.archivos    enable row level security;
alter table public.audit_log   enable row level security;

-- ---- profiles -------------------------------------------------------------
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select to authenticated using (true);

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
-- Sin INSERT/DELETE directos: lo maneja el trigger on_auth_user_created.

-- ---- entradas -------------------------------------------------------------
drop policy if exists entradas_select on public.entradas;
create policy entradas_select on public.entradas
  for select to authenticated using (true);

drop policy if exists entradas_insert_own on public.entradas;
create policy entradas_insert_own on public.entradas
  for insert to authenticated with check (autor_id = auth.uid());
-- Sin UPDATE ni DELETE (defensa en profundidad junto con los triggers).

-- ---- comentarios ----------------------------------------------------------
drop policy if exists comentarios_select on public.comentarios;
create policy comentarios_select on public.comentarios
  for select to authenticated using (true);

drop policy if exists comentarios_insert_own on public.comentarios;
create policy comentarios_insert_own on public.comentarios
  for insert to authenticated with check (autor_id = auth.uid());

-- ---- archivos -------------------------------------------------------------
drop policy if exists archivos_select on public.archivos;
create policy archivos_select on public.archivos
  for select to authenticated using (true);

drop policy if exists archivos_insert_own on public.archivos;
create policy archivos_insert_own on public.archivos
  for insert to authenticated with check (autor_id = auth.uid());

-- ---- audit_log ------------------------------------------------------------
drop policy if exists audit_log_select on public.audit_log;
create policy audit_log_select on public.audit_log
  for select to authenticated using (true);
-- Sin INSERT/UPDATE/DELETE desde clientes: solo escribe fn_audit (security definer).

-- ============================================================================
-- 4) STORAGE
-- ============================================================================

-- Bucket privado 'bitacora'. Si tu plan no permite crearlo por SQL,
-- créalo manualmente en el dashboard (Storage → New bucket, privado). Ver README.
insert into storage.buckets (id, name, public)
values ('bitacora', 'bitacora', false)
on conflict (id) do nothing;

-- Convención de path: {user_id}/{entrada_id}/{timestamp}_{nombre_sanitizado}
-- INSERT: solo en paths que empiezan con el propio auth.uid().
drop policy if exists bitacora_insert_propio on storage.objects;
create policy bitacora_insert_propio on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'bitacora'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- SELECT: cualquier autenticado puede leer objetos del bucket (luego se firman URLs).
drop policy if exists bitacora_select on storage.objects;
create policy bitacora_select on storage.objects
  for select to authenticated
  using (bucket_id = 'bitacora');

-- ============================================================================
-- FIN DEL ESQUEMA
-- ============================================================================
