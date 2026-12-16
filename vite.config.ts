import 'dotenv/config';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { neon } from '@neondatabase/serverless';
import type { IncomingMessage, ServerResponse } from 'node:http';

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function sendJson(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function neonDevApiPlugin(): Plugin {
  const localScreenCounts: Record<number, number> = {};
  let localVisits = 0;
  const localGuestbook: Array<{
    id: number;
    author_name: string;
    organization: string | null;
    message: string;
    created_at: string;
  }> = [];

  return {
    name: 'neon-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();

        const dbUrl = process.env.DATABASE_URL;
        const sql = dbUrl ? neon(dbUrl) : null;

        try {
          if (req.url === '/api/visits' && req.method === 'GET') {
            if (sql) {
              const [v] = await sql`SELECT COUNT(*)::int AS total FROM screen_visits WHERE event_type = 'page_visit'`;
              const rows = await sql`SELECT id, open_count FROM screens ORDER BY id ASC`;
              const screenCounts: Record<number, number> = {};
              for (const r of rows) screenCounts[Number(r.id)] = Number(r.open_count ?? 0);
              return sendJson(res, 200, { source: 'neon', totalVisits: v?.total ?? 0, screenCounts });
            }
            return sendJson(res, 200, {
              source: 'local',
              totalVisits: localVisits,
              screenCounts: localScreenCounts,
            });
          }

          if (req.url === '/api/visits' && req.method === 'POST') {
            const body = await readJsonBody(req);
            const eventType = body.eventType === 'page_visit' ? 'page_visit' : 'open';
            const screenId = typeof body.screenId === 'number' ? body.screenId : null;
            if (sql) {
              await sql`INSERT INTO screen_visits (screen_id, event_type, visitor_agent) VALUES (${screenId}, ${eventType}, ${(req.headers['user-agent'] ?? '').slice(0, 180)})`;
              if (eventType === 'open' && screenId !== null) {
                const [u] = await sql`UPDATE screens SET open_count = open_count + 1, updated_at = NOW() WHERE id = ${screenId} RETURNING open_count`;
                return sendJson(res, 200, { ok: true, source: 'neon', openCount: Number(u?.open_count ?? 1) });
              }
              return sendJson(res, 200, { ok: true, source: 'neon' });
            }
            if (eventType === 'page_visit') localVisits += 1;
            if (eventType === 'open' && screenId !== null) {
              localScreenCounts[screenId] = (localScreenCounts[screenId] ?? 0) + 1;
              return sendJson(res, 200, { ok: true, source: 'local', openCount: localScreenCounts[screenId] });
            }
            return sendJson(res, 200, { ok: true, source: 'local' });
          }

          if (req.url === '/api/guestbook' && req.method === 'GET') {
            if (sql) {
              const entries = await sql`SELECT id, author_name, organization, message, created_at FROM guestbook_entries ORDER BY created_at DESC LIMIT 40`;
              return sendJson(res, 200, { source: 'neon', entries });
            }
            return sendJson(res, 200, { source: 'local', entries: localGuestbook });
          }

          if (req.url === '/api/guestbook' && req.method === 'POST') {
            const body = await readJsonBody(req);
            const authorName = String(body.authorName ?? '').trim().slice(0, 80);
            const organization = String(body.organization ?? '').trim().slice(0, 100) || null;
            const message = String(body.message ?? '').trim().slice(0, 600);
            if (authorName.length < 2 || message.length < 3) {
              return sendJson(res, 400, { error: 'Ad en az 2, mesaj en az 3 karakter olmalıdır.' });
            }
            if (sql) {
              const [entry] = await sql`INSERT INTO guestbook_entries (author_name, organization, message) VALUES (${authorName}, ${organization}, ${message}) RETURNING id, author_name, organization, message, created_at`;
              return sendJson(res, 201, { source: 'neon', entry });
            }
            const entry = {
              id: Date.now(),
              author_name: authorName,
              organization,
              message,
              created_at: new Date().toISOString(),
            };
            localGuestbook.unshift(entry);
            return sendJson(res, 201, { source: 'local', entry });
          }
        } catch (err) {
          return sendJson(res, 200, { source: 'fallback', warning: String(err) });
        }

        next();
      });
    },
  };
}

export default defineConfig({
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  plugins: [react(), tailwindcss(), neonDevApiPlugin()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
  },
});
