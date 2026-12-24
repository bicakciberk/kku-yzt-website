create type public.app_role as enum ('editor');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Kullanıcı kendi yetkisini görür" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

insert into public.user_roles (user_id, role)
select id, 'editor'::public.app_role from auth.users
on conflict do nothing;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- İçerik tabloları: yazma yalnızca editörlere
alter policy "Girişli kullanıcı ekler" on public.events with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli kullanıcı günceller" on public.events using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli kullanıcı siler" on public.events using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli kullanıcı ekler" on public.team_members with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli kullanıcı günceller" on public.team_members using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli kullanıcı siler" on public.team_members using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli kullanıcı ekler" on public.social_posts with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli kullanıcı günceller" on public.social_posts using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli kullanıcı siler" on public.social_posts using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli ortak ekler" on public.partners with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli ortak düzenler" on public.partners using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli ortak siler" on public.partners using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli departman ekler" on public.departments with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli departman düzenler" on public.departments using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli departman siler" on public.departments using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli bilgi ekler" on public.daily_facts with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli bilgi düzenler" on public.daily_facts using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli bilgi siler" on public.daily_facts using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli kilometre taşı ekler" on public.timeline_milestones with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli kilometre taşı düzenler" on public.timeline_milestones using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli kilometre taşı siler" on public.timeline_milestones using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli günceller" on public.hero_poster using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli günceller" on public.site_content using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));

-- Gelen kutuları: okuma ve yönetim yalnızca editörlere
alter policy "Girişli okur" on public.applications using ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli günceller" on public.applications using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli siler" on public.applications using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli okur" on public.contact_messages using ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli günceller" on public.contact_messages using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli siler" on public.contact_messages using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli YZT Kart başvurularını okur" on public.yzt_card_applications using ((select public.has_role((select auth.uid()), 'editor')));
alter policy "Girişli YZT Kart başvurularını günceller" on public.yzt_card_applications using ((select public.has_role((select auth.uid()), 'editor'))) with check ((select public.has_role((select auth.uid()), 'editor')) and status = any (array['Bekliyor'::text, 'Onaylandı'::text, 'Teslim Edildi'::text]));
alter policy "Girişli YZT Kart başvurularını siler" on public.yzt_card_applications using ((select public.has_role((select auth.uid()), 'editor')));

alter policy "Girişli kayıtları görür" on public.activity_log using ((select public.has_role((select auth.uid()), 'editor')));

-- Site görselleri: doğrudan okuma yalnızca editörlere
drop policy "Site medyası okunur" on storage.objects;
create policy "Site medyası okunur" on storage.objects
  for select to authenticated
  using (bucket_id = 'site-media' and (select public.has_role((select auth.uid()), 'editor')));

do $$
begin
  if exists (select 1 from pg_policies where roles && array['public', 'anon']::name[] and concat(qual, ' ', with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') then
    raise exception 'a policy that calls has_role still applies to anon';
  end if;
end $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;