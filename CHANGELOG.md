# Changelog — Falaut

## v16.13.0 — 30.12.2026
### Mudado: preços mais limpos
- **Na página (`#preco`):** fica só o plano Grátis, com o aviso dos 7 dias e o botão "Ver os planos pagos, a partir de €19/mês".
- **Tela de planos (`#planos`):** abre à parte com Grátis, Básico e Premium, o aviso dos 7 dias e a nota de Fundador/Anual. "Voltar", ou o voltar do celular, devolve a pessoa ao ponto onde estava.
- Os links "Ver planos" dos recursos travados abrem direto a tela de planos. No celular, o Básico aparece primeiro nela.
- O link `/#planos` abre essa tela direto. Textos novos em pt/en/es/de. Preços e links de pagamento não mudaram.

**Versão:** 16.12.0 → 16.13.0 (rodapé, Configurações, PWA, `?v=` das imagens, `sw.js`).

## v16.12.0 — 30.12.2026
### Retirado: tema de Natal
- Saíram a neve, as luzinhas, a árvore com a palavra do dia, o cartão de Feliz Natal da aba E-book e o mascote com gorro.

### Novo: Feliz Ano-Novo
Onde: no alto das duas abas (`#ano-novo`).
- Cartão com o cumprimento no idioma que a pessoa estuda, botão de ouvir e uma mensagem pra 2027, nos 4 idiomas do site.
- Em alemão, até 31/12 aparece "Guten Rutsch!" e, a partir de 01/01, "Frohes neues Jahr!".
- Some sozinho depois de 06/01/2027. Datas em `FALAUT_ANO`, logo abaixo do `<body>`.

### Novo: ilustrações do Wagizitoo e do Mini Wagizitoo
- `falaut-topo.webp`: topo da aba App, no lugar do mascote antigo.
- `mini-livro.webp`: aba E-book, no convite "Leu o e-book? Agora treina de verdade."
- `mini-parabens.webp`: tela de fim da lição.
- `falaut-oi.webp`: seção do e-mail, no fim da página.
- `falaut-rosto.webp`: rosto redondo na lição e nas faixas do CEO.

### Corrigido
- **Aba E-book:** em celular estreito, o texto e o formulário passavam da borda da tela. Agora respeitam a margem.

**Pode apagar do GitHub (opcional):** `mascote-cabeca.webp`, `mascote-natal.webp` e os quatro `cartao-natal-*.webp`.

**Versão:** 16.11.0 → 16.12.0 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.11.0 — 29.12.2026
### Novo: mini teste de nível no topo
Onde: aba App, logo depois do texto de apresentação (`#teste-nivel`).
- **Até 8 perguntas** de completar a frase, 2 por nível (A1, A2, B1, B2), com perguntas próprias pra alemão, inglês e português. Tem a opção "Não sei".
- **Para sozinho:** quem erra as 2 perguntas de um nível já vê o resultado.
- **Resultado:** 0 a 2 acertos = A1, 3 a 4 = A2, 5 a 6 = B1, 7 a 8 = B2. A1 vai pra Lição do dia; os outros abrem a trilha de gramática no nível certo.
- **Fica salvo** (`falaut_nivel_v1`) e dá pra refazer. Textos em pt/en/es/de. Pra editar as perguntas: `NIVEL` no index.html.
- O botão "Quero testar" da barra do topo (computador) leva pro teste.
- Os botões "Quero testar agora" e "ver os 4 níveis" saíram do topo: o teste ocupa esse lugar.

### Mudado: frase do topo
- Agora é "Você estudou alemão. Aí o alemão respondeu. Und du so: „Wie bitte?“", com versão pra inglês e português, nos 4 idiomas do site.

**Versão:** 16.10.1 → 16.11.0 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.10.1 — 29.12.2026
### Mudado: apresentação de volta ao topo
- **Aba App:** a página começa de novo com "O alemão que te ensinam pra prova" e o mascote. A Lição do dia (`#licao`) vem depois da apresentação, com o título e o texto de antes.
- **Continuam da v16.10.0:** a primeira palavra já aberta pra quem nunca estudou, a linha de emojis e o convite no fim da lição.

