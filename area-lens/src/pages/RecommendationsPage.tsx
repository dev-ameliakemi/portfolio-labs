import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PRIORITIES, rankByPriorities } from '../data/priorities';
import { cn } from '../lib/format';
import { getIcon } from '../lib/icons';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { ScoreRing } from '../components/ui/ScoreRing';
import type { Match } from '../data/priorities';

const PERSONAS: { id: string; label: string; priorities: string[] }[] = [
  { id: 'remote', label: 'Remote professional', priorities: ['internet', 'quiet', 'electricity', 'transport'] },
  { id: 'family', label: 'Young family', priorities: ['family', 'schools', 'safe', 'healthcare'] },
  { id: 'value', label: 'Value seeker', priorities: ['affordable', 'transport', 'internet'] },
  { id: 'firstTime', label: 'First-time renter', priorities: ['affordable', 'safe', 'transport'] },
];

export function RecommendationsPage() {
  const [selected, setSelected] = useState<string[]>(['electricity', 'internet', 'safe']);

  const toggle = (pid: string) =>
    setSelected((prev) => (prev.includes(pid) ? prev.filter((x) => x !== pid) : [...prev, pid]));

  const matches = useMemo(() => rankByPriorities(selected), [selected]);
  const [topMatch, ...rest] = matches;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Find your match"
        subtitle="Tell AreaLens what matters. We'll rank neighbourhoods by how well they fit."
      />

      {/* Personas */}
      <div className="flex flex-wrap gap-2">
        <span className="self-center text-sm text-ink-muted">Quick start:</span>
        {PERSONAS.map((p) => (
          <Chip key={p.id} onClick={() => setSelected(p.priorities)}>
            {p.label}
          </Chip>
        ))}
      </div>

      {/* Priorities */}
      <Card>
        <p className="text-sm font-medium text-ink">What matters most to you?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRIORITIES.map((p) => (
            <Chip
              key={p.id}
              variant="brand"
              active={selected.includes(p.id)}
              onClick={() => toggle(p.id)}
              icon={getIcon(p.icon)}
            >
              {p.label}
            </Chip>
          ))}
        </div>
      </Card>

      {/* Top match */}
      {topMatch ? (
        <Card className="relative overflow-hidden bg-gradient-to-br from-brand-tint via-surface to-accent-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <ScoreRing score={topMatch.compatibility} size={92} stroke={7} caption="Match" />
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Best match for you
              </p>
              <h2 className="mt-1 text-xl font-semibold text-ink">
                <Link to={`/area/${topMatch.neighbourhood.id}`} className="hover:underline">
                  {topMatch.neighbourhood.name}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-ink-soft">{topMatch.neighbourhood.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {topMatch.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-ink-soft"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
            <Link
              to={`/area/${topMatch.neighbourhood.id}`}
              className="inline-flex flex-none items-center gap-1 self-start rounded-full bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
            >
              View report
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      ) : null}

      {/* Ranked list */}
      <section>
        <h2 className="mb-3 text-sm font-semibold text-ink-muted">More matches</h2>
        <div className="space-y-3">
          {rest.map((match, i) => (
            <MatchRow key={match.neighbourhood.id} match={match} rank={i + 2} />
          ))}
        </div>
      </section>
    </div>
  );
}

function MatchRow({ match, rank }: { match: Match; rank: number }) {
  const n = match.neighbourhood;
  return (
    <Card interactive className="relative flex items-center gap-4">
      <span className="hidden w-6 flex-none text-center text-sm font-semibold text-ink-faint sm:block">
        {rank}
      </span>
      <ScoreRing score={match.compatibility} size={52} stroke={5} />
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-ink">
          <Link
            to={`/area/${n.id}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {n.name}
          </Link>
        </h3>
        <p className="truncate text-sm text-ink-muted">{n.tagline}</p>
        {match.highlights.length > 0 ? (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {match.highlights.map((h) => (
              <span
                key={h}
                className={cn(
                  'rounded-full bg-surface-sunken px-2 py-0.5 text-[0.7rem] font-medium text-ink-soft',
                )}
              >
                {h}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <span className="flex-none text-right">
        <span className="block text-lg font-semibold tabular-nums text-ink">
          {match.compatibility}%
        </span>
        <span className="text-xs text-ink-faint">match</span>
      </span>
    </Card>
  );
}
