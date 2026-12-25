-- Depoimentos entram no site na hora, com qualquer nota. Roda depois de depoimentos.sql.
-- Os donos leem tudo no painel, mas não conseguem esconder nem apagar.
alter table public.vfk_depoimentos alter column aprovado set default true;

drop policy if exists "envia depoimento" on public.vfk_depoimentos;
create policy "envia depoimento" on public.vfk_depoimentos for insert to anon, authenticated with check (aprovado = true);

drop policy if exists "dono aprova" on public.vfk_depoimentos;
drop policy if exists "dono apaga" on public.vfk_depoimentos;
revoke update (aprovado) on public.vfk_depoimentos from authenticated;
revoke update, delete on public.vfk_depoimentos from anon, authenticated;

-- Sem conferência antes, o banco barra link, contato e palavrão. A nota nunca é motivo.
create or replace function public.vfk_freio_depoimentos() returns trigger
language plpgsql security definer set search_path = '' as $$
declare t text := lower(new.nome || ' ' || new.evento || ' ' || new.texto);
begin
  if (select count(*) from public.vfk_depoimentos where criado_em > now() - interval '10 minutes') >= 15 then
    raise exception 'vfk: Muitos envios seguidos. Tente de novo em alguns minutos.';
  end if;
  if t ~ '(https?:|www\.|\.com\y|\.br\y|@|(\d[\s().-]*){9,})' then
    raise exception 'vfk: Tire links, telefones e e-mails do depoimento.';
  end if;
  if t ~ '\y(porra|caralho|merda|bosta|puta|putas|puto|fdp|viado|buceta|cu|cuz[aã]o|arrombad[oa]s?|foder|foda-se|fud[ei]r?|desgra[cç]ad[oa]s?)\y' then
    raise exception 'vfk: Conte como foi sem usar palavrão, por favor.';
  end if;
  return new;
end;
$$;
revoke all on function public.vfk_freio_depoimentos() from public, anon, authenticated;
notify pgrst, 'reload schema';
