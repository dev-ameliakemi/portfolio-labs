import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/format';
import { useSavedAreas } from '../../state/SavedAreasContext';
import { Logo } from './Logo';
import { NAV } from './nav';

export function Sidebar() {
  const { count } = useSavedAreas();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-surface px-4 py-6 md:flex">
      <div className="px-2">
        <Logo />
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-surface-sunken text-ink'
                  : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
              )
            }
          >
            <item.icon className="h-[18px] w-[18px]" aria-hidden="true" />
            <span className="flex-1">{item.label}</span>
            {item.to === '/saved' && count > 0 ? (
              <span className="rounded-full bg-brand px-1.5 py-0.5 text-[0.65rem] font-semibold text-white">
                {count}
              </span>
            ) : null}
          </NavLink>
        ))}
      </nav>

      <div className="rounded-xl bg-surface-muted p-3">
        <p className="text-xs font-medium text-ink">Know before you move</p>
        <p className="mt-1 text-xs leading-5 text-ink-muted">
          Neighbourhood intelligence for confident housing decisions.
        </p>
      </div>
    </aside>
  );
}
