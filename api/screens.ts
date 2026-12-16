import { neon } from '@neondatabase/serverless';
import { SCREENS_DATA } from '../src/data/screens.js';

export const config = { runtime: 'edge' };

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return new Response(
      JSON.stringify({
        source: 'static-fallback',
        screens: SCREENS_DATA.map((s) => ({ ...s, openCount: 0 })),
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const sql = neon(databaseUrl);
    const rows = await sql`
      SELECT id, slug, ring, index_in_ring, kicker, title, subtitle, summary,
             body_paragraphs, highlights, quote, sources, image, diagram_type,
             scroll_feed_lines, open_count
      FROM screens
      ORDER BY id ASC
    `;

    const screens = rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      ring: r.ring,
      indexInRing: r.index_in_ring,
      kicker: r.kicker,
      title: r.title,
      subtitle: r.subtitle,
      summary: r.summary,
      bodyParagraphs: r.body_paragraphs,
      highlights: r.highlights,
      quote: r.quote ?? undefined,
      sources: r.sources,
      image: r.image,
      diagramType: r.diagram_type ?? undefined,
      scrollFeedLines: r.scroll_feed_lines,
      openCount: Number(r.open_count ?? 0),
    }));

    return new Response(JSON.stringify({ source: 'neon', screens }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        source: 'static-fallback',
        warning: 'Database query failed',
        screens: SCREENS_DATA.map((s) => ({ ...s, openCount: 0 })),
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
