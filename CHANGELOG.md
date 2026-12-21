# Changelog — Falaut

## v16.6.0 — 21.12.2026
### Novo: modo offline
Onde: site inteiro. Depois da primeira visita com internet, o app abre e funciona sem rede.
- **Tudo baixado de uma vez** (`sw.js`): app, fontes, login, mascote, e-book e páginas legais. Se um arquivo essencial falhar, a versão antiga continua valendo.
- **Fontes e login no próprio site:** `falaut-fontes.css` e `falaut-supabase.js` (antes vinham do Google e do jsDelivr).
- **Conta lembrada:** sem internet, a pessoa continua aparecendo logada.
- **Plano pago offline por 14 dias** desde a última confirmação. Se o servidor responder que o plano acabou, o acesso sai na hora. Pra mudar o prazo: `PLANO_DIAS_OFFLINE` no index.html.
- **Progresso:** fica no aparelho e se junta com o da nuvem quando a internet volta.
- **Avisos** (`pwa.js`): "Pronto pra usar offline", "Modo offline" e "De volta online", em pt/en/es/de. O ranking avisa que precisa de internet.
- **Voz:** offline usa a voz instalada no celular.

### Corrigido
- **Página errada offline:** abrir Termos, Privacidade etc. gravava essa página por cima do app salvo.
- **Pasta `api/`:** `plano.js`, `excluir-conta.js`, `stripe-webhook.js` e `_assinantes.js` estavam só na raiz do GitHub. Precisam estar dentro de `api/`.
- **Sair da conta sem internet** agora funciona.
- **Privacidade:** texto sobre Google Fonts atualizado (as fontes agora são locais).

**Versão:** 16.5.4 → 16.6.0 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.5.4 — 19.12.2026
### Mudado: texto da seção do e-book (Aba 1) — menos cara de venda
Onde: Aba 1 (#aba-ebook) e o nome da própria aba, nas 4 línguas da interface (pt/en/es/de).
- **Aba:** "📖 E-book grátis" → "📖 O e-book".
- **Kicker:** "Presente grátis" → "Pra começar ou continuar".
- **Título:** "Pra começar o estudo — ou continuar de onde você está".
- **Texto:** "Um e-book que um brasileiro escreveu a partir das próprias experiências estudando idiomas: o que deu errado, o que deu certo e o que ele faria de novo."
- **Lista:** sem "estratégias testadas" nem "10 frases motivacionais"; agora fala do que funcionou na prática, do checklist diário e de quem escreveu.
- **Botão:** "Quero meu e-book grátis" → "Receber o e-book".
- **Nota do formulário:** "É de graça: o e-mail é só pra te enviar o arquivo."
- **Capa ilustrada:** selo "GRÁTIS" → "DE UM BR".
- Formulário, Formspree e download do PDF continuam iguais.

**Versão:** 16.5.3 → 16.5.4 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.5.3 — 16.12.2026
### Corrigido: plano pago não era liberado e "Excluir conta" dava erro
- `plano.js`, `stripe-webhook.js`, `excluir-conta.js` e `_assinantes.js` agora ficam na pasta **`api/`**. Na raiz, a Vercel não os executa, e os endereços davam 404.
- `/api/stripe-webhook`: recebe o aviso do Stripe e grava quem pagou.
- `/api/plano`: no login, libera o plano pelo e-mail do pagamento.
- `/api/excluir-conta`: Configurações → Excluir conta.
- As cópias antigas desses 4 arquivos na raiz podem ser apagadas.

**Versão:** 16.5.2 → 16.5.3 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.5.2 — 16.12.2026
### Corrigido: às vezes o áudio não tocava
Onde: Lição do dia (#licao), "Ouvir este nível" e os exemplos dos 4 níveis.
- **Voz online travada:** se a voz não começar em 2,5 s, o app tenta sozinho a voz do aparelho e depois a voz padrão. Antes ficava mudo.
- **Toques rápidos:** só o último toque fala. Antes a palavra repetia ou era engolida.
- **iPhone:** o desbloqueio do som não é mais cancelado pelo próprio primeiro toque, e a fala sai direto no toque.
- **Voltar pro app** (tela bloqueada, outro app): a fila de voz é limpa.
- **Aviso na tela:** se nada funcionar, aparece uma mensagem com o que fazer (pt/en/es/de).
- **mp3 que não existem:** os níveis procuravam arquivos em `/audio` que dão 404. Agora usam a voz direto. Quando subir os mp3, troque `TEM_MP3` pra `true` no index.html.

**Versão:** 16.5.1 → 16.5.2 (rodapé, Configurações, PWA, `?v=` dos ícones). `sw.js`: cache 16.3.0 → 16.5.2.

## v16.5.1 — 14.12.2026
### Novo: link do Wagzitoo (CEO) → https://linktr.ee/wagzitoo
Leva pro Linktree com TikTok, YouTube e Instagram. Aparece em 3 lugares, sempre abrindo numa aba nova:
1. **Rodapé (todas as páginas):** cartão "Wagzitoo · CEO do Falaut — TikTok · YouTube · Instagram", com a foto do mascote e uma seta.
2. **Aba 1 (E-book):** embaixo do cartão "Leu o e-book?", aparece "Quem escreveu: Wagzitoo, CEO do Falaut — Me segue no TikTok, YouTube e Instagram".
3. **Configurações → Suporte:** linha nova "Wagzitoo (CEO): TikTok, YouTube, Instagram", logo abaixo do Grupo no WhatsApp.

Textos nos 4 idiomas do site (pt/en/es/de): `ceoName`, `ceoSub`, `stCeo`, `ebAuthor`, `ebAuthorSub`.

**Versão:** 16.5.0 → 16.5.1 (rodapé, Configurações, PWA e `?v=` dos ícones).

## v16.5.0 — 14.12.2026
### Novo: Abas — Aba 1 "📖 E-book grátis" e Aba 2 "📱 App Falaut"
- Aba 1: página do e-book com capa desenhada, formulário de e-mail e o cartão "Leu o e-book? → Abrir o app".
- Aba 2: o site/app de sempre (a seção do e-book foi pra Aba 1).
- Visitante novo abre no e-book. Quem já estudou, quem usa o PWA ou quem escolheu o app antes abre no app. A escolha fica salva (`falaut_aba_v1`).
- O link `/#ebook` abre a Aba 1, e os links internos do app trocam pra Aba 2 sozinhos.
- Ao pular pra uma seção, o título não fica mais escondido atrás do menu.

## v16.4.0 — 14.12.2026
### Novo: "Ouvir e escolher" e "Ouvir e escrever" na Lição do dia (#licao)
- O quiz mistura 4 tipos de pergunta: Como se diz?, O que significa?, Ouça e escolha a palavra certa e Ouça e escreva (2× por lição).
- Ouvir e escrever: teclas ä ö ü ß / á ã ç…, 💡 Dica e correção tolerante (maiúscula, acento/trema, artigo, 1 letra).
- Ofensiva e XP iguais a antes. Funciona nas trilhas DE/EN/PT.
