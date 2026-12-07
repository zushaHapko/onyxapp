// Cloudflare Worker: football-data.org proxy (CORS). A kulcsot az app küldi, a worker nem tárolja.
export default {
  async fetch(req) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'X-Auth-Token',
      'Access-Control-Allow-Methods': 'GET,OPTIONS'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(req.url);
    if (!u.pathname.startsWith('/v4/')) return new Response('not found', { status: 404, headers: cors });
    const r = await fetch('https://api.football-data.org' + u.pathname + u.search, {
      headers: { 'X-Auth-Token': req.headers.get('X-Auth-Token') || '' }
    });
    return new Response(r.body, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
