const PREFIXES = ['dash2:', 'teach2:'];
const MAX_VALUE = 100000;

// Access sets this header after login; localhost is allowed for `wrangler pages dev`
function user(request) {
  const email = request.headers.get('Cf-Access-Authenticated-User-Email');
  if (email) return email.toLowerCase();
  return new URL(request.url).hostname === 'localhost' ? 'local' : null;
}

export async function onRequestGet({ request, env }) {
  const email = user(request);
  if (!email) return new Response('Unauthorized', { status: 401 });
  const { results } = await env.DB.prepare('SELECT key, v, t FROM progress WHERE email = ?').bind(email).all();
  return Response.json({ items: results }, { headers: { 'cache-control': 'no-store' } });
}

export async function onRequestPut({ request, env }) {
  const email = user(request);
  if (!email) return new Response('Unauthorized', { status: 401 });
  const b = await request.json().catch(() => null);
  const ok = b && typeof b.key === 'string' && PREFIXES.some(p => b.key.startsWith(p))
    && typeof b.v === 'string' && b.v.length <= MAX_VALUE && Number.isFinite(b.t);
  if (!ok) return new Response('Bad request', { status: 400 });
  await env.DB.prepare(
    'INSERT INTO progress (email, key, v, t) VALUES (?1, ?2, ?3, ?4) ' +
    'ON CONFLICT (email, key) DO UPDATE SET v = excluded.v, t = excluded.t WHERE excluded.t > progress.t'
  ).bind(email, b.key, b.v, b.t).run();
  return new Response(null, { status: 204 });
}
