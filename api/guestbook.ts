import { neon } from '@neondatabase/serverless';

export const config = { runtime: 'edge' };

export default async function handler(req: Request): Promise<Response> {
  const databaseUrl = process.env.DATABASE_URL;

  if (req.method === 'GET') {
    if (!databaseUrl) {
      return new Response(JSON.stringify({ source: 'local', entries: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    try {
      const sql = neon(databaseUrl);
      const entries = await sql`
        SELECT id, author_name, organization, message, created_at
        FROM guestbook_entries
        ORDER BY created_at DESC
        LIMIT 40
      `;
      return new Response(JSON.stringify({ source: 'neon', entries }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch {
      return new Response(JSON.stringify({ source: 'local', entries: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  if (req.method === 'POST') {
    const body = (await req.json().catch(() => ({}))) as {
      authorName?: string;
      organization?: string;
      message?: string;
    };

    const authorName = (body.authorName ?? '').trim().slice(0, 80);
    const organization = (body.organization ?? '').trim().slice(0, 100) || null;
    const message = (body.message ?? '').trim().slice(0, 600);

    if (authorName.length < 2 || message.length < 3) {
      return new Response(
        JSON.stringify({ error: 'Ad en az 2, mesaj en az 3 karakter olmalıdır.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!databaseUrl) {
      return new Response(
        JSON.stringify({
          source: 'local',
          entry: {
            id: Date.now(),
            author_name: authorName,
            organization,
            message,
            created_at: new Date().toISOString(),
          },
        }),
        { status: 201, headers: { 'Content-Type': 'application/json' } }
      );
    }

    try {
      const sql = neon(databaseUrl);
      const [entry] = await sql`
        INSERT INTO guestbook_entries (author_name, organization, message)
        VALUES (${authorName}, ${organization}, ${message})
        RETURNING id, author_name, organization, message, created_at
      `;
      return new Response(JSON.stringify({ source: 'neon', entry }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch {
      return new Response(JSON.stringify({ error: 'Kayıt sırasında veritabanı hatası oluştu.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
}
