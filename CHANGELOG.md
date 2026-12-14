# Changelog — Falaut

## v16.5.0 — 14.12.2026
### Novo: Abas — Aba 1 "📖 E-book grátis" e Aba 2 "📱 App Falaut"
**Onde:** logo abaixo do menu do topo, com dois botões grandes que ficam sempre visíveis (fixos junto com o menu).

**Aba 1 · E-book grátis:** página só do e-book "Domine Idiomas — Aprenda com Wagnerakr".
- Capa do livro desenhada em CSS (verde-floresta, borda dourada, selo "GRÁTIS" vermelho, bandeiras 🇩🇪 🇬🇧 🇧🇷). Não precisa de imagem.
- Mesmo título, lista e formulário de e-mail de antes. O formulário foi movido pra cá e continua mandando pro mesmo Formspree e liberando o botão de download.
- Embaixo, um cartão "Leu o e-book? Agora treina de verdade." com o botão **📱 Abrir o app →** (leva pra Aba 2) e o botão do grupo do WhatsApp.

**Aba 2 · App Falaut:** é o site de sempre (início, Lição do dia, Ao vivo, progresso, planos, comparação, níveis, FAQ, cadastro). A seção do e-book saiu daqui e agora mora na Aba 1.

**Qual aba abre primeiro:**
- Visitante novo → **Aba 1 (e-book)**.
- Quem já fez lição ou tem ofensiva salva, quem abre pelo app instalado (PWA) ou quem já escolheu a Aba 2 antes → abre direto no **app**.
- A última aba escolhida fica salva no aparelho (`falaut_aba_v1`).
- Links: `falautoficial.vercel.app/#ebook` abre a Aba 1, bom pra divulgar o e-book no Instagram/bio. Qualquer link interno do app (`#licao`, `#preco`, "Quero testar"…) troca pra Aba 2 sozinho.
- A aba é escolhida antes de a página aparecer, então não pisca.

**Ajuste junto:** ao pular pra uma seção (ex.: "Quero testar" → Lição do dia), o título não fica mais escondido atrás do menu do topo (`scroll-margin-top`).

**Textos novos** nos 4 idiomas do site (pt/en/es/de): `tabEbook`, `tabApp`, `ebBridgeTitle`, `ebBridgeSub`, `ebBridgeBtn`.

**Versão:** 16.4.0 → 16.5.0 no rodapé, em Configurações, no cabeçalho do PWA e nos `?v=` dos ícones.

## v16.4.0 — 14.12.2026
### Novo: "Ouvir e escolher" e "Ouvir e escrever" na Lição do dia (#licao)
- O quiz mistura 4 tipos de pergunta: Como se diz?, O que significa?, **Ouça e escolha a palavra certa** e **Ouça e escreva** (2× por lição).
- Ouvir e escrever: teclas ä ö ü ß / á ã ç…, 💡 Dica e correção tolerante (maiúscula, acento/trema, artigo, 1 letra). Se errar, as letras erradas aparecem em vermelho, o áudio repete devagar e a pergunta volta no fim da fila.
- Ofensiva e XP iguais a antes. Funciona nas trilhas DE/EN/PT, com textos nos 4 idiomas do site.
