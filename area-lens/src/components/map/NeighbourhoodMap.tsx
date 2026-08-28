import { useState } from 'react';
import type { MetricKey, Neighbourhood } from '../../data/types';
import { metricScore } from '../../data/neighbourhoods';
import { cn } from '../../lib/format';
import { TONE_HEX, toneForScore } from '../../lib/tone';

export type MapLayer = MetricKey | 'overall';

function valueFor(n: Neighbourhood, layer: MapLayer): number {
  return layer === 'overall' ? n.overallScore : metricScore(n, layer);
}

export function NeighbourhoodMap({
  neighbourhoods,
  activeLayer,
  selectedId,
  onSelect,
  className,
}: {
  neighbourhoods: Neighbourhood[];
  activeLayer: MapLayer;
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div
      className={cn(
        'relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-[#EAF1F5]',
        className,
      )}
    >
      {/* Stylised base: water + land forms */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-16 -bottom-24 h-80 w-80 rounded-full bg-[#CFE3EC]" />
        <div className="absolute right-10 bottom-4 h-56 w-72 rounded-[40%] bg-[#D7E9DE]" />
        <div className="absolute left-6 top-8 h-52 w-72 rounded-[45%] bg-[#DDEAD9]" />
        <div className="absolute left-1/3 top-1/2 h-40 w-56 rounded-[50%] bg-[#E4ECE0]" />
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.035) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Neighbourhood pins */}
      {neighbourhoods.map((n) => {
        const value = valueFor(n, activeLayer);
        const color = TONE_HEX[toneForScore(value)];
        const selected = selectedId === n.id;
        const active = selected || hovered === n.id;
        const size = 16 + (value / 100) * 12;

        return (
          <button
            key={n.id}
            type="button"
            onClick={() => onSelect?.(n.id)}
            onMouseEnter={() => setHovered(n.id)}
            onMouseLeave={() => setHovered((h) => (h === n.id ? null : h))}
            onFocus={() => setHovered(n.id)}
            onBlur={() => setHovered((h) => (h === n.id ? null : h))}
            aria-label={`${n.name}: ${value} ${activeLayer === 'overall' ? 'overall score' : activeLayer}`}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.coord.x}%`, top: `${n.coord.y}%`, zIndex: active ? 30 : 10 }}
          >
            {selected ? (
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: size + 14,
                  height: size + 14,
                  background: color,
                  opacity: 0.18,
                }}
                aria-hidden="true"
              />
            ) : null}
            <span
              className="block rounded-full border-2 border-white shadow-card transition-all duration-500 ease-smooth"
              style={{
                width: size,
                height: size,
                background: color,
                transform: active ? 'scale(1.18)' : 'scale(1)',
              }}
              aria-hidden="true"
            />
            <span
              className={cn(
                'pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-[0.7rem] font-medium text-white shadow-pop transition-opacity duration-200',
                active ? 'opacity-100' : 'opacity-0',
              )}
            >
              {n.name} · {value}
            </span>
          </button>
        );
      })}
    </div>
  );
}
