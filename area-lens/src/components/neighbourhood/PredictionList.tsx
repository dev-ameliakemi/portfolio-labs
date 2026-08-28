import { Sparkles } from 'lucide-react';
import type { Prediction } from '../../data/types';
import { cn } from '../../lib/format';
import { toneClasses } from '../../lib/tone';

export function PredictionList({ predictions }: { predictions: Prediction[] }) {
  return (
    <ul className="space-y-3">
      {predictions.map((p) => {
        const t = toneClasses(p.tone);
        return (
          <li
            key={p.title}
            className={cn('rounded-xl border-l-2 bg-surface-muted p-4', t.border)}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="text-sm font-semibold text-ink">{p.title}</span>
              </span>
              <span className="rounded-full bg-surface px-2 py-0.5 text-[0.7rem] font-medium text-ink-muted">
                {p.horizon}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-6 text-ink-soft">{p.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