**Versão:** 16.10.0 → 16.10.1 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.10.0 — 29.12.2026
### Novo: lição no topo e convite no fim
- **Lição no topo:** na aba App, a Lição do dia (`#licao`) agora vem antes de tudo. O texto de apresentação, o mascote e o grupo ficam logo abaixo dela.
- **Primeira visita:** quem nunca estudou já vê a primeira palavra, com "Ouvir" e "Próxima", sem tela de entrada.
- **Quem já estuda:** as 5 palavras escondidas viraram uma linha de emojis, e o botão "Começar lição" ficou mais perto do topo.
- **Convite no fim da lição:** "Gostou? Salve sua ofensiva", com "Criar conta e salvar" (abre a janela já em Criar conta) e o link do grupo do WhatsApp.
- **Quem já tem conta** vê só o convite do grupo. Quem já tocou no link do grupo não vê esse link de novo naquele aparelho (`falaut_grupo_ok`).
- Textos em pt/en/es/de.

### Corrigido
- Aviso de ofensiva em risco dizia "1 dias". Com 1 dia, agora ele não mostra o número.

**Versão:** 16.9.2 → 16.10.0 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.9.2 — 29.12.2026
### Corrigido: cabeçalho cortado no celular e no tablet
Onde: barra do topo, nas duas abas.
- **Celular estreito (até 374 px):** o botão de instalar o app ficava cortado na borda e a página passava da tela. Agora cabe tudo.
- **Celulares em geral (até 430 px):** o logo não cola mais nas bandeiras.
- **Tela muito pequena (até 345 px):** aparece só o ícone do logo, sem o nome.
- **Tablet em pé (641 a 860 px):** o botão "Quero testar" sai do topo, porque empurrava a barra pra fora. A aba App leva pro mesmo lugar.

**Versão:** 16.9.1 → 16.9.2 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.9.1 — 27.12.2026
### Retirado: Retrospectiva do aluno
- **Lição do dia (`#licao`):** saiu o botão "Sua Retrospectiva".
- **Configurações → Perfil:** saiu a linha "Minha Retrospectiva".
- **Tela da retrospectiva:** saiu por inteiro (slides, imagem pra compartilhar e textos em pt/en/es/de).
- **Link `/#retrospectiva`:** quem abrir um link antigo cai na aba App normal.
- Ofensiva, lições, XP e progresso dos alunos não mudam: a retrospectiva só lia esses dados.

**Versão:** 16.9.0 → 16.9.1 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.9.0 — 25.12.2026
### Novo: treino do dia (escolher e escrever se revezam)
Onde: aba App, Lição do dia (`#licao`). O treino muda a cada lição, então quem faz uma por dia vê um diferente todo dia:
- **👆 Só escolher:** as 5 palavras são de tocar na resposta certa. No final, a pessoa monta a frase tocando nas palavras. Não digita nada.
- **👆✍️ Escolher e escrever:** 3 palavras de escolher, depois 2 de ouvir e escrever. Monta a frase e depois escreve ela inteira.
- **✍️👆 Escrever e escolher:** 2 palavras de ouvir e escrever, depois 3 de escolher. Escreve as palavras da frase e depois monta.
- **Montar a frase (exercício novo):** a pessoa ouve a frase e toca nas palavras na ordem. Tem 2 palavras a mais pra confundir. Tocar numa palavra já usada tira ela. Depois de 2 erros a frase aparece e dá pra seguir.
- **A tela inicial mostra o treino de hoje**, e a tela de lição feita mostra o de amanhã.
- **Errou uma palavra:** ela volta no fim do grupo dela (escolher ou escrever), sem misturar os dois.
- **Depois das 30 lições** a rotação anda um passo, e a mesma lição volta com outro treino.
- Textos em pt/en/es/de. Pra mudar a ordem: `ROTACAO` no index.html. Pra mudar o que cai em cada treino: `TREINO`.

