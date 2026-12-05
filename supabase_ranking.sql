-- Falaut v16.1.0 — Ranking da semana
-- Supabase → SQL Editor → New query → cole tudo → Run (uma vez só).

create table if not exists public.ranking_semanal (
  user_id    uuid not null references auth.users(id) on delete cascade,
  semana     text not null,                 -- ex.: 2026-W49 (zera toda segunda)
  apelido    text check (char_length(apelido) <= 20),
  avatar     text check (char_length(avatar) <= 8),
  cor        text check (char_length(cor) <= 9),
  xp         integer not null default 0 check (xp between 0 and 50000),
  updated_at timestamptz not null default now(),
  primary key (user_id, semana)
);

alter table public.ranking_semanal enable row level security;

-- todo mundo pode ver o ranking
drop policy if exists "ranking: ler" on public.ranking_semanal;
create policy "ranking: ler" on public.ranking_semanal
  for select to anon, authenticated using (true);

-- cada pessoa só grava a própria linha
drop policy if exists "ranking: inserir o meu" on public.ranking_semanal;
create policy "ranking: inserir o meu" on public.ranking_semanal
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "ranking: atualizar o meu" on public.ranking_semanal;
create policy "ranking: atualizar o meu" on public.ranking_semanal
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create index if not exists ranking_semanal_semana_xp on public.ranking_semanal (semana, xp desc);

-- atualização ao vivo do ranking
alter publication supabase_realtime add table public.ranking_semanal;
