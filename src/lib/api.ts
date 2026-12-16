export interface GuestbookEntry {
  id: number;
  author_name: string;
  organization: string | null;
  message: string;
  created_at: string;
}

export interface VisitsSummary {
  source: string;
  totalVisits: number;
  screenCounts: Record<number, number>;
}

const LOCAL_COUNTS_KEY = 'mm_portfolio_screen_counts_v1';
const LOCAL_GUESTBOOK_KEY = 'mm_portfolio_guestbook_v1';

function readLocalCounts(): Record<number, number> {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_COUNTS_KEY) || '{}');
  } catch {
    return {};
  }
}

function writeLocalCounts(counts: Record<number, number>) {
  try {
    localStorage.setItem(LOCAL_COUNTS_KEY, JSON.stringify(counts));
  } catch {
    // ignore storage errors
  }
}

export async function fetchVisitsSummary(): Promise<VisitsSummary> {
  try {
    const res = await fetch('/api/visits');
    if (res.ok) {
      const data = (await res.json()) as VisitsSummary;
      if (data.source === 'neon') return data;
    }
  } catch {
    // fallback to localStorage
  }
  return { source: 'local', totalVisits: 1, screenCounts: readLocalCounts() };
}

export async function recordPageVisit(): Promise<void> {
  try {
    await fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType: 'page_visit' }),
    });
  } catch {
    // non-fatal
  }
}

export async function recordScreenOpen(screenId: number): Promise<number> {
  try {
    const res = await fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType: 'open', screenId }),
    });
    if (res.ok) {
      const data = (await res.json()) as { openCount?: number; source?: string };
      if (typeof data.openCount === 'number' && data.source === 'neon') {
        return data.openCount;
      }
    }
  } catch {
    // fallback below
  }
  const counts = readLocalCounts();
  counts[screenId] = (counts[screenId] ?? 0) + 1;
  writeLocalCounts(counts);
  return counts[screenId];
}

export async function fetchGuestbook(): Promise<{ source: string; entries: GuestbookEntry[] }> {
  try {
    const res = await fetch('/api/guestbook');
    if (res.ok) {
      const data = (await res.json()) as { source: string; entries: GuestbookEntry[] };
      if (data.source === 'neon') return data;
      if (Array.isArray(data.entries) && data.entries.length > 0) return data;
    }
  } catch {
    // fallback below
  }
  try {
    const local = JSON.parse(localStorage.getItem(LOCAL_GUESTBOOK_KEY) || '[]') as GuestbookEntry[];
    return { source: 'local', entries: local };
  } catch {
    return { source: 'local', entries: [] };
  }
}

export async function submitGuestbook(input: {
  authorName: string;
  organization?: string;
  message: string;
}): Promise<{ ok: boolean; entry?: GuestbookEntry; error?: string }> {
  try {
    const res = await fetch('/api/guestbook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const data = (await res.json()) as { entry?: GuestbookEntry; error?: string; source?: string };
    if (!res.ok) {
      return { ok: false, error: data.error || 'Gönderim başarısız oldu.' };
    }
    if (data.entry && data.source !== 'neon') {
      try {
        const prev = JSON.parse(localStorage.getItem(LOCAL_GUESTBOOK_KEY) || '[]') as GuestbookEntry[];
        localStorage.setItem(LOCAL_GUESTBOOK_KEY, JSON.stringify([data.entry, ...prev].slice(0, 40)));
      } catch {
        // ignore
      }
    }
    return { ok: true, entry: data.entry };
  } catch {
    return { ok: false, error: 'Ağ hatası oluştu.' };
  }
}
