# Configurações (v16.2.0): o que você precisa fazer uma vez

Sem estes passos, a tela de Configurações já abre e funciona. Algumas partes só ligam depois deles.

## 1. Subir os arquivos (obrigatório)
Na **raiz** do repositório, substitua ou adicione:
- `index.html`, `sw.js`
- `termos.html`, `privacidade.html`, `impressum.html`
- a pasta **`api/`** inteira: `excluir-conta.js` (novo) + `plano.js`, `stripe-webhook.js`, `_assinantes.js`

⚠️ **Importante:** `plano.js`, `stripe-webhook.js` e `_assinantes.js` estão hoje soltos na raiz do repositório. A Vercel só transforma em função o que está dentro de `api/`. Por isso, `/api/plano` e `/api/stripe-webhook` provavelmente não existem no site agora, e quem paga não é liberado sozinho. Com eles dentro de `api/`, isso volta a funcionar (e o botão **Restaurar assinatura** também). Depois de subir, pode apagar as cópias da raiz.

## 2. Impressum (obrigatório na Alemanha)
Abra `impressum.html` e `privacidade.html` e troque o que está em **vermelho**:
- rua e número, CEP (PLZ)
- a linha do imposto: deixe "Kleinunternehmer § 19 UStG" se for o seu caso, ou ponha a USt-IdNr.

Revise os dois textos com calma. Eles são uma boa base, mas não substituem um advogado. Um gerador como o do e-recht24.de serve para comparar.

## 3. Supabase: apagar do ranking (1 min)
Supabase → **SQL Editor** → New query → cole o conteúdo de `supabase_configuracoes.sql` → **Run**.
Isso deixa a pessoa sair do ranking quando ela desliga "Aparecer no ranking da semana".

## 4. Supabase: link de trocar senha
Supabase → **Authentication → URL Configuration**:
- **Site URL:** `https://falareal-site31.vercel.app` (ou falaut.de quando estiver no ar)
- **Redirect URLs:** adicione os mesmos endereços com `/` no fim.

## 5. Stripe: botão "Gerenciar ou cancelar assinatura"
Stripe → **Configurações → Billing → Portal do cliente** → ative cancelamento e troca de cartão → **Ativar link** → copie o link (`https://billing.stripe.com/p/login/...`).
No `index.html`, procure `SETTINGS_LINKS` e cole em `portal: ''`.
Enquanto estiver vazio, o botão abre "Fazer comentários" já com o pedido de cancelamento escrito, e você cancela à mão no Stripe.

## 6. (Opcional) Presente
Crie um Payment Link de pagamento único (ex.: 1 mês de Básico) e cole em `presente: ''`. Vazio = a linha não aparece.

## 7. (Opcional) Login com Google
Google Cloud Console → crie um OAuth Client (Web) → no Supabase: **Authentication → Providers → Google** → cole Client ID e Secret → salve.
Depois, no `index.html`, troque `const GOOGLE_LOGIN_ON = false;` por `true`.
