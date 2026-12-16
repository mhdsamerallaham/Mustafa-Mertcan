import { neon } from '@neondatabase/serverless';

export const config = { runtime: 'edge' };

export default async function handler(req: Request): Promise<Response> {
  const databaseUrl = process.env.DATABASE_URL;

  if (req.method === 'GET') {
    if (!databaseUrl) {
      return new Response(
        JSON.stringify({ source: 'local', totalVisits: 0, screenCounts: {} }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }
    try {
      const sql = neon(databaseUrl);
      const [visitRow] = await sql`SELECT COUNT(*)::int AS total FROM screen_visits WHERE event_type = 'page_visit'`;
      const screenRows = await sql`SELECT id, open_count FROM screens ORDER BY id ASC`;
      const screenCounts: Record<number, number> = {};
      for (const r of screenRows) {
        screenCounts[Number(r.id)] = Number(r.open_count ?? 0);
      }
      return new Response(
        JSON.stringify({ source: 'neon', totalVisits: visitRow?.total ?? 0, screenCounts }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } catch {
      return new Response(
        JSON.stringify({ source: 'local', totalVisits: 0, screenCounts: {} }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }
  }

  if (req.method === 'POST') {
    const body = (await req.json().catch(() => ({}))) as {
      screenId?: number;
      eventType?: 'page_visit' | 'open';
    };
    const eventType = body.eventType === 'page_visit' ? 'page_visit' : 'open';
    const screenId = typeof body.screenId === 'number' ? body.screenId : null;
    const ua = (req.headers.get('user-agent') ?? '').slice(0, 180);

    if (!databaseUrl) {
      return new Response(JSON.stringify({ ok: true, source: 'local' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    try {
      const sql = neon(databaseUrl);
      await sql`
        INSERT INTO screen_visits (screen_id, event_type, visitor_agent)
        VALUES (${screenId}, ${eventType}, ${ua})
      `;
      if (eventType === 'open' && screenId !== null) {
        const [updated] = await sql`
          UPDATE screens
          SET open_count = open_count + 1, updated_at = NOW()
          WHERE id = ${screenId}
          RETURNING open_count
        `;
        return new Response(
          JSON.stringify({ ok: true, source: 'neon', openCount: Number(updated?.open_count ?? 1) }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response(JSON.stringify({ ok: true, source: 'neon' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch {
      return new Response(JSON.stringify({ ok: false, source: 'fallback' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
}
