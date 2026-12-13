const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || 'Erreur base de données');
  return j.result;
}

// Vérifie la signature Telegram et que l'utilisateur est bien admin
function isAdmin(initData) {
  const bot = process.env.BOT_TOKEN;
  if (!bot || !initData) return false;
  const p = new URLSearchParams(initData);
  const hash = p.get('hash') || '';
  p.delete('hash');
  const check = [...p].map(([k, v]) => k + '=' + v).sort().join('\n');
  const secret = crypto.createHmac('sha256', 'WebAppData').update(bot).digest();
  const sig = crypto.createHmac('sha256', secret).update(check).digest('hex');
  if (sig.length !== hash.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(hash))) return false;
  if (Date.now() / 1000 - Number(p.get('auth_date')) > 86400) return false;
  const id = String(JSON.parse(p.get('user') || '{}').id);
  return (process.env.ADMIN_IDS || '').split(',').map(s => s.trim()).includes(id);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const admin = isAdmin(req.headers['x-init-data']);
    if (req.method === 'GET') {
      const saved = URL_ ? await redis(['GET', 'content']) : null;
      return res.status(200).json({ admin, content: saved ? JSON.parse(saved) : null });
    }
    if (req.method !== 'POST') return res.status(405).end();
    if (!admin) return res.status(403).json({ error: 'Accès refusé (rouvre l’app depuis Telegram)' });
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    if (body.length > 900000) return res.status(413).json({ error: 'Trop d’images, supprime-en quelques-unes' });
    await redis(['SET', 'content', body]);
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
