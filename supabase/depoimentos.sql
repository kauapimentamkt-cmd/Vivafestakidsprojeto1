-- Depoimentos do site da Viva Festa Kids. Pode rodar de novo sem perder nada.
create table if not exists public.vfk_depoimentos (
  id        uuid primary key default gen_random_uuid(),
  criado_em timestamptz not null default now(),
  nome      text not null check (char_length(btrim(nome)) between 2 and 60),
  evento    text not null default '' check (char_length(evento) <= 60),
  nota      int  not null check (nota between 1 and 5),
  texto     text not null check (char_length(btrim(texto)) between 10 and 400),
  aprovado  boolean not null default false
);
alter table public.vfk_depoimentos enable row level security;

-- Visitante só envia (sempre como não aprovado) e só vê os aprovados.
revoke all on public.vfk_depoimentos from anon, authenticated;
grant insert (nome, evento, nota, texto) on public.vfk_depoimentos to anon, authenticated;
grant select on public.vfk_depoimentos to anon, authenticated;
grant update (aprovado), delete on public.vfk_depoimentos to authenticated;

drop policy if exists "envia depoimento" on public.vfk_depoimentos;
create policy "envia depoimento" on public.vfk_depoimentos for insert to anon, authenticated with check (aprovado = false);
drop policy if exists "vê aprovados" on public.vfk_depoimentos;
create policy "vê aprovados" on public.vfk_depoimentos for select to anon, authenticated using (aprovado);
drop policy if exists "dono vê todos" on public.vfk_depoimentos;
create policy "dono vê todos" on public.vfk_depoimentos for select to authenticated using ((select public.vfk_is_admin()));
drop policy if exists "dono aprova" on public.vfk_depoimentos;
create policy "dono aprova" on public.vfk_depoimentos for update to authenticated using ((select public.vfk_is_admin())) with check ((select public.vfk_is_admin()));
drop policy if exists "dono apaga" on public.vfk_depoimentos;
create policy "dono apaga" on public.vfk_depoimentos for delete to authenticated using ((select public.vfk_is_admin()));

-- Freio contra robô: no máximo 15 envios a cada 10 minutos.
create or replace function public.vfk_freio_depoimentos() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.vfk_depoimentos where criado_em > now() - interval '10 minutes') >= 15 then
    raise exception 'muitos envios seguidos, tente de novo em alguns minutos';
  end if;
  return new;
end;
$$;
revoke all on function public.vfk_freio_depoimentos() from public, anon, authenticated;
drop trigger if exists vfk_freio_depoimentos on public.vfk_depoimentos;
create trigger vfk_freio_depoimentos before insert on public.vfk_depoimentos
  for each row execute function public.vfk_freio_depoimentos();

notify pgrst, 'reload schema';
