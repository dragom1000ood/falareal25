-- Falaut v16.2.0 — Configurações → Privacidade
-- Supabase → SQL Editor → New query → cole tudo → Run (uma vez só).
-- Deixa cada pessoa APAGAR a própria linha do ranking
-- (quando ela desliga "Aparecer no ranking da semana").

drop policy if exists "ranking: apagar o meu" on public.ranking_semanal;
create policy "ranking: apagar o meu" on public.ranking_semanal
  for delete to authenticated using (auth.uid() = user_id);
