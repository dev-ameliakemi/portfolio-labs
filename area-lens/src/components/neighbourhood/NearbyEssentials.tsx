import {
  Building2,
  BusFront,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  Store,
  Trees,
  type LucideIcon,
} from 'lucide-react';
import type { Essential, EssentialType } from '../../data/types';
import { km } from '../../lib/format';

const TYPE_META: Record<EssentialType, { icon: LucideIcon; label: string }> = {
  school: { icon: GraduationCap, label: 'School' },
  hospital: { icon: HeartPulse, label: 'Healthcare' },
  market: { icon: Store, label: 'Market' },
  supermarket: { icon: ShoppingCart, label: 'Supermarket' },
  transport: { icon: BusFront, label: 'Transport' },
  park: { icon: Trees, label: 'Park' },
  mall: { icon: Building2, label: 'Mall' },
};

export function NearbyEssentials({ essentials }: { essentials: Essential[] }) {
  const sorted = [...essentials].sort((a, b) => a.distanceKm - b.distanceKm);

  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {sorted.map((item) => {
        const meta = TYPE_META[item.type];
        return (
          <li
            key={`${item.type}-${item.name}`}
            className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3"
          >
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-surface-sunken text-ink-soft">
              <meta.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-ink">{item.name}</span>
              <span className="block text-xs text-ink-faint">{meta.label}</span>
            </span>
            <span className="flex-none text-sm font-medium tabular-nums text-ink-muted">
              {km(item.distanceKm)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
