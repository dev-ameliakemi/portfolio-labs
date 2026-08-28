import { Bookmark } from 'lucide-react';
import { cn } from '../lib/format';
import { useSavedAreas } from '../state/SavedAreasContext';

type SaveButtonProps = {
  id: string;
  name: string;
  variant?: 'icon' | 'full';
  className?: string;
};

export function SaveButton({ id, name, variant = 'icon', className }: SaveButtonProps) {
  const { isSaved, toggle } = useSavedAreas();
  const saved = isSaved(id);

  if (variant === 'full') {
    return (
      <button
        type="button"
        onClick={() => toggle(id)}
        aria-pressed={saved}
        className={cn(
          'inline-flex h-10 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
          saved
            ? 'border-brand bg-brand-tint text-brand'
            : 'border-line-strong bg-surface text-ink hover:bg-surface-muted',
          className,
        )}
      >
        <Bookmark className={cn('h-4 w-4', saved && 'fill-brand')} aria-hidden="true" />
        {saved ? 'Saved' : 'Save area'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from saved areas` : `Save ${name}`}
      className={cn(
        'flex h-9 w-9 flex-none items-center justify-center rounded-full border transition-colors',
        saved
          ? 'border-brand bg-brand-tint text-brand'
          : 'border-line bg-surface/90 text-ink-muted hover:border-line-strong hover:text-ink',
        className,
      )}
    >
      <Bookmark className={cn('h-4 w-4', saved && 'fill-brand')} aria-hidden="true" />
    </button>
  );
}
