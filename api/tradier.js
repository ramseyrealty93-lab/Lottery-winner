export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { path, token, env, ...params } = req.query;
  if (!path || !token) return res.status(400).json({ error: 'Missing path or token' });

  const base = env === 'live'
    ? 'https://api.tradier.com/v1'
    : 'https://sandbox.tradier.com/v1';

  const url = new URL(base + path);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const response = await fetch(url.toString(), {
    headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
  });

  const data = await response.json();
  return res.status(response.status).json(data);
}
