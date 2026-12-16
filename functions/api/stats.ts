// GET /api/stats: the download counts last stored by the scheduled Worker in stats-worker/.
type Env = { STATS: { get(key: string): Promise<string | null> } };

export async function onRequestGet({ env }: { env: Env }): Promise<Response> {
  const body = await env.STATS.get('downloads');
  return new Response(body ?? '{}', {
    status: body ? 200 : 503,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': body ? 'public, max-age=300' : 'no-store' },
  });
}
