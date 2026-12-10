const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, apikey',
};

export async function onRequest({ request, env }) {
  const headers = new Headers(corsHeaders);
  const method = request.method;

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (method !== 'GET' && method !== 'HEAD') {
    headers.set('Allow', 'GET, HEAD, OPTIONS');
    headers.set('Content-Type', 'application/json');
    return new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), {
      status: 405,
      headers,
    });
  }

  const supabaseUrl = env.VITE_SUPABASE_URL;
  const supabaseKey =
    env.VITE_SUPABASE_ANON_KEY ||
    env.SUPABASE_SERVICE_ROLE_KEY;

  const respond = (status, body) => {
    headers.set('Content-Type', 'application/json');
    return new Response(method === 'HEAD' ? null : JSON.stringify(body), { status, headers });
  };

  if (!supabaseUrl || !supabaseKey) {
    return respond(500, { ok: false, error: 'Missing Supabase env vars' });
  }

  try {
    const response = await fetch(`${supabaseUrl.replace(/\/+$/, '')}/auth/v1/health`, {
      method: 'GET',
      headers: { apikey: supabaseKey },
    });

    if (response.ok) {
      return respond(200, { ok: true, status: 'alive' });
    }

    return respond(502, { ok: false, supabaseStatus: response.status });
  } catch (error) {
    return respond(502, {
      ok: false,
      error: error instanceof Error ? error.message : 'Fetch failed',
    });
  }
}
