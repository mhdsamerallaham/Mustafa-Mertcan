-- Neon Serverless Postgres Schema for Mustafa Mertcan Portfolio
-- Tables: screens, screen_visits, guestbook_entries

CREATE TABLE IF NOT EXISTS screens (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  ring INTEGER NOT NULL,
  index_in_ring INTEGER NOT NULL,
  kicker TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  summary TEXT NOT NULL,
  body_paragraphs JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  quote JSONB,
  sources JSONB NOT NULL DEFAULT '[]'::jsonb,
  image TEXT NOT NULL,
  diagram_type TEXT,
  scroll_feed_lines JSONB NOT NULL DEFAULT '[]'::jsonb,
  open_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS screen_visits (
  id BIGSERIAL PRIMARY KEY,
  screen_id INTEGER REFERENCES screens(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL DEFAULT 'open', -- 'page_visit' | 'open'
  visitor_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS guestbook_entries (
  id BIGSERIAL PRIMARY KEY,
  author_name TEXT NOT NULL CHECK (char_length(author_name) BETWEEN 2 AND 80),
  organization TEXT CHECK (organization IS NULL OR char_length(organization) <= 100),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 3 AND 600),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_screen_visits_screen_id ON screen_visits(screen_id);
CREATE INDEX IF NOT EXISTS idx_guestbook_created_at ON guestbook_entries(created_at DESC);
