# Changelog — Falaut

## v16.4.0 — 14.12.2026
### Novo: "Ouvir e escolher" e "Ouvir e escrever" na Lição do dia (#licao)
**Onde:** no quiz da Lição do dia, logo depois de ver as 5 palavras ("Testar").

**Como funciona:** o quiz agora mistura 4 tipos de pergunta, sorteados a cada lição:
1. **Como se diz?** (já existia): vê o emoji + tradução e escolhe a palavra.
2. **O que significa?** (já existia): ouve/vê a palavra e escolhe a tradução.
3. **🆕 Ouça e escolha a palavra certa:** só o áudio toca (botão 🔊 grande + 🐢 Devagar) e você escolhe entre 3 palavras escritas. Depois mostra a tradução. Se errar, repete a palavra devagar.
4. **🆕 Ouça e escreva o que ouviu** (aparece 2× por lição): o áudio toca e você digita.
   - Teclas de apoio pro celular: alemão `ä ö ü ß Ä Ö Ü`; português `á à â ã é ê í ó ô õ ú ç`.
   - **💡 Dica**: mostra o começo da palavra e quantas letras ela tem.
   - **Correção que ajuda, não pune**: conta como certo (com aviso) quando a diferença é só maiúscula/minúscula, só acento ou trema (aceita `ae/oe/ue/ss`), faltou só o artigo (`Hund` em vez de `der Hund`) ou tem só 1 letra errada em palavra de 5 letras ou mais. Pontuação no fim e apóstrofo do celular (’) são ignorados.
   - Se errar, a palavra certa aparece com as letras erradas marcadas em vermelho, o áudio repete devagar e a pergunta volta no fim da fila (igual aos outros tipos).
   - **Enter** confere a resposta, e um segundo Enter passa pra próxima.

**Ofensiva e XP:** não mudou nada. Terminar a lição continua marcando o dia 🔥 (+10 XP) e a lição extra continua dando +10 XP.

**Idiomas:** funciona nas 3 trilhas (alemão, inglês, português), com a voz certa de cada uma (`FalautVoz`). Textos novos traduzidos nos 4 idiomas do site (pt/en/es/de): `lcQListen`, `lcQWrite`, `lcSlow`, `lcWritePh`, `lcCheck`, `lcHint`, `lcHintTxt`, `lcTipCase`, `lcTipAccent`, `lcTipArticle`, `lcTipTypo`.

**Versão:** 16.3.0 → 16.4.0 no rodapé, em Configurações, no cabeçalho do PWA e nos `?v=` dos ícones e splash screens (força o celular a baixar a versão nova).
