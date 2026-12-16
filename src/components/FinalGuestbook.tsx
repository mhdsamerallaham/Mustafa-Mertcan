import { useEffect, useState, type FormEvent } from 'react';
import { Send, ExternalLink, MessageSquare } from 'lucide-react';
import { PROFILE_META } from '../data/screens';
import { fetchGuestbook, submitGuestbook, type GuestbookEntry } from '../lib/api';
import { KineticHeading } from './KineticHeading';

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
      aria-label="Kapanış ve Ziyaretçi Defteri"
      className="relative z-20 mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-24 text-[#f2ede4]"
    >
      <div className="mb-12 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.34em] text-[#6fb1f0]">
          {PROFILE_META.sloganPrimary}
        </p>
        <KineticHeading
          text="Duyguların Mühendisliği"
          as="h2"
          className="text-4xl font-semibold sm:text-6xl"
        />
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#f2ede4]/75">
          {PROFILE_META.name} · {PROFILE_META.role}. {PROFILE_META.location}.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE_META.links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#2a6cb3]/50 bg-[#071324]/80 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#d6e8fb] transition hover:border-[#6fb1f0]"
          >
            YouTube <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE_META.links.dunya}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#2a6cb3]/50 bg-[#071324]/80 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#d6e8fb] transition hover:border-[#6fb1f0]"
          >
            Dünya Köşeleri <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE_META.links.deik}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#2a6cb3]/50 bg-[#071324]/80 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#d6e8fb] transition hover:border-[#6fb1f0]"
          >
            DEİK Konseyi <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Neon Guestbook Panel */}
      <div className="grid gap-8 border border-[#2a6cb3]/40 bg-[#05080e]/85 p-6 backdrop-blur-md md:grid-cols-2 md:p-8">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-2xl text-[#f2ede4]">Ziyaretçi Defteri</h3>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6fb1f0]">
              {source === 'neon' ? 'NEON POSTGRES' : 'YEREL ÖNBELLEK'}
            </span>
          </div>
          <p className="mb-5 text-xs leading-relaxed text-[#f2ede4]/65">
            Kuyunun sonuna ulaştınız. Düşüncenizi veya selamınızı bırakabilirsiniz.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label htmlFor="gb-name" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/70">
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
                className="w-full border border-[#f2ede4]/20 bg-[#050404]/80 px-3.5 py-2.5 text-sm text-[#f2ede4] placeholder-[#f2ede4]/30 focus:border-[#4b93db] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="gb-org" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/70">
                Kurum / Unvan (Opsiyonel)
              </label>
              <input
                id="gb-org"
                type="text"
                maxLength={100}
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Şirket veya üniversite"
                className="w-full border border-[#f2ede4]/20 bg-[#050404]/80 px-3.5 py-2.5 text-sm text-[#f2ede4] placeholder-[#f2ede4]/30 focus:border-[#4b93db] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="gb-msg" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/70">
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
                className="w-full resize-none border border-[#f2ede4]/20 bg-[#050404]/80 px-3.5 py-2.5 text-sm text-[#f2ede4] placeholder-[#f2ede4]/30 focus:border-[#4b93db] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 border border-[#3b89db] bg-[#103866]/85 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f2ede4] transition hover:bg-[#195394] disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? 'Gönderiliyor...' : 'Deftere Ekle'}
            </button>

            {feedback && <p className="text-xs text-[#8ac0f5]">{feedback}</p>}
          </form>
        </div>

        <div className="flex flex-col border-t border-[#f2ede4]/12 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#6fb1f0]">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Son Notlar ({entries.length})</span>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
            {entries.length === 0 ? (
              <p className="text-sm text-[#f2ede4]/45">
                Henüz ziyaretçi notu yok. İlk notu siz bırakabilirsiniz.
              </p>
            ) : (
              entries.map((entry) => (
                <div
                  key={entry.id}
                  className="border border-[#f2ede4]/10 bg-[#080d16]/75 p-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-[#f2ede4]">
                      {entry.author_name}
                    </span>
                    {entry.organization && (
                      <span className="text-[11px] text-[#7bb4ea]">{entry.organization}</span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#f2ede4]/80">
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
