import jwt from 'jsonwebtoken';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const METABASE_SITE_URL = process.env.METABASE_SITE_URL;
  const METABASE_EMBED_SECRET = process.env.METABASE_EMBED_SECRET;
  const DASHBOARD_ID = process.env.DASHBOARD_ID;

  if (!METABASE_SITE_URL || !METABASE_EMBED_SECRET || !DASHBOARD_ID) {
    return res.status(500).json({ error: 'Missing env vars' });
  }

  const payload = {
    resource: { dashboard: parseInt(DASHBOARD_ID) },
    params: {},
    exp: Math.round(Date.now() / 1000) + 10 * 60,
  };

  const token = jwt.sign(payload, METABASE_EMBED_SECRET);
  const iframeUrl = `${METABASE_SITE_URL}/embed/dashboard/${token}#bordered=true&titled=true`;

  return res.status(200).json({ iframeUrl });
}
