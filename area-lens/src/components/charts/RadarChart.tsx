type RadarDatum = { label: string; score: number };

/**
 * Compact radial (spider) chart. Labels are provided beside the chart by the
 * caller; here we render the grid + the data polygon.
 */
export function RadarChart({
  data,
  size = 200,
  color = '#2563EB',
}: {
  data: RadarDatum[];
  size?: number;
  color?: string;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 12;
  const n = data.length;

  const pointAt = (index: number, radius: number) => {
    const angle = -Math.PI / 2 + (index / n) * Math.PI * 2;
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)] as const;
  };

  const rings = [0.25, 0.5, 0.75, 1];

  const polygon = (radiusFor: (i: number) => number) =>
    data
      .map((_, i) => {
        const [x, y] = pointAt(i, radiusFor(i));
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Radial chart across ${n} categories`}
    >
      {rings.map((r) => (
        <polygon
          key={r}
          points={polygon(() => maxR * r)}
          fill="none"
          stroke="#E7E7E7"
          strokeWidth={1}
        />
      ))}
      {data.map((_, i) => {
        const [x, y] = pointAt(i, maxR);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#EFEFEF" strokeWidth={1} />;
      })}
      <polygon
        points={polygon((i) => (data[i].score / 100) * maxR)}
        fill={color}
        fillOpacity={0.16}
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {data.map((d, i) => {
        const [x, y] = pointAt(i, (d.score / 100) * maxR);
        return <circle key={i} cx={x} cy={y} r={2.5} fill={color} />;
      })}
    </svg>
  );
}
