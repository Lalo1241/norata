-- Moonbar: una clave de solo lectura y el resumen de 7 días.
--
-- Moonbar es el widget de escritorio de Eduardo. Aquí lee qué misiones y qué
-- etapas tocan, sin la contraseña de la cuenta y sin poder cambiar nada.
--
-- El resumen lo arma la APP (`moonbarResumen`, js/13g-moonbar.js) y no este
-- archivo: qué misión toca un día y cuál es la etapa que sigue lo decide el
-- JavaScript, y escribirlo otra vez en SQL serían dos respuestas distintas a la
-- misma pregunta. La app lo sube al sincronizar y aquí solo se guarda.
--
-- De la clave se guarda la HUELLA (sha256), nunca la clave: se ve una sola vez,
-- al crearla. Quitarla borra la fila entera, resumen incluido.
--
-- Cómo lo lee Moonbar, en `moonbar.md` de esta carpeta.
--
-- Correr entero en SQL Editor → pestaña nueva con el `+`. Debe decir Success.
-- No necesita ninguna extensión ni ningún otro archivo de esta carpeta.

create table if not exists public.moonbar (
  user_id     uuid        primary key references auth.users(id) on delete cascade,
  huella      text        not null unique,
  pista       text        not null,               -- los últimos 4, para reconocerla
  creada      timestamptz not null default now(),
  usada       timestamptz,                        -- la última vez que Moonbar leyó
  resumen     jsonb,
  actualizado timestamptz                         -- cuándo lo subió la app
);

-- Sin políticas: nadie toca la tabla desde la app. Se entra por las funciones.
alter table public.moonbar enable row level security;
revoke all on table public.moonbar from anon, authenticated;


-- ---- 1. Crear la clave, o cambiarla por otra ----
-- Una por cuenta: crear otra deja sin efecto la anterior. Dos UUID al azar son
-- 244 bits; se usan ellos y no `gen_random_bytes` para no depender de pgcrypto.
create or replace function public.moonbar_clave_crear()
returns text
language plpgsql
security definer
set search_path = ''
as $fn$
declare
  yo uuid := auth.uid();
  clave text := 'norm_' || replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if yo is null then
    raise exception 'Hace falta una sesion iniciada.';
  end if;

  insert into public.moonbar (user_id, huella, pista)
  values (yo, encode(sha256(convert_to(clave, 'UTF8')), 'hex'), right(clave, 4))
  on conflict (user_id) do update
    set huella = excluded.huella, pista = excluded.pista, creada = now(), usada = null;

  return clave;
end;
$fn$;


-- ---- 2. Quitarla ----
create or replace function public.moonbar_clave_quitar()
returns void
language sql
security definer
set search_path = ''
as $fn$
  delete from public.moonbar where user_id = auth.uid();
$fn$;


-- ---- 3. Qué clave tengo. Nunca devuelve la clave: ya no existe en ningún sitio ----
create or replace function public.moonbar_clave_mia()
returns jsonb
language sql
security definer
stable
set search_path = ''
as $fn$
  select jsonb_build_object('pista', pista, 'creada', creada, 'usada', usada)
    from public.moonbar
   where user_id = auth.uid();
$fn$;


-- ---- 4. La app sube su resumen ----
-- Contesta `false` si esta cuenta no tiene clave: así un dispositivo se entera
-- de que se quitó desde otro y deja de subir.
create or replace function public.moonbar_subir(p_resumen jsonb)
returns boolean
language plpgsql
security definer
set search_path = ''
as $fn$
begin
  if jsonb_typeof(p_resumen) is distinct from 'object' or octet_length(p_resumen::text) > 500000 then
    raise exception 'El resumen no es valido.';
  end if;

  update public.moonbar
     set resumen = p_resumen, actualizado = now()
   where user_id = auth.uid();
  return found;
end;
$fn$;


-- ---- 5. Moonbar lee. La única que entra sin sesión: la clave es la sesión ----
-- `PT401` es como PostgREST deja elegir el código de la respuesta: sale un 401.
create or replace function public.moonbar_resumen(clave text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $fn$
declare
  r jsonb;
begin
  update public.moonbar
     set usada = now()
   where huella = encode(sha256(convert_to(clave, 'UTF8')), 'hex')
  returning coalesce(resumen, '{"v": 1, "dias": [], "proyectos": []}'::jsonb)
            || jsonb_build_object('actualizado', actualizado)
       into r;

  if r is null then
    raise sqlstate 'PT401' using
      message = 'clave',
      hint = 'La clave no existe o se quitó. Crea otra en Norata, Ajustes, Conexiones.';
  end if;
  return r;
end;
$fn$;


-- ---- Quién puede llamar a qué ----
revoke all on function public.moonbar_clave_crear() from public, anon;
revoke all on function public.moonbar_clave_quitar() from public, anon;
revoke all on function public.moonbar_clave_mia() from public, anon;
revoke all on function public.moonbar_subir(jsonb) from public, anon;
revoke all on function public.moonbar_resumen(text) from public;
grant execute on function public.moonbar_clave_crear() to authenticated;
grant execute on function public.moonbar_clave_quitar() to authenticated;
grant execute on function public.moonbar_clave_mia() to authenticated;
grant execute on function public.moonbar_subir(jsonb) to authenticated;
grant execute on function public.moonbar_resumen(text) to anon, authenticated;

-- Que la API se entere ya de que existen, sin esperar a que se reinicie.
notify pgrst, 'reload schema';
