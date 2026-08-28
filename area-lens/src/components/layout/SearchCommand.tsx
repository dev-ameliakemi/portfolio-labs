import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';
import { neighbourhoods } from '../../data/neighbourhoods';
import { cn } from '../../lib/format';
import { ScoreRing } from '../ui/ScoreRing';

export function SearchCommand({ className }: { className?: string }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? neighbourhoods.filter(
          (n) =>
            n.name.toLowerCase().includes(q) ||
            n.city.toLowerCase().includes(q) ||
            n.tags.some((t) => t.toLowerCase().includes(q)),
        )
      : neighbourhoods;
    return list.slice(0, 6);
  }, [query]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function go(id: string) {
    navigate(`/area/${id}`);
    setQuery('');
    setOpen(false);
  }

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <div className="flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2 shadow-sm transition-shadow focus-within:shadow-card">
        <Search className="h-4 w-4 flex-none text-ink-faint" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search a neighbourhood…"
          aria-label="Search a neighbourhood"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
        />
      </div>

      {open ? (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-pop">
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-ink-muted">
              No areas match “{query}”.
            </p>
          ) : (
            results.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => go(n.id)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-surface-muted"
              >
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-surface-sunken text-ink-muted">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">{n.name}</span>
                  <span className="block truncate text-xs text-ink-faint">
                    {n.city} · {n.tagline}
                  </span>
                </span>
                <ScoreRing score={n.overallScore} size={36} stroke={4} />
              </button>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
