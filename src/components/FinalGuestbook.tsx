import { useEffect, useState, type FormEvent } from 'react';
import { Send, ExternalLink, MessageSquare } from 'lucide-react';
import { PROFILE_META } from '../data/screens';
import { fetchGuestbook, submitGuestbook, type GuestbookEntry } from '../lib/api';

export function FinalGuestbook() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [source, setSource] = useState<string>('local');
  const [authorName, setAuthorName] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    fetchGuestbook().then((res) => {
      setEntries(res.entries);
      setSource(res.source);
    });
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFeedback(null);

    const res = await submitGuestbook({ authorName, organization, message });
    setSubmitting(false);

    if (!res.ok || !res.entry) {
      setFeedback(res.error || 'Mesaj gönderilemedi.');
      return;
    }

    setEntries((prev) => [res.entry!, ...prev]);
    setAuthorName('');
    setOrganization('');
    setMessage('');
    setFeedback('Notunuz ziyaretçi defterine eklendi.');
  };

  return (
    <section
      id="final-guestbook"
      aria-label="İletişim ve Ziyaretçi Defteri"
      className="relative z-20 mx-auto flex max-w-4xl flex-col justify-center px-4 py-14 text-[#ebf3ff] sm:px-6 sm:py-20"
    >
      <div className="mb-10 text-center sm:mb-12">
        <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
          {PROFILE_META.sloganPrimary}
        </span>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.025em] text-[#ebf3ff] sm:text-6xl">
          İletişim &amp;{' '}
          <span className="text-[#7ca6ff] underline decoration-[#2557d6] decoration-[3px] underline-offset-8">
            Ziyaretçi Defteri
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#a8bddf]">
          {PROFILE_META.name} · {PROFILE_META.role}. {PROFILE_META.location}.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE_META.links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3b6ce8]/40 bg-[#081945] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#dbe8ff] transition hover:bg-[#1945b8] hover:text-white"
          >
            YouTube <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE_META.links.dunya}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3b6ce8]/40 bg-[#081945] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#dbe8ff] transition hover:bg-[#1945b8] hover:text-white"
          >
            Dünya Köşeleri <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE_META.links.deik}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3b6ce8]/40 bg-[#081945] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#dbe8ff] transition hover:bg-[#1945b8] hover:text-white"
          >
            DEİK Konseyi <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Neon Guestbook Panel */}
      <div className="grid gap-8 rounded-[26px] border border-[#60a5fa]/30 bg-[#040e28]/85 p-5 shadow-[0_24px_60px_rgba(1,5,18,0.85)] backdrop-blur-md sm:p-8 md:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-[#ebf3ff]">Not Bırakın</h2>
            <span className="rounded-full border border-[#60a5fa]/30 bg-[#081a47]/80 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#93c5fd]">
              {source === 'neon' ? 'NEON POSTGRES' : 'YEREL ÖNBELLEK'}
            </span>
          </div>
          <p className="mb-5 text-xs leading-relaxed text-[#9cb2d6]">
            Düşüncelerinizi, iş birliği notlarınızı veya selamınızı ziyaretçi defterine
            bırakabilirsiniz.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="gb-name"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9eb6dc]"
              >
                Ad Soyad *
              </label>
              <input
                id="gb-name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Örn. Ayşe Yılmaz"
                className="w-full rounded-xl border border-white/[0.12] bg-[#020818]/90 px-3.5 py-2.5 text-sm text-[#ebf3ff] placeholder-[#6e85ad] focus:border-[#60a5fa] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="gb-org"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9eb6dc]"
              >
                Kurum / Unvan (Opsiyonel)
              </label>
              <input
                id="gb-org"
                type="text"
                maxLength={100}
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Şirket veya üniversite"
                className="w-full rounded-xl border border-white/[0.12] bg-[#020818]/90 px-3.5 py-2.5 text-sm text-[#ebf3ff] placeholder-[#6e85ad] focus:border-[#60a5fa] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="gb-msg"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9eb6dc]"
              >
                Mesajınız *
              </label>
              <textarea
                id="gb-msg"
                required
                minLength={3}
                maxLength={600}
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Notunuzu yazın..."
                className="w-full resize-none rounded-xl border border-white/[0.12] bg-[#020818]/90 px-3.5 py-2.5 text-sm text-[#ebf3ff] placeholder-[#6e85ad] focus:border-[#60a5fa] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#60a5fa]/50 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(37,99,235,0.45)] transition hover:brightness-110 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? 'Gönderiliyor...' : 'Deftere Ekle'}
            </button>

            {feedback && <p className="text-xs text-[#93c5fd]">{feedback}</p>}
          </form>
        </div>

        <div className="flex flex-col border-t border-white/[0.1] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7ca6ff]">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Son Notlar ({entries.length})</span>
          </div>

          <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
            {entries.length === 0 ? (
              <p className="text-sm text-[#8ba2c7]">
                Henüz ziyaretçi notu yok. İlk notu siz bırakabilirsiniz.
              </p>
            ) : (
              entries.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl border border-white/[0.08] bg-[#030a1e]/85 p-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-[#ebf3ff]">
                      {entry.author_name}
                    </span>
                    {entry.organization && (
                      <span className="text-[11px] text-[#7ca6ff]">{entry.organization}</span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a8bddf]">
                    {entry.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