**Versão:** 16.8.0 → 16.9.0 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.8.0 — 25.12.2026
### Novo: frase do dia (a pessoa escreve uma frase de 5 palavras)
Onde: aba App, Lição do dia (`#licao`), logo depois do teste das 5 palavras.
- **1. Conhecer:** as 5 palavras da frase aparecem com tradução. Tocar numa palavra faz ela falar.
- **2. Ouvir e escrever:** a pessoa ouve e escreve cada palavra pequena, e a frase vai se preenchendo. As palavras que ela já treinou na lição entram prontas.
- **3. Formar a frase:** ela escreve a frase inteira, com a tradução na tela e o áudio (normal e devagar).
- **Correção palavra por palavra:** mostra o que faltou e avisa quando só a ordem está errada. Maiúscula, acento/trema e uma letra trocada passam, com aviso.
- **Depois de 2 erros** a frase aparece e dá pra tentar de novo ou terminar. O botão Dica revela uma palavra por vez.
- **30 frases por idioma** (alemão, inglês e português), uma pra cada lição. Pra editar: `FRASES` no index.html.
- A ofensiva 🔥 agora conta depois da frase. A frase também aparece na tela de lição feita.
- Textos da seção trocados de "2 minutos" pra "5 palavras + 1 frase" (pt/en/es/de).

**Versão:** 16.7.2 → 16.8.0 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.7.2 — 24.12.2026
### Mudado: personagens de Natal recortados + cartão de Feliz Natal
- **Topo da aba App:** entrou a ilustração recortada (sem fundo), com o F do Falaut no moletom (`mascote-natal.webp`). Fica até 06/01.
- **Aba E-book:** cartão "Feliz Natal" logo abaixo do e-book em 4 versões (pt/en/es/de). Troca junto com o idioma do site (`cartao-natal-pt.webp`, `-en`, `-es`, `-de`). Fica até 31/12.
- O símbolo ® foi retirado do cartão na versão do site.

**Versão:** 16.7.1 → 16.7.2 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.7.1 — 24.12.2026
### Mudado: imagem de Natal no topo da aba App
- **Saiu** o gorro desenhado por cima do mascote.
- **Entrou** a ilustração natalina só com os personagens (ele e o esquilo), sem nome (`mascote-natal.webp`, na raiz). Aparece só nas datas do tema; em 07/01 volta o mascote normal sozinho.
- Se o arquivo da imagem faltar no servidor, o site mostra o mascote normal.
- A imagem também é guardada pro modo offline (`sw.js`).

**Versão:** 16.7.0 → 16.7.1 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

## v16.7.0 — 24.12.2026
### Novo: tema de Natal (liga e desliga sozinho)
Onde: topo do site, nas duas abas (E-book e App). Fica no ar de **24/12/2026 a 06/01/2027**; no dia 07/01 o site volta ao normal sem precisar subir nada.
- **Luzinhas** embaixo do menu, piscando devagar nas cores da marca.
- **Neve leve** só no topo da página e atrás do texto. O botão do floco (❄) liga e desliga, e o aparelho lembra a escolha.
- **Cartão com a palavra do dia:** uma palavra de fim de ano por dia (14 no total), com botão de ouvir. Segue o idioma que a pessoa está aprendendo (de/en/pt) e traduz pra língua da interface (pt/en/es/de).
- **Saudação que muda com a data:** Feliz Natal (24 a 26/12), Boas festas (27 a 31/12), Feliz Ano-Novo (01 a 06/01).
- **Gorro de Natal no mascote** do topo da aba App. A imagem original não foi alterada.
- Quem usa "reduzir movimento" no celular vê o tema parado e sem neve.
- **Pra usar no ano que vem:** trocar as duas datas em `FALAUT_NATAL`, logo depois do `<body>` no index.html.

**Versão:** 16.6.0 → 16.7.0 (rodapé, Configurações, PWA, `?v=` dos ícones, `sw.js`).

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
