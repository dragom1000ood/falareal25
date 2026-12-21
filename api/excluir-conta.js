// Falaut v16.2.0 — POST /api/excluir-conta
// A pessoa logada pede pra excluir a própria conta (DSGVO, Art. 17).
// O site manda o token de login; a gente confere quem é, apaga os dados
// dessa pessoa nas tabelas e depois apaga o usuário no Supabase Auth.
// Precisa: SUPABASE_SERVICE_ROLE_KEY na Vercel (já existe por causa do lembrete).
// A tabela "assinantes" (quem pagou) NÃO é apagada aqui: o registro do
// pagamento tem de ficar guardado por causa da contabilidade (§147 AO).

const URL_BASE = (process.env.SUPABASE_URL || 'https://furrxamrtfzmmwhxbtdq.supabase.co').replace(/\/$/, '');
const ANON = process.env.SUPABASE_ANON_KEY || 'sb_publishable_aM05KuKfvG-MEJiRJqdQQA_NPfsD--j';

function svcHeaders(key) {
  return { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
}

// apaga as linhas da pessoa numa tabela; se a tabela não existir, segue em frente
async function wipe(key, table, column, id) {
  const res = await fetch(URL_BASE + '/rest/v1/' + table + '?' + column + '=eq.' + encodeURIComponent(id), {
    method: 'DELETE', headers: svcHeaders(key)
  });
  if (!res.ok && res.status !== 404) {
    const txt = await res.text().catch(() => '');
    // 42P01 = tabela não existe → tudo bem
    if (!/42P01|does not exist|Could not find/i.test(txt)) throw new Error(table + ' ' + res.status + ': ' + txt);
  }
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).end(); }
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return res.status(503).json({ ok: false, error: 'not_configured' });

  const auth = String(req.headers.authorization || '');
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token || token.length > 4000) return res.status(401).json({ ok: false });

  try {
    // 1) quem está pedindo?
    const who = await fetch(URL_BASE + '/auth/v1/user', { headers: { apikey: ANON, Authorization: 'Bearer ' + token } });
    if (!who.ok) return res.status(401).json({ ok: false });
    const u = await who.json().catch(() => null);
    const id = u && u.id;
    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return res.status(401).json({ ok: false });

    // 2) dados do app
    await wipe(key, 'user_progress', 'id', id);
    await wipe(key, 'ranking_semanal', 'user_id', id);
    await wipe(key, 'profiles', 'id', id);

    // 3) a conta em si
    const del = await fetch(URL_BASE + '/auth/v1/admin/users/' + id, { method: 'DELETE', headers: svcHeaders(key) });
    if (!del.ok && del.status !== 404) throw new Error('auth ' + del.status + ': ' + (await del.text().catch(() => '')));

    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('excluir-conta', e.message);
    return res.status(500).json({ ok: false });
  }
};
