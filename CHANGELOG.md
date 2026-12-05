# Changelog

## v16.1.0 — 05.12.2026

### Novo: seção "Ao vivo agora" (#ao-vivo)
Fica logo depois da **Lição do dia**.

- **Estudando agora:** um ponto verde pulsando mostra quantas pessoas estão com o site aberto neste momento e em qual idioma (🇩🇪 / 🇬🇧 / 🇧🇷). Usa o *Realtime Presence* do Supabase e não precisa de tabela. Quando só a pessoa está online, aparece "só você por aqui agora. Chama alguém do grupo 😉".
- **Acabou de acontecer:** quando alguém termina a lição do dia, aparece na hora para todo mundo que está online, por exemplo "Ana terminou a lição de alemão 🇩🇪". Usa o *Realtime Broadcast* (sem tabela). O nome vem do apelido do avatar e, sem apelido, aparece "Alguém".
- **Ranking da semana:** top 10 por XP ganho na semana, que zera toda segunda-feira. Atualiza ao vivo, com 🥇🥈🥉 e a linha da própria pessoa destacada. Só aparece no ranking quem está logado. Quem não está logado vê o XP da semana e um botão "Entrar pra aparecer no ranking", que abre o login.
  - XP da semana = XP total agora − XP total no começo da semana (salvo em `falaut_week_v1`, que também sincroniza na nuvem).
  - Precisa da tabela `ranking_semanal` (arquivo `supabase_ranking.sql`). Sem a tabela, o card mostra "O ranking abre em breve." e nada quebra.
- Textos nos 4 idiomas da interface (pt, en, es, de).
- A conexão ao vivo só abre quando a seção aparece na tela (ou depois de 4 s), para não pesar a abertura do site.

### Removido: conversa ao vivo de 30 min
- A seção antiga "Conversa ao vivo" (€50 / 30 min, com formulário de horário) saiu do site, junto com o código do formulário e o link de pagamento `aoVivo`.
- O item "1 conversa ao vivo comigo por mês (30 min)" saiu do plano Premium nos três blocos de preço.

### Alterado: Premium €39 → €29/mês
- O Premium agora custa €29/mês: tudo do Básico + tira-dúvidas e correção de áudio no WhatsApp + plano de estudo.
- **Link do Stripe:** o link antigo cobrava €39. Por isso, `PLAN_LINKS.premium` ficou vazio, e até você colar o novo link de €29 o botão "Quero o Premium" leva para o #comecar.

### Técnico
- `finish()` da lição do dia chama `window.falautLiveEvent('licao', idioma)`.
- `addXP()` e `applyInterfaceLanguage()` ganharam um "envelope" que atualiza o ranking/textos. O comportamento original não mudou.
- Versão no rodapé: v16.0.1 → v16.1.0.
