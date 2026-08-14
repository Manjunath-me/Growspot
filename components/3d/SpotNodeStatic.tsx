import { cn } from '@/lib/cn';

/**
 * Pure-SVG renderings of the Spot Node, used wherever WebGL is unavailable or
 * unwarranted:
 *
 *  - `mark`         the object at rest — the no-WebGL fallback and canvas poster
 *  - `nodes`        the formed six-node Growth Leak Map
 *  - `disconnected` the same map with one node detached — the 404 metaphor
 *
 * These are decorative; every one is aria-hidden and the meaningful copy always
 * lives in real HTML alongside them.
 */

type Variant = 'mark' | 'nodes' | 'disconnected';

const NODE_POSITIONS: readonly [number, number][] = [
  [60, 150],
  [140, 96],
  [220, 140],
  [300, 96],
  [380, 150],
  [460, 104],
];

function NodeRing({ x, y, active = false }: { x: number; y: number; active?: boolean }) {
  return (
    <rect
      x={x - 21}
      y={y - 21}
      width={42}
      height={42}
      rx={13}
      fill="none"
      stroke={active ? '#12B573' : 'currentColor'}
      strokeWidth={9}
      strokeLinejoin="round"
    />
  );
}

export function SpotNodeStatic({
  variant = 'mark',
  className,
  tone = 'onNavy',
}: {
  variant?: Variant;
  className?: string;
  tone?: 'onNavy' | 'onPaper';
}) {
  const strokeTone = tone === 'onNavy' ? 'text-paper' : 'text-navy';

  if (variant === 'mark') {
    // Measured mark geometry — identical to public/brand/icon-mark.svg.
    return (
      <svg
        viewBox="0 0 2999 3019"
        className={cn('h-auto w-full', strokeTone, className)}
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" strokeWidth={280} strokeLinecap="butt" strokeLinejoin="round">
          <path
            d="M 1063,1008 L 140,1008 L 140,2879 L 1816,2879 L 1816,2025"
            stroke="currentColor"
          />
          <path d="M 1382,696 L 1382,140 L 2859,140 L 2859,1783 L 2112,1783" stroke="#0B8F5A" />
        </g>
      </svg>
    );
  }

  const broken = variant === 'disconnected';
  const positions = broken
    ? NODE_POSITIONS.map((p, i) => (i === 4 ? ([p[0] + 26, p[1] + 74] as [number, number]) : p))
    : NODE_POSITIONS;

  return (
    <svg
      viewBox="0 0 520 240"
      className={cn('h-auto w-full', strokeTone, className)}
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {positions.slice(0, -1).map((from, i) => {
          const to = positions[i + 1]!;
          // The strand into the detached node is drawn as a broken link.
          const isBreak = broken && (i === 3 || i === 4);
          return (
            <line
              key={i}
              x1={from[0]}
              y1={from[1]}
              x2={to[0]}
              y2={to[1]}
              stroke="currentColor"
              strokeWidth={4}
              strokeLinecap="round"
              strokeOpacity={isBreak ? 0.25 : 0.55}
              strokeDasharray={isBreak ? '2 14' : undefined}
            />
          );
        })}
      </g>
      {positions.map((p, i) => (
        <NodeRing key={i} x={p[0]} y={p[1]} active={broken && i === 4} />
      ))}
    </svg>
  );
}
