import { Link, NavLink } from 'react-router-dom';
import { Bookmark, ChevronDown, MapPin } from 'lucide-react';
import { cn } from '../../lib/format';
import { useSavedAreas } from '../../state/SavedAreasContext';
import { Logo } from './Logo';
import { SearchCommand } from './SearchCommand';
import { NAV } from './nav';

export function TopNav() {
  const { count } = useSavedAreas();

  return (
    <header className="relative z-[1100] border-b border-line bg-surface">
      <div className="flex items-center gap-2 px-3 py-2.5 sm:gap-4 sm:px-6">
        <Link to="/" className="flex flex-none items-center gap-2.5" aria-label="AreaLens home">
          <Logo compact />
          <span className="hidden leading-tight sm:block">
            <span className="block text-base font-semibold text-ink">
              Area<span className="text-brand">Lens</span>
            </span>
            <span className="block text-[0.7rem] text-ink-faint">Neighbourhood Intelligence</span>
          </span>
        </Link>

        <button
          type="button"
          className="hidden flex-none items-center gap-1.5 rounded-full border border-line-strong px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted md:inline-flex"
        >
          <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
          Lagos
          <ChevronDown className="h-4 w-4 text-ink-faint" aria-hidden="true" />
        </button>

        <SearchCommand className="flex-1" />

        <Link
          to="/saved"
          className="hidden flex-none items-center gap-1.5 rounded-full border border-line-strong px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted sm:inline-flex"
        >
          <Bookmark className="h-4 w-4" aria-hidden="true" />
          Saved
          {count > 0 ? (
            <span className="rounded-full bg-brand px-1.5 py-0.5 text-[0.65rem] font-semibold leading-none text-white">
              {count}
            </span>
          ) : null}
        </Link>

        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
          AO
        </span>
      </div>

      <nav
        className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-2 sm:px-6"
        aria-label="Primary"
      >
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'inline-flex flex-none items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                isActive ? 'bg-ink text-white' : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
              )
            }
          >
            <item.icon className="h-4 w-4" aria-hidden="true" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
