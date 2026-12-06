# Changelog

## v16.2.0 — 06.12.2026

### Novo: tela de Configurações (estilo Duolingo)
Abre pela **engrenagem ⚙️** no topo (ao lado do seletor de idioma), pelo botão **⚙️ Configurações** na janela "Sua conta" (quando logado), pelo link **Configurações** no rodapé e pelo endereço `/#configuracoes`. Desliza da direita; no celular ocupa a tela toda. Fecha no ✕, tocando fora ou com Esc.

- **Conta:** mostra o e-mail logado. **Trocar senha** manda um link por e-mail; ao voltar pelo link, as Configurações abrem sozinhas no campo de senha nova. Sem login: botão "Entrar ou criar conta". **Continuar com Google** fica pronto, mas escondido até `GOOGLE_LOGIN_ON = true`.
- **Perfil:** **Nível no LinkedIn** (escolhe A1–C2 e abre o "Adicionar certificação" do LinkedIn já preenchido com o idioma atual e "Falaut") e **Convidar amigos** (copia o link de convite com o código da pessoa).
- **Privacidade:** dois interruptores, **Aparecer no ranking da semana** (desligado = apaga a própria linha do ranking e para de mandar XP) e **Mostrar meu nome no "Acabou de acontecer"** (desligado = aparece "Alguém" 🙂). Ficam salvos em `falaut_privacy_v1`, que também sincroniza na nuvem. Também tem **Baixar meus dados** (arquivo .json), **Apagar progresso deste aparelho** (sai da conta antes, pra não apagar a nuvem) e **Excluir minha conta** (pede confirmação e a palavra EXCLUIR, chama `/api/excluir-conta`).
- **Assinatura:** selo com o plano atual (grátis / teste grátis com dias restantes / ativa), **Gerenciar ou cancelar assinatura** (portal do Stripe; sem link, abre "Fazer comentários" com o pedido pronto), **Dar o Falaut de presente** (só aparece com link), **Ver planos** e **Restaurar assinatura** (confere de novo no Stripe pelo e-mail logado).
- **Suporte:** Central de Ajuda (vai pro FAQ), Fazer comentários (abre o formulário 🐞), Grupo no WhatsApp e **Sair**.
- **Rodapé da tela:** Termos de uso, Política de privacidade, Impressum, Política de reembolso e Agradecimentos.
- Textos nos 4 idiomas da interface (pt, en, es, de).

### Novo: "Esqueci minha senha" na janela de login
Usa o e-mail digitado no campo e manda o link de nova senha.

### Novo: páginas legais
- `/impressum.html` (§ 5 DDG), `/privacidade.html` (Datenschutzerklärung, em alemão com resumo em português) e `/termos.html` (em português).
- Links no rodapé do site, nas 3 trilhas.
- ⚠️ Endereço e linha do imposto no Impressum/Datenschutz estão em vermelho para você preencher.

### Novo: `/api/excluir-conta`
Confere o login, apaga `user_progress`, `ranking_semanal` e `profiles` da pessoa e depois a conta no Supabase Auth. A tabela `assinantes` fica (contabilidade).

### Corrigido: funções de pagamento fora da pasta `api/`
`plano.js`, `stripe-webhook.js` e `_assinantes.js` estavam na raiz do repositório, onde a Vercel não os executa. Agora vêm dentro de `api/`.

### Técnico
- Ranking: `upsertMine()` respeita a privacidade; nova `window.falautRankRefresh()`. Precisa da policy de delete em `supabase_configuracoes.sql`.
- Feed ao vivo: `falautLiveEvent` manda nome vazio quando a pessoa desligou o nome.
- No celular (≤480 px), o botão "Instalar app" do topo vira só ícone, para caber a engrenagem.
- Links do rodapé quebram linha no celular.
- `sw.js`: `CACHE_VERSION` → `falaut-v16.2.0` (o app instalado pega a versão nova).
- Versão no rodapé: v16.1.0 → v16.2.0.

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
