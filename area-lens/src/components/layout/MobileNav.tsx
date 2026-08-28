import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/format';
import { useSavedAreas } from '../../state/SavedAreasContext';
import { NAV } from './nav';

export function MobileNav() {
  const { count } = useSavedAreas();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-surface/95 backdrop-blur md:hidden"
      aria-label="Primary"
    >
      {NAV.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            cn(
              'relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[0.65rem] font-medium transition-colors',
              isActive ? 'text-brand' : 'text-ink-muted',
            )
          }
        >
          <item.icon className="h-5 w-5" aria-hidden="true" />
          {item.label}
          {item.to === '/saved' && count > 0 ? (
            <span className="absolute right-1/2 top-1 translate-x-3 rounded-full bg-brand px-1 text-[0.6rem] font-semibold text-white">
              {count}
            </span>
          ) : null}
        </NavLink>
      ))}
    </nav>
  );
}
