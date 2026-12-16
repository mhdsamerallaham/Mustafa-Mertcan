import 'dotenv/config';
import { neon } from '@neondatabase/serverless';
import { SCREENS_DATA } from '../src/data/screens';

async function seed() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('Missing DATABASE_URL in environment (.env).');
    process.exit(1);
  }

  const sql = neon(databaseUrl);

  for (const s of SCREENS_DATA) {
    await sql`
      INSERT INTO screens (
        id, slug, ring, index_in_ring, kicker, title, subtitle, summary,
        body_paragraphs, highlights, quote, sources, image, diagram_type, scroll_feed_lines
      ) VALUES (
        ${s.id},
        ${s.slug},
        ${s.ring},
        ${s.indexInRing},
        ${s.kicker},
        ${s.title},
        ${s.subtitle},
        ${s.summary},
        ${JSON.stringify(s.bodyParagraphs)}::jsonb,
        ${JSON.stringify(s.highlights)}::jsonb,
        ${s.quote ? JSON.stringify(s.quote) : null}::jsonb,
        ${JSON.stringify(s.sources)}::jsonb,
        ${s.image},
        ${s.diagramType ?? null},
        ${JSON.stringify(s.scrollFeedLines)}::jsonb
      )
      ON CONFLICT (id) DO UPDATE SET
        slug = EXCLUDED.slug,
        ring = EXCLUDED.ring,
        index_in_ring = EXCLUDED.index_in_ring,
        kicker = EXCLUDED.kicker,
        title = EXCLUDED.title,
        subtitle = EXCLUDED.subtitle,
        summary = EXCLUDED.summary,
        body_paragraphs = EXCLUDED.body_paragraphs,
        highlights = EXCLUDED.highlights,
        quote = EXCLUDED.quote,
        sources = EXCLUDED.sources,
        image = EXCLUDED.image,
        diagram_type = EXCLUDED.diagram_type,
        scroll_feed_lines = EXCLUDED.scroll_feed_lines,
        updated_at = NOW();
    `;
  }

  console.log(`Seeded ${SCREENS_DATA.length} verified screens into Neon Postgres.`);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
